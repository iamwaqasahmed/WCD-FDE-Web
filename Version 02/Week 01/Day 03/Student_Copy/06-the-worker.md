# 06 — The worker

[Chapter 05](05-the-stream.md) was the reading. This chapter asks you to repair the failing starter. The check runs the worker again, so the log has to come from these files.

Read what the starter gets wrong. Then edit the copies under `work/workflow`. Then run the command. This page does not give you a finished file to paste.

The starter copies are [worker.py](packet/workflow/worker.py), [calendar_count.py](packet/workflow/calendar_count.py), and [tools.py](packet/workflow/tools.py). Chapter 01 copied them to `work/workflow`. Read the packet copies. The comments say what the starter does. Leave [tools.py](packet/workflow/tools.py) as the mock. You edit the copies under `work/workflow`.

A coding assistant may see the scripts. It may not see [intake.jsonl](packet/release/events/intake.jsonl). Do not paste that file into a prompt. Do not copy it into `work/`.

## What the starter gets wrong

The check names the case. It does not name the due date, the clause, or the state that would fit. These are the misses. You repair the work copies until those misses stop.

- The starter calendar counts Monday through Friday and ignores the calendar file. Friday and Saturday are the weekend. The holidays are the dates in the calendar file. The day of `referral.submitted` counts when it is a working day.
- The starter books, and it treats a queued reply as a booking. The policy says not to book. `h-ain` has no slot API, so that hold stays `none`.
- A repeated event id opens a second approval. Skip an event id you have already seen. One referral keeps one approval id.
- The starter keeps the last letter in file order. Keep the higher sequence. Start the clock from the lowest sequence.
- The starter picks the highest criteria version. Pick the document whose status is in force.
- The starter never flags a duplicate. An open row with the same patient and specialty is flagged. The referral still waits for a coordinator, and it is not booked.
- The starter ignores finish. A compensate fault releases the hold. A retry fault is tried the policy's count of times, then recorded as a dead letter and not applied.

## Repair the two files

Edit the copies chapter 01 made. Leave the packet copies unchanged.

- [work/workflow/calendar_count.py](work/workflow/calendar_count.py)
- [work/workflow/worker.py](work/workflow/worker.py)

Leave [work/workflow/tools.py](work/workflow/tools.py) unchanged.

The links open once chapter 01 has written the files. If a link does not open, run `python "Week 01/Day 03/Student_Copy/prepare_work.py"` from a terminal in the course folder, then open `Week 01/Day 03/Student_Copy/work/workflow`. A second run of that command, with no extra word, puts the starter back and erases these two files.

Read the miss. Change the work file. Run the worker again. If a command prints `SyntaxError` or `IndentationError`, read the line Python named and repair that line. Do not look for a finished block to paste.

A parallel case, not this cluster: a clinic queue that counts Monday to Friday will miss a Sunday opening. The same kind of miss is on this morning's calendar. The nouns here are Al-Waha's. The repair is yours.

## Run it

Open a new terminal in the course folder, the same way as chapter 01. The window you used for the build is still inside `problem_simulation`. Leave that window.

If chapter 01 told you to use `py` instead of `python`, use `py` in this command too.

```text
python "Week 01/Day 03/Student_Copy/work/workflow/worker.py" --pack "Week 01/Day 03/Student_Copy/packet/release" --out "Week 01/Day 03/Student_Copy/work/scenario-log.json"
```

The command prints nothing when it works. An empty line after the command is success. It writes [scenario-log.json](work/scenario-log.json). The link opens once the command has written the file. Open that file. The list is in the file, not in the terminal.

You should see one block per scenario, in this order: `order`, `happy`, `friday`, `holiday`, `ain`, `replay`, `duplicate`, `compensation`, `dead-letter`. Every live block has `"booked": false`. The dead-letter block has `"approval_ids": []`.

If a block says `"booked": true`, the file that ran is still the starter. Repair the worker. Do not hand-edit the log. The check will not read your edit.

If the terminal prints `SyntaxError` or `IndentationError`, repair the line Python named. If it says `python` is not recognized, use `py`.

## Label the log

Open [notes/scenario-lines.md](notes/scenario-lines.md). The check does not read this worksheet. Fill it anyway. It is how you see what each block in the log means.

Find the block whose `"scenario"` matches the row. Copy the text after each field name into the worksheet. A block looks like this. The values here are blank on purpose. Yours are filled in.

```text
"scenario": "happy",
"due": "",
"suggested_facility": "",
"booked": false,
"duplicate": false,
"hold": "",
"dead_letter": false
```

Copy `due`, `suggested_facility`, `booked`, `duplicate`, `hold`, and `dead_letter`. On the dead-letter block, `due` is two quotes with nothing between them. Leave that worksheet cell blank. Then write the rule from the log in the last column. This page does not give you the due date. The log does.

## How a due date is counted

Do the policy's own example first. Then do `friday`, then `holiday`.

Open a terminal in the course folder. This command prints a date and the nine dates after it, each with its weekday name. The date in the command is the day the engagement opens, from [zones.md](packet/kickoff/world/zones.md). It is not one of today's referrals.

```text
python -c "import datetime; start=datetime.date.fromisoformat('2027-01-10'); [print((start+datetime.timedelta(days=i)).isoformat(), (start+datetime.timedelta(days=i)).strftime('%A')) for i in range(10)]"
```

You should see `2027-01-10 Sunday` on the first line.

[pol-sla.md](packet/release/policy/pol-sla.md) says a referral submitted on Sunday counts Sunday as day one and Monday as day two. The number of days is the `working_days` line on that page. That line is 2, which is why the count stops on day two. On your list, Sunday is the first line and Monday is the next line. Friday and Saturday would be skipped. A date in the calendar's `holidays` list would be skipped. That is the shape of every due date today.

For the friday row, then the holiday row:

1. In [intake.jsonl](packet/release/events/intake.jsonl), search for `"scenario": "friday"`. Copy the ten characters of `occurred_at` before the letter T.
2. Run the same command with that date in place of `2027-01-10`.
3. Walk down the printed list. Skip a line whose weekday is Friday or Saturday. Skip a line whose date is in [business-calendar.json](packet/release/calendar/business-calendar.json) under `holidays`.
4. The first line you do not skip is day one. The second line you do not skip is day two. The date on day two is the due date.
5. That date should be the `due` you copied from the log. If it is not, count the list again before you touch the file. The start line counts when you did not skip it. Friday, Saturday, and a holiday date do not count. If the second count still disagrees with the log, the calendar script that ran is still the starter. Repair the calendar file.

Use the same five steps for `"scenario": "holiday"`.

Next: [07 — The note](07-the-note.md).
