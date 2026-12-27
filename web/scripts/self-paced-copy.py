"""Self-paced copy pass for lecture notes. Does not change lab answers."""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2] / "Lecture Notes"

OPENING_REPLACEMENTS = [
    (
        r"Read this chapter before you open that day's student copy\.",
        "Read this chapter as part of the book.",
    ),
    (
        r"Read this chapter before you open the day's `Student_Copy`\.",
        "Read this chapter as part of the book.",
    ),
    (
        r"Read this chapter before you open that day's `Student_Copy`\.",
        "Read this chapter as part of the book.",
    ),
    (
        r"Read this chapter before you open `Version 02/Week \d+/Day \d+/Student_Copy`\.",
        "Read this chapter as part of the book.",
    ),
    (
        r"Read it before the lab\.",
        "Read it as part of the book.",
    ),
    (
        r"This chapter is the lecture for the first morning of Week 2\.",
        "This chapter is the first morning of Week 2.",
    ),
]

PHRASE_REPLACEMENTS = [
    ("the pre-lab lecture", "the morning chapter"),
    ("The morning chapter remains the pre-lab lecture.", "The morning chapter remains the chapter to read first."),
    ("after-class defense", "optional companion"),
    ("After-class defense", "Optional companion"),
    ("It is optional for the morning lecture.", "It is optional after the chapter."),
    ("It is not a substitute for the lab, and it does not contain Al-Waha answers.", "It does not contain Al-Waha answers."),
    ("or after the lab,", "or after you have finished the chapter,"),
    ("after the lab,", "after the chapter,"),
    ("The lab remains the day's `Student_Copy`.", "The matching simulation morning is optional practice."),
    ("The lab remains in `Student_Copy`.", "The matching simulation morning is optional practice."),
    ("Open `Student_Copy` after that chapter.", "If you are also doing the simulation, the matching morning is optional practice."),
    ("The day's `Student_Copy` stays the lab.", "The matching simulation morning stays optional practice."),
    ("without opening the lab files again", "without leaving the book"),
    ("the lab files", "the simulation files"),
]


def rewrite_section_14(text: str, week: str, day: str) -> str:
    pattern = re.compile(
        r"^## 14\. Bridge into .+$([\s\S]*?)(?=^## 15\. )",
        re.M,
    )

    def repl(_: re.Match[str]) -> str:
        return (
            "## 14. If you are also doing the simulation\n\n"
            "This chapter stands on its own. If you are also doing the Al-Waha Simulation, "
            f"the matching morning is Week {int(week)} Day {day}. Open that morning only if you own the simulation. "
            "The book does not require the lab, and the lab does not require this chapter.\n\n"
            "When you finish the chapter, return to the review questions and the transfer prompt. "
            "The transfer prompt is about your own organization. The expert companion is optional depth.\n\n"
        )

    return pattern.sub(repl, text, count=1)


def rewrite_openings(text: str) -> str:
    for pattern, replacement in OPENING_REPLACEMENTS:
        text = re.sub(pattern, replacement, text)
    text = text.replace("The lab steps stay in the Student Copy. ", "")
    text = text.replace("The lab chapters carry the procedure. ", "")
    text = text.replace("It leaves the day's work for the lab. ", "")
    text = text.replace("It does not do the lab for you. ", "")
    text = text.replace("It does not do the lab. ", "It does not solve the simulation. ")
    return text


def rewrite_phrases(text: str) -> str:
    for old, new in PHRASE_REPLACEMENTS:
        text = text.replace(old, new)
    text = re.sub(r"`Student_Copy`", "the matching simulation morning", text)
    text = re.sub(r"Student_Copy", "the matching simulation morning", text)
    text = re.sub(r"`Version 02/Week \d+/Day \d+/Student_Copy(?:/00-background\.md)?`", "the matching simulation morning", text)
    text = text.replace("student copy", "matching simulation morning")
    text = text.replace("Student Copy", "matching simulation morning")
    return text


def process_file(path: Path) -> bool:
    original = path.read_text(encoding="utf-8")
    text = original
    match = re.search(r"Week (\d+)[/\\]Day (\d+)", str(path))
    if path.name.endswith("-expert.md"):
        text = rewrite_phrases(rewrite_openings(text))
    elif match and path.name.startswith("Day "):
        text = rewrite_openings(text)
        text = rewrite_section_14(text, match.group(1), match.group(2))
        text = rewrite_phrases(text)
    if text != original:
        path.write_text(text, encoding="utf-8", newline="\n")
        return True
    return False


def main() -> None:
    changed = 0
    for path in sorted(ROOT.glob("Week */Day *.md")):
        if process_file(path):
            changed += 1
            print(path.relative_to(ROOT))
    print(f"updated {changed} files")


if __name__ == "__main__":
    main()
