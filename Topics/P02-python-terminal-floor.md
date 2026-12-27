# P02 — Python and terminal from the course floor

This prep topic is the floor under the course: open a terminal, move between folders, run Python, and read a test printout. The decision it trains is: whether you can follow a day's setup chapter without guessing what a command did, whether the prompt has returned, and whether a test printed `OK` or `FAILED`.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **terminal** is a window that runs one command at a time. You type a command, press Enter, and wait until the **prompt** returns. The prompt is the mark that the terminal is ready for the next command. A command that sits with no prompt is still running. **Python** is the language the course modules run. This course wants Python 3.12 or newer.

The decision this topic trains has four parts.

1. **What to do.** Open a terminal in the folder the chapter names. Use `cd` to move. List files. Run the one Python command that prints a version of 3.12 or newer. Keep that command name for the rest of the day. Read a test printout for `OK` or `FAILED`. Read a traceback for the file to reopen.
2. **What to refuse.** Refuse to guess the folder. Refuse to install a random package when a command is not recognized. Refuse to repair pasted spaces by hand when the chapter says to paste again. Refuse to treat a missing prompt as success.
3. **What evidence would change the decision.** A version print of 3.12 or newer. A prompt that has returned. A listing that shows the expected folder. An `OK` line. A traceback that names a file.
4. **What a weak learner does instead.** Types into the wrong folder. Edits a paste. Ignores `FAILED`. Installs software the chapter did not authorize. Asks no one when the approved path is blocked.

A **claim**, in this library, is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. "Python is installed" is a claim until a version command prints. This prep page is the floor under later topics. [P01](P01-technical-english.md) is the reading floor. This page is the machine floor.

The topic is done when you can open the terminal, stand in the right folder, print the Python version, and read a test printout without guessing.

## 2. Why an FDE needs it

The course assumes this floor. An FDE in a client environment lives in a terminal more often than in a notebook. Client laptops may block installs. The approved path is the path. A practitioner who cannot tell whether a command finished cannot tell whether a later deploy, a test, or a log read succeeded.

[T05](T05-terminal-git.md) takes terminal, Git, and unfamiliar code further. [T06](T06-production-python.md) takes production Python further. This prep page only asks you to stand on the floor: folder, version, printout.

The mixed cohort includes engineers, data people, architects, product managers, and consultants. Not every reader arrives as a software engineer. Every later day still assumes you can run the chapter's commands and read what they printed.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Open a terminal in the course folder the chapter names.
2. Use `cd` to enter a folder and `cd ..` to move up.
3. List files with `dir` on Windows or `ls` on macOS and Linux.
4. Keep quotes around paths that contain spaces.
5. Run the Python command that prints 3.12 or newer, and keep using that name.
6. Use `py` on Windows only when `python` is not recognized, and only when the chapter allows it.
7. Explain `python -m` as running a module that is already installed.
8. Read `OK` versus `FAILED`, and read a traceback for the file to reopen.
9. Recognize JSON, JSONL, CSV, and YAML as files you read when a chapter says to open one.
10. Stop and ask for help rather than installing a random package or editing a paste by hand.

## 4. Prerequisites

None. Read [P01](P01-technical-english.md) if technical English is new. P01 trains you to tell an instruction from a picture of a file. This page assumes you can follow an instruction once you know which command the chapter authorized.

Later topics: [T05](T05-terminal-git.md), [T06](T06-production-python.md). The course terminal notes sit beside this page: [Version 02 learning terminal notes](<../Version 02/learning/terminal-and-python-basics.md>). Those notes add no file and no command. The day's chapter is still the instruction.

## 5. Mental model

Hold five objects.

The **folder** is where the terminal is standing. Commands that open files look in that folder unless a path says otherwise. Guessing the folder is the first failure.

The **prompt** is the ready mark. When the prompt returns, the command has finished. When the prompt does not return, the command is still running, or the terminal is waiting. Ctrl+C stops a running command when the chapter says so.

The **Python name** is the command that prints a version on this machine: `python`, or `py` when the chapter allows it, or `python3` on many macOS and Linux machines. Use the one that works. Keep using it.

The **module run** is `python -m something`. It runs a module already installed with the course. You do not install a package for it. The chapter names the module.

The **printout** is what the command wrote. A version line. A listing. A test result. A traceback. Read it. A traceback is the block of file names above `FAILED`. The last file name is the file to reopen.

```text
open terminal in the named folder
        |
cd / list  ->  confirm the folder
        |
python version  ->  3.12 or newer
        |
run the chapter's command
        |
prompt returns
        |
read OK, FAILED, or traceback
```

JSON is a set of named values in braces. JSONL is one JSON value per line. CSV is a table with commas. YAML is a set of named values with indentation. You read them when a chapter says to open one. You do not need to write a new format on this page.

## 6. Decision rules

Use these rules when a setup chapter asks you to run a command.

1. **Stand in the folder the chapter names.** List files. If the expected names are missing, stop and find the folder. Do not guess.
2. **Keep quotes around paths with spaces.** `cd "Week 01/Day 01/Student_Copy"` keeps the path as one name. A path with a space and no quotes splits.
3. **Use the command that prints Python 3.12 or newer.** If `python --version` works, keep `python`. If the chapter says `python` is not recognized, use the name the chapter allows.
4. **Do not install a random package** when a command is not recognized. Stop and ask for help.
5. **Wait for the prompt.** A missing prompt means the command is still running.
6. **Ctrl+C stops a running command when the chapter says so.** Do not close the window as the first repair.
7. **Read `OK` as passed and `FAILED` as at least one test did not pass.** Open the traceback. Reopen the named file.
8. **Do not repair pasted spaces by hand** when the chapter says to paste again. Copy from the chapter file, not from a preview. Paste without formatting. Spaces at the start of a Python line are part of the program.
9. **Use `python -m` only for the module the chapter names.** Do not invent a module name.
10. **On a client laptop, use the approved path.** If installs are blocked, stop and ask. Do not sideload.

Evidence that would change a setup decision includes a listing of the right folder, a version print, a returned prompt, and an `OK` line. A second guess leaves the first guess unchanged.

## 7. Foundations at working depth

### 7.1 The terminal

A terminal is a window that runs one command at a time. The day's chapter tells you how to open one already inside the course folder. The course folder is the folder that contains `problem_simulation` and `Week 01`.

`cd` changes the folder. `cd problem_simulation` moves into that folder. `cd ..` moves up one folder. On Windows, `dir` lists the names. On macOS and Linux, `ls` lists the names.

When a path contains a space, the chapter puts it in quotes. Keep the quotes.

The prompt returns when the command has finished. A command that sits there with no prompt is still running. A later chapter says when to press Ctrl+C to stop one.

### 7.2 Python on this machine

`python --version` prints the version. This course wants Python 3.12 or newer.

`python -m something` runs a module that is already installed with the course. You do not install a package for it. The chapter names the module.

`py` is the Windows launcher. Use it only when the chapter says `python` is not recognized. `python3` is the name macOS and Linux often use. Use the one command that prints a version, and keep using that name for the rest of the day.

Write a private note of the Python command that works on this machine. That note is the artifact of this topic.

### 7.3 What a test printout is

A chapter that says to run unittest wants lines like these:

```text
Ran 1 test in 0.001s

OK
```

`Ran` counts the tests. `OK` means they passed. `FAILED` means at least one did not. A traceback is the block of file names above `FAILED`. Read the last file name. That is the file to reopen. Do not repair spaces by hand when the chapter says to paste the block again.

This prep page does not carry lab commands, paste blocks, or solution chapters. Those stay in the day's Student Copy. The skill here is reading what printed.

### 7.4 Files you will see

JSON is a set of named values in braces. JSONL is one JSON value per line. CSV is a table with commas. YAML is a set of named values with indentation. You read them when a chapter says to open one. You do not need to write a new format.

A CSV opened as a spreadsheet can hide the clock and the grain. [P03](P03-spreadsheet-to-sql.md) takes that further. Here, you only need to recognize the file when a chapter names it.

### 7.5 Pasting

Copy from the chapter file, not from a preview. Paste without formatting. The spaces at the start of a Python line are part of the program. If a paste fails, paste again when the chapter says so. Do not "fix" spaces by eye.

### 7.6 Windows, macOS, and Linux names

The same idea has different listing commands. `dir` and `ls` both list. `python` and `python3` can both print a version. The decision is which command works on this machine, not which name is fashionable. Record the working name.

### 7.7 Client laptops

Client environments may block installs, block terminals, or require a named jump host. The FDE uses the approved path. A random installer from the internet is a refused repair. [T10](T10-linux-networking.md) and [T43](T43-hybrid-environments.md) take customer environments further. This page only asks you to stop and ask when the approved path is blocked.

### 7.8 What this page does not do

This page does not teach Git, production packaging, or SQL. It does not unlock a course day. It does not contain lab answers. After the floor is solid, open [T05](T05-terminal-git.md) and [T06](T06-production-python.md) as needed.

## 8. Worked example on a parallel case

A learner opens a terminal for the first setup morning. The invented facts belong to this learner's machine. They are a parallel case for the skill.

The learner types `python --version` and sees `Python 3.12.4`. The setup chapter can continue. The learner writes a private note: "this machine: `python`."

A second learner sees `'python' is not recognized`. The chapter allows `py` on Windows when that happens. The learner types `py --version` and sees 3.12. The note says `py`. The learner does not install a random package from a search result.

A third learner runs a test and sees `FAILED` with a traceback. The last file name in the traceback is the file to reopen. The learner does not edit the paste by hand. The chapter said to paste again if the spaces broke. The learner pastes again from the chapter file.

A fourth learner's prompt does not return. The command is still running. The chapter says when Ctrl+C is allowed. The learner waits, or stops when told, and does not close the window as a guess.

A fifth learner is on a client laptop that blocks installs. The approved path is the client's software center. The learner stops and asks. That stop is the professional move.

## 9. Judgment under client constraints

Client laptops may block installs. The FDE uses the approved path. A personal installer can violate the client's software rule even if it would make Python appear.

A shared lab machine may already have Python. Print the version. Do not assume.

A path with a space is ordinary on Windows. Quotes are the repair. Guessing a short name is not.

If the chapter and this page ever disagree on a day's command, the day's chapter is the instruction. This page is the floor under that instruction.

## 10. Where this appears in an FDE engagement

Before Day 1, and whenever a later day says to skip the installer. Also whenever a client machine needs a version print before any other work.

The running rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha commands, counts, or measurements.

On a later client, print the version, confirm the folder, and use the approved path.

## 11. Failure modes

**Guessing the folder.** Commands run against the wrong files.

**Ignoring a traceback.** `FAILED` is treated as noise.

**Editing a paste by hand.** Spaces change, and the program changes.

**Installing a random package.** The approved path is skipped.

**Missing prompt treated as done.** The command is still running.

**Quotes dropped.** A path with a space splits.

**Wrong Python name kept.** One command works, another is typed later.

**Preview copy.** Formatting arrives with the paste.

**Client block ignored.** A personal installer is used.

**Lab answers sought on this page.** The day's chapter holds the procedure.

A weak learner guesses. A stronger learner prints, lists, reads, and asks.

## 12. Field checklist

- Terminal opens.
- Folder is correct. Listing matches the chapter.
- Quotes kept on paths with spaces.
- Python version prints 3.12 or newer.
- Working Python name written down.
- Prompt returns before the next command.
- `OK` versus `FAILED` can be read.
- Traceback names the file to reopen.
- Paste comes from the chapter file.
- Blocked install leads to a stop and a question.
- No random package installed.
- Help asked rather than a guess.

## 13. Artifact or evidence

A private note of the Python command that works on this machine, and the folder the terminal must stand in.

**Must contain.** Machine name or a private label. Working Python command. Version printed. Date.

**Must not claim.** That a missing prompt is success. That a random install is approved. That this page contains the day's lab commands.

**Traceability.** You can reprint the version and see the same working command.

## 14. Course lookup

Before Week 1 Day 01. Also [Version 02 learning terminal notes](<../Version 02/learning/terminal-and-python-basics.md>). Then [T05](T05-terminal-git.md) and [T06](T06-production-python.md) as needed.

The lecture chapter still comes first on a course day. The lab still comes after the lecture. This topic does not unlock a day and does not contain lab answers.

## 15. Review, transfer, and further reading

### Review

1. What does `OK` mean?
2. What do you do when the prompt does not return?
3. Why keep quotes around a path with a space?
4. When may `py` be used?
5. What does `python -m` run?
6. What does a traceback tell you to reopen?
7. Why paste again rather than repair spaces by hand?
8. What do you do when `python` is not recognized and the chapter allows another name?
9. What do you do on a client laptop that blocks installs?
10. What private note should you keep?

### Transfer prompt

Open a terminal and print the Python version. Write the working command in a private note.

### Further reading

- The course terminal notes: [Version 02 learning terminal notes](<../Version 02/learning/terminal-and-python-basics.md>).
- [P01](P01-technical-english.md), [T05](T05-terminal-git.md), [T06](T06-production-python.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** Can you follow setup without guessing?
2. **Terminal.** One command. Prompt returns when finished.
3. **Folder.** `cd`, list, quotes for spaces.
4. **Python version.** 3.12 or newer. Keep the working name.
5. **`python -m`.** Module already installed. Chapter names it.
6. **OK versus FAILED.** Traceback names the file.
7. **Paste.** Chapter file. Do not repair spaces by hand.
8. **Blocked install.** Approved path. Ask. Do not guess.
9. **Artifact.** Private note of the working command.
10. **Neighbors.** P01, T05, T06.
