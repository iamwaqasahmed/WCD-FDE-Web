# P02 — Python and terminal from the course floor

This prep topic is the floor under the course: open a terminal, move between folders, run Python, and read a test printout. The decision it trains is: whether you can follow a day's setup chapter without guessing what a command did.

## 1. What this topic is, and the decision it trains

A **terminal** runs one command at a time. **Python** runs the course modules. The decision is whether the prompt has returned, whether the version is 3.12 or newer, and whether a test printed `OK` or `FAILED`.

## 2. Why an FDE needs it

The course assumes this floor. An FDE in a client environment lives in a terminal more often than in a notebook.

## 3. Learning objectives

- Open a terminal in the course folder.
- Use `cd` and list files.
- Run `python --version`.
- Read `OK` versus `FAILED`.

## 4. Prerequisites

None. Read [P01](P01-technical-english.md) if technical English is new.

## 5. Mental model

The prompt returns when the command has finished. A traceback names the file to reopen.

## 6. Decision rules

1. Use the command that prints Python 3.12 or newer.
2. Keep quotes around paths with spaces.
3. Do not repair pasted spaces by hand when the chapter says to paste again.
4. Ctrl+C stops a running command when the chapter says so.

## 7. Foundations at working depth

`cd`, `dir` or `ls`, `python -m`, JSON, JSONL, CSV, YAML as files you read. Windows `py` only when `python` is not recognized.

## 8. Worked example on a parallel case

A learner types `python --version` and sees 3.12. The setup chapter can continue. A learner who sees "not recognized" tries the name the chapter allows, then stops and asks for help rather than installing a random package.

## 9. Judgment under client constraints

Client laptops may block installs. The FDE uses the approved path.

## 10. Where this appears in an FDE engagement

Before Day 1, and whenever a later day says to skip the installer.

## 11. Failure modes

- Guessing the folder.
- Ignoring a traceback.
- Editing a paste by hand.

## 12. Field checklist

- Terminal opens.
- Folder is correct.
- Python version prints.
- Test printout can be read.

## 13. Artifact or evidence

A private note of the Python command that works on this machine.

## 14. Course lookup

Before Week 1 Day 01. Also [Version 02 learning terminal notes](<../Version 02/learning/terminal-and-python-basics.md>).

## 15. Review, transfer, and further reading

1. What does `OK` mean?
2. What do you do when the prompt does not return?

Transfer: open a terminal and print the Python version.

Further reading: the course terminal notes.

## 16. Instructor slide spine

1. Terminal.
2. Folder.
3. Python version.
4. OK versus FAILED.
5. Ask for help rather than guess.
