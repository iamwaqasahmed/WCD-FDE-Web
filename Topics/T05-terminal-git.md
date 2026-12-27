# T05 — Terminal, Git, and unfamiliar code

This topic is about **working in a shell, with files and Git, on a repository you did not write**. The decision it trains is: whether you may change anything yet, what evidence you must hold before you claim a failure, and what you refuse when a client asks you to repair the running copy at once.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A forward deployed engineer spends a large part of every engagement inside someone else’s files. The client already has a repository, a running process, a log from last night, and a sentence about what went wrong. Your first professional act is to find out which of those things is a fact, which is a claim, and which folder the running process actually reads.

This topic trains that act. It covers six working skills that belong together:

- Using a **shell**, the program that reads a command, runs it, and returns an exit status.
- Treating **files** as the objects the shell and Git operate on: paths, text, encodings, generated output, and logs.
- Reading a **diff**, the line-by-line record of what changed between two versions of a file or a tree.
- Using **branches** as named pointers to commits, so you can inspect the running line of work without rewriting it.
- **Reading a repository you did not write**, from the entry point and the last commit, after you have opened the files.
- **Reproducing a failure from logs**, so a reported error becomes a result you can point at.

The decision is narrower than “learn Git.” After this topic you should be able to answer four questions in order.

1. Where am I, and which files does this window actually see?
2. Which revision is running, and how does it differ from the revision people talk about?
3. Can I make the reported failure happen again, on a copy, from the log?
4. What am I allowed to change, and on which branch, given the client’s constraints?

You refuse three common shortcuts. You refuse to edit the running checkout in place. You refuse to treat a stakeholder’s sentence as a diagnosis. You refuse to declare a cause before the failure has been reproduced, or before the log has been shown to be unreproducible for a stated reason.

Evidence that would change the decision includes a clean reproduction on the running revision, a drop file whose columns contradict the code, a branch that is not the branch the process started from, and a log whose timestamp, host, and revision do not match the tree you opened. A weak engineer changes files until the symptom disappears and cannot say which revision they changed.

## 2. Why an FDE needs it

The FDE is embedded with one client. The repository on that client’s machine is rarely the repository in the proposal. Contractors leave. Hotfixes land on a live branch. A README describes last quarter’s column names. The overnight job writes a log that nobody opened. The person who asked for help often has a true observation (“the batch failed”) attached to an untested cause (“the new portal sent bad files”).

The shell shows the working directory, the process output, and the files the job actually read. Git shows whether the tree in front of you is the tree that failed. A diff shows a colleague the exact lines that differ. A branch lets you inspect the live line of work and still keep a place to prepare a change. A method for unfamiliar code keeps you from rewriting modules you have not yet located. A reproduction lets a later reviewer see whether the failure is still present.

This skill sits under later technical topics. Production Python, SQL, HTTP contracts, tests, deployment, and incident work all assume that you can open the right folder, read the right revision, and make a failure happen again. Discovery still needs it: when an operator says the system “always” fails on a given file, the next request is to open that file and the log.

Skipping the skill has a specific cost. You ship a change against `main` while production runs another branch. You repair a missing column by editing last night’s drop, which destroys the evidence. You paste a log that contains personal data into a ticket. You spend a morning in the wrong directory and report that a module does not exist.

## 3. Learning objectives

After this topic, you should be able to:

- Explain what a shell does with a command, a working directory, standard output, standard error, and an exit status.
- Move through a file tree, distinguish a relative path from an absolute path, and confirm the folder a window is in before you run a job.
- Read a text file, a log, and a generated output without treating a preview as the file itself.
- Use Git status, history, and diffs to say which files changed, which changes are staged, and how two revisions differ.
- Explain a branch as a movable pointer to a commit, and say which branch a running process is likely to be using.
- Open a repository you did not write and produce a short map: entry point, configuration, tests, logs, and the revision in force.
- Reproduce a failure from a log on a copy of the input, or write down why reproduction is blocked.
- Separate a claim, a request, and a fact when a client reports a failure.
- Produce a reproduction note that another engineer can follow without sitting beside you.
- Refuse in-place edits on a live checkout, destruction of the original log or drop, and a diagnosis that rests only on a stakeholder sentence.

## 4. Prerequisites

Read [P02 — Python and terminal from the course floor](P02-python-terminal-floor.md) first. That prep topic is the floor: opening a terminal, changing folder, listing names, running Python, and reading a short test printout. This topic assumes that floor and then trains professional use of the shell, Git, unfamiliar repositories, and logs.

[P01 — Reading technical English for this program](P01-technical-english.md) helps if command manuals and error text are still slow to read. You do not need the later foundation topics before this one. [T06 — Production Python](T06-production-python.md), [T10 — Linux, networking, and the customer environment](T10-linux-networking.md), [T12 — Working safely with coding assistants](T12-coding-assistants.md), [T44 — Software testing for FDE systems](T44-software-testing.md), [T49 — Observability for AI systems](T49-observability.md), and [T52 — Incidents, runbooks, and operating ownership](T52-incidents-runbooks.md) all reuse the habits trained here.

If Git is not installed on the machine you are using, install it from the official Git downloads and confirm that a version string prints. This topic does not depend on a particular graphical Git client. A terminal and a text editor that can show the file itself are enough.

## 5. Mental model

Hold five objects in mind. Confusing any two of them is the usual source of a false start.

**The shell** is a command language interpreter. POSIX describes it as a program that reads input, breaks that input into words and operators, expands those words, performs redirection, runs a built-in or an executable, waits, and collects an exit status. The prompt is the shell telling you it is ready for the next command. A window that shows no prompt is still running something.

**The working directory** is the folder the shell currently treats as “here.” Every relative path is resolved from that folder. Two terminal windows on the same machine can sit in two different folders. A command that cannot find a file is often a command run from the wrong here.

**The file tree** is the set of files and folders on disk. Git does not replace that tree. Git records snapshots of tracked files and can restore a snapshot into the tree. Generated files, logs, and local secrets may sit in the tree without being tracked.

**The Git repository** stores snapshots. A **commit** is a snapshot plus metadata: author, time, message, and a pointer to the parent commit or commits. A **branch** is a movable pointer to one commit. **HEAD** is Git’s name for the commit, or the branch, that the working tree is currently based on. The **index**, also called the staging area, is the snapshot you are preparing for the next commit. The official Git documentation describes `git status` as a report of three comparisons: index against HEAD, working tree against index, and untracked paths that ignore rules do not hide.

**The running system** is a process that started from some folder, some revision, some configuration, and some input. The repository you cloned this morning may not be that process. The branch named in a slide may not be that process. The log is the process’s own writing about what it did. Reproduction means making a process, under stated conditions, produce the same failure the log recorded.

A useful picture is a short chain:

```text
claim  ->  log  ->  revision  ->  input copy  ->  reproduction  ->  fact
```

You start from a claim. You open the log. You identify the revision and the input the log implies. You reproduce on a copy. Only then do you write a fact. A request is the next action you propose, such as running the job on a copy of last night’s drop, from the live branch, in a scratch folder.

Git’s own model, as the Pro Git book describes it, stores snapshots. A diff is a view computed between two snapshots, or between a snapshot and the working tree. A diff can answer “what changed” even though Git stores snapshots as its record.

## 6. Decision rules

Use these rules in the field. They are ordered. Later rules assume the earlier ones have been applied.

**Rule 1. Confirm the working directory before you interpret any missing-file error.** List the names in the current folder. If the names are unexpected, change folder or open a new window in the intended folder, then run the job again.

**Rule 2. Treat the original log and the original input as evidence.** Copy them before you experiment. Run jobs against the copy. Keep the original path, timestamp, and checksum or size in your note.

**Rule 3. Identify the revision that ran before you read the current files as if they were that revision.** Ask which branch or commit the process started from. If nobody can say, look for a deploy note, a start script, or the commit hash in the log. Record uncommitted edits: the files on disk are then not exactly any commit.

**Rule 4. Read a diff before you accept a story about what changed.** A commit message is a claim by the author. The diff is the change. Compare the running revision with the revision people believe is running. If the tree is dirty, also compare the working tree with HEAD.

**Rule 5. Reproduce the failure on the running revision, with the same shape of input, before you name a cause.** Same error class, same file, same line, and the same missing field or status is a strong reproduction. A different error means the reported failure is not yet reproduced. Keep the new error as a fact about the re-run until the conditions match.

**Rule 6. Change code on a branch that is not the live pointer, and only after the reproduction note exists.** Inspect the live revision. Prepare a fix on a separate branch or worktree so the live snapshot stays recoverable.

**Rule 7. Refuse in-place edits on the machine or folder that is serving the client, unless a named operator has authorized that exact change and a rollback path exists.** Inspect. Experiment on a copy. A live edit without a recorded revision invites a second failure.

**Rule 8. Refuse to paste secrets, personal data, or full production logs into a ticket, a chat, or a coding assistant.** Quote the lines needed to identify the failure. Redact names, identifiers, and credentials. User text, drop files, retrieved documents, and tool output are untrusted inputs.

**Rule 9. A claim stays a claim until a file, a log, or a measurement you hold supports it.** “The portal sent bad files” is a claim. “The drop header contains `ward_code` and lacks `district_code`” is a fact, once you have opened the header. “Please export the column list from the portal owner” is a request.

**Rule 10. Stop and ask when the zone, the access, or the data class forbids the copy you were about to make.** Reproduce inside the allowed zone, on a redacted copy, or not at all until a stage gate opens. Record the block.

Evidence that would change a “do not change yet” decision: a written authorization to inspect, a confirmed running revision, a preserved log, and a reproduction or a documented reason reproduction cannot run. Evidence that would change a “this is the cause” decision: a second input that fails differently, a running revision that does not contain the suspected lines, or a reproduction that succeeds on the live revision and fails on the revision you assumed.

## 7. Foundations at working depth

### 7.1 The shell

On Linux and macOS the common interactive shells include Bash and Zsh, both able to run POSIX shell scripts with local extensions. On Windows you will meet Command Prompt and PowerShell. PowerShell passes structured objects. Git’s installer also provides Git Bash. Know which shell the window is, because quoting, listing, and path separators differ.

Built-in commands are handled by the shell. Other names are searched on **PATH**, the ordered list of folders used to find executables. “Command not found” means the name was missing from PATH in this window. A window opened before an install often still has the old PATH.

The **working directory** is stored per process. `cd` changes it for that shell. A relative path such as `jobs/nightly_status.py` is resolved from the working directory. An absolute path starts from the filesystem root, or from a drive letter on Windows. When a path contains a space, quote it so the shell treats it as one word. POSIX quoting exists because the shell splits on whitespace unless you prevent that split.

Every command returns an **exit status**. POSIX treats zero as success and a non-zero value as failure. Scripts and later pipeline steps depend on that number. If a job appears to have finished and the clerk still sees yesterday’s output, check whether the exit status was non-zero and whether a later step still published a stale file.

A process has three standard streams. **Standard input** is where it reads. **Standard output** is where ordinary results go. **Standard error** is where diagnostics go. Redirection sends those streams to files. A pipeline sends one process’s standard output into the next process’s standard input. When you capture a log, know whether the operator captured standard output, standard error, or both. A traceback written to standard error will be missing from a file that captured only standard output.

The prompt returning means the command has finished. A frozen-looking command may be waiting for input, a network call, or more computation. Know how your shell interrupts a foreground command before you close the window.

Windows and POSIX differ in listing commands and path separators. Confirm here, confirm the executable, run, read the status, keep the output. Follow a client runbook on the shell it names.

### 7.2 Files

A **file** is a named sequence of bytes. A **folder** is a named container of files and other folders. The **path** is the route to that name.

Text files use an **encoding**, most often UTF-8. A drop can fail if the job expects UTF-8 and the file was saved otherwise, or if a byte-order mark sits on the first column name. When a header comparison fails, open the raw header and compare the exact column strings.

Distinguish a source file, a configuration file, a generated file, a log, and a secret. Source and shared configuration usually belong in Git. Generated files can often be rebuilt. Logs are evidence and often contain operational or personal data. Secrets stay out of Git, tickets, and assistant prompts. A `.gitignore` file lists patterns for paths that should remain untracked. Ignore rules do not untrack a file that is already tracked. If a secret was committed, ignoring it later leaves it in history.

Read files in an editor that shows the file itself. A preview can hide spaces or wrap lines. For a CSV drop, the first line is part of the contract. For a log, the timestamp and the process name identify the event.

Search a tree you did not write for the names the log already gave you: the job file, the missing key, the column name. Edit a file only after you know whether it is tracked, generated, and the copy the running process reads.

### 7.3 Diffs

A **diff** is a description of how one text differs from another. Git’s `git diff` command can compare the working tree with the index, the index with a commit, two commits, or two files on disk. Default `git diff` shows unstaged changes. `git diff --staged` shows what is staged for the next commit. `git diff HEAD` shows all changes since the current commit. `git diff A B` shows how tree B differs from tree A.

The common display is a **unified diff**. A hunk header names the line ranges. Lines starting with a space are context. Lines starting with `-` are removed from the first side. Lines starting with `+` are added on the second side. Read the file names at the top of each patch before you read the hunks. A one-line change in a job file can matter more than a large change in a comment.

```text
diff --git a/jobs/nightly_status.py b/jobs/nightly_status.py
--- a/jobs/nightly_status.py
+++ b/jobs/nightly_status.py
@@ -38,7 +38,7 @@ def load_portal_drop(row):
     application_id = row["application_id"]
-    ward = row["ward_code"]
+    ward = row["district_code"]
     return application_id, ward
```

This hunk says that the second snapshot reads `district_code` where the first snapshot read `ward_code`. That is a fact about the two files. Whether the live drop uses either name is a separate fact, obtained by opening the drop.

`git status` answers which files changed. `git diff` answers how they changed. Use both. Status without a diff hides a one-character field rename. Diff without status can miss an untracked drop file sitting beside the job.

Whitespace, line endings, and encoding can produce large diffs with little behavioral change. Record those differences before you rewrite a file. Binary files need size, timestamp, and a checksum. Name the two sides of a diff before you interpret it. A laptop `main` compared with a laptop working tree does not show how production differs from `main`.

### 7.4 Branches

A **branch** in Git is a lightweight movable pointer to a commit. Creating a branch writes a new pointer. **HEAD** usually points to the branch you have checked out. When you commit, that branch pointer moves forward. When you switch branches, Git updates HEAD and rewrites the working tree to match that snapshot, provided it can do so without losing uncommitted work.

`git switch` changes branches. `git switch -c name` creates a branch and switches to it. Older runbooks still use `git checkout`. Switching changes the files you see.

**Remote-tracking branches**, such as `origin/main`, record where a branch stood on a remote at the last fetch. Local `main` can be behind, ahead, or diverged. Fetching updates those pointers and leaves the working tree as it was.

The default branch is often `main`. Some repositories still use `master`. The live branch may be `desk-live`, `release`, or `prod`. Ask which pointer the running process follows. Then inspect that pointer.

Prepare a client fix on a branch taken from the live commit, and keep the live pointer where it was until review and release move it. If the working tree is dirty, record the dirt as evidence, or set unrelated local work aside. Mixing the two produces a commit nobody can explain.

`git log` lists commits reachable from a starting point, newest first. `git log --oneline` shortens each commit to a hash and a subject. `git log -- path` limits history to commits that touched a path. A commit subject is a claim. Open the commit with `git show` and read the diff when the subject matters to the failure.

Tags mark a commit with a stable name, often a release. If production is “the 2026.11.02 tag,” that tag is a better starting point than a branch that has moved since the deploy.

### 7.5 Reading a repository you did not write

Unfamiliar code is the normal case. Build a map before you build an opinion.

Start at the root. Treat the README as a claim. List top-level names and note which folders are tracked.

Find the **entry point**: the command or file that starts the process the client cares about. The log usually names the job. The start script or scheduler usually names the command. Disagreement is a fact.

Find **configuration**: environment files, YAML or JSON settings, and path constants. Many reported bugs are a process reading a different folder or column map from the README.

Find **tests** if they exist. A passing test on your laptop leaves production unproven. A failing test that matches the log is useful. Absence of tests means reproduction uses the job itself.

Find the **revision**. `git status` reports the branch and cleanliness. `git log -1` reports the latest commit on HEAD. Compare any hash in the production log with HEAD.

Read the failing file at the logged line, then the callers, then the input path. Stop when you can state how input becomes output and where that path broke.

Keep a short map as you go:

```text
Repository: permit-desk
Entry point: jobs/nightly_status.py, started by scripts/run_nightly
Config: config/desk.yaml, drop folder path
Input: portal drop CSV
Output: status extract CSV
Live pointer: desk-live at <hash>
Log: logs/nightly-2026-11-03.log
Unknowns: which host ran the job; whether the drop was archived
```

That map lets a second engineer start where you stopped. Leave unfamiliar code unreformatted while you are mapping it. Cleanup diffs hide the lines that matter. A coding assistant can propose a map. The files remain the source. [T12](T12-coding-assistants.md) covers that boundary.

### 7.6 Reproducing a failure from logs

A **log** is a file or stream of records written by a process. A useful line carries a timestamp, a severity, a process name, and a message. A **traceback** is the chain of files and lines active when the error was raised. Read the last frames first. Runtime frames still name the error class, such as `KeyError` or `FileNotFoundError`.

Reproduction is a controlled re-run. Match, or document the difference in:

- the code revision;
- the configuration;
- the shape of input, preferably a copy of the original input;
- the command line or entry point;
- a scratch output folder, so the re-run cannot overwrite production output.

A strong reproduction produces the same error class, the same repository file and line, and the same missing key or status. Record the command, the working directory, the revision, the input copy path, the exit status, and the matching lines from the new output.

A weak reproduction is “I ran something and it failed.” If the new failure is a missing module, you may be in the wrong folder or the wrong environment. That is a fact about your re-run. Repair the re-run conditions, then try again.

If reproduction is blocked, write the block as a fact. Use the archived log, the drop header, the running revision, and a redacted check of the failing function. Record only reproductions you actually ran.

Logs can omit the failure. A job can catch an error and still exit zero. A wrapper can hide the child status. A later run can bury last night’s traceback. Read the start of the run, the failure, and the exit. If the file is rotated, confirm you have the file for the named timestamp.

Copy the minimum from logs that may hold secrets or personal data. Record timestamps as written, including any offset, and keep the operator’s notice time as a claim.

### 7.7 A minimal Git inspection sequence

Adapt this professional inspection to the repository in front of you. Run it from the repository root, after Rule 1.

1. Confirm the folder and that Git sees a repository.
2. Read status: branch, cleanliness, untracked files.
3. Read the latest commit on HEAD.
4. List local and remote-tracking branches.
5. If a live pointer is named, compare it with HEAD and read that pointer’s latest commit.
6. Diff the two pointers that matter, limited to the paths the log named.
7. Open the log and the input copy.
8. Reproduce on a scratch path.
9. Write the note.

The matching inspection commands include `git status`, `git log`, `git branch`, `git diff`, and `git show`. Learn what each one reports. The note is what another person can review.

## 8. Worked example on a parallel case

The parallel case is the **Harborview municipal permit desk**. Harborview is invented. The desk issues building and occupancy permits. An overnight job reads a CSV drop from the applicant portal and writes a status extract for the morning clerks. A contractor built the job and left. The desk supervisor asks an FDE to repair the portal feed, because last night’s batch failed.

### 8.1 Claims on arrival

The supervisor’s sentences, recorded as claims:

- The overnight batch failed.
- The new applicant portal sent bad files.
- The job on `main` is what the clerks rely on.

The operator adds two further claims:

- The failure was noticed at 07:40 local time.
- Nobody changed the job last week.

None of these sentences is yet a fact. The FDE’s first request is access to the repository, the log folder, and a copy of last night’s drop, inside the desk’s allowed zone.

### 8.2 Confirming here, then mapping the repository

The FDE lists the current folder, finds `permit-desk`, and sees `README.md`, `jobs/`, `scripts/`, `config/`, `tests/`, and `logs/`. Git status reports:

```text
On branch main
Your branch is up to date with 'origin/main'.
nothing to commit, working tree clean
```

That status is a fact about this clone. The README claims that portal drops use `ward_code`, and that `scripts/run_nightly` starts `jobs/nightly_status.py`. `config/desk.yaml` names `data/inbox` and `data/outbox`. A short test loads a sample row with `ward_code`. The FDE continues, because last night’s run is the question, and this checkout is a clean `main`.

### 8.3 The log as the first hard evidence

The operator provides `logs/nightly-2026-11-03.log`. The relevant excerpt, with identifiers already reduced to desk-safe placeholders, reads:

```text
2026-11-03T02:14:02+03:00 INFO  nightly_status start revision=desk-live@9f3c1a2
2026-11-03T02:14:03+03:00 INFO  reading drop data/inbox/portal-2026-11-03.csv
2026-11-03T02:14:07+03:00 ERROR nightly_status failed
Traceback (most recent call last):
  File "jobs/nightly_status.py", line 41, in load_portal_drop
    ward = row["district_code"]
KeyError: 'district_code'
2026-11-03T02:14:07+03:00 ERROR nightly_status exit=1
```

Facts now available from the log:

- The run started at 02:14 local offset `+03:00`. The 07:40 sentence is when the failure was noticed.
- The process reported revision `desk-live@9f3c1a2`.
- The process read `data/inbox/portal-2026-11-03.csv`.
- The process raised `KeyError: 'district_code'` at line 41 of `jobs/nightly_status.py`.
- The process exited with status 1.

The claim that the job on `main` is what the clerks rely on is now in tension with the log. The log names `desk-live`.

### 8.4 Branches and the diff

The FDE lists branches. Local names include `main` and `desk-live`. The latest commit on `desk-live` is `9f3c1a2`, subject `hotfix: read district_code from portal export`, dated 2026-11-02. The latest commit on `main` is older and does not contain that subject.

The FDE diffs the job file between the two pointers:

```text
git diff main desk-live -- jobs/nightly_status.py
```

The hunk matches the earlier example in section 7.3. On `main`, line 41 reads `ward_code`. On `desk-live`, line 41 reads `district_code`. The commit message is now supported by a diff. The operator’s claim that nobody changed the job last week is contradicted by the commit date and the diff.

The FDE also checks `git status` on a second worktree checked out at `desk-live`. The tree is clean. The running revision, if the log’s hash is honest, is a clean snapshot. That still needs confirmation from the start script or the scheduler on the job host. The FDE records the request: confirm that the overnight scheduler starts the `desk-live` checkout.

### 8.5 The drop header

The FDE copies `portal-2026-11-03.csv` to a scratch folder and opens the header of the copy. The header contains `application_id`, `ward_code`, `submitted_at`, and `status`. It does not contain `district_code`. That is a fact about last night’s drop. It supports a narrower statement: this drop cannot satisfy a job that requires `district_code`. It does not yet prove that the portal sent bad files. The README and the test sample both treat `ward_code` as the expected column. The portal owner has not yet been asked for the current export contract.

### 8.6 Reproduction

On the `desk-live` worktree, with configuration pointed at the scratch drop and a scratch outbox, the FDE runs the same entry point the start script uses. The job raises `KeyError: 'district_code'` at line 41 and exits with status 1. The new traceback matches the log. The original drop and the original log remain in place.

A second run, on `main`, with the same scratch drop, completes and writes an extract. That second run is also a fact. It shows that last night’s drop is readable by the revision the README describes. It does not, by itself, authorize a production rollback. Rollback is a release decision under the desk’s change rules.

### 8.7 Decision on the parallel case

The FDE can now write facts:

- Last night’s job reported `desk-live@9f3c1a2`.
- That revision reads `district_code`.
- Last night’s drop contains `ward_code` and does not contain `district_code`.
- The failure reproduces on `desk-live` with a copy of that drop.
- The same drop loads on `main`.

The FDE refuses to edit `desk-live` on the job host. The FDE refuses to rewrite the drop. The FDE refuses to tell the supervisor that the portal is at fault.

The request to the desk is: confirm the scheduler’s checkout; ask the portal owner for the export column list in force; if the contract is still `ward_code`, prepare a revert of the hotfix on a branch taken from `desk-live`, and release it through the desk’s normal change path. Evidence that would change this decision includes a portal contract that now requires `district_code`, a second drop from the same night that actually contains `district_code`, or a scheduler record showing that a different revision ran.

The supervisor’s original sentence mixed a true observation with an untested cause. The shell, the files, the log, the branch list, the diff, and the reproduction separated those parts.

## 9. Judgment under client constraints

Client environments rarely offer a clean laptop and a public clone. Judgment is the skill of keeping the method intact when the constraints tighten.

**Access may be read-only.** You may be allowed to read the repository and the log, and forbidden to run the job. Then your artifact is an inspection note plus a reproduction plan the operator can run. Read-only access is permission to inspect, and it is not permission to copy the repository to a personal machine.

**The live host may be the only host.** If policy allows a re-run only on that host, use a scratch input folder and a scratch output folder, and obtain a named authorization. Record the authorization in the note. If policy forbids any re-run, stop at log, revision, and input header, and say that reproduction is blocked.

**The repository may be incomplete.** Some clients hand over a zip of the code with no `.git` folder. You can still read files and reproduce a job. You cannot honestly speak about branches or commit hashes. Ask for the Git history, or record that history was not provided. A zip is a snapshot without a named revision.

**The working tree may already be dirty.** Operators sometimes edit production files during an incident. Those edits are evidence. Diff them. Keep them until you have recorded them. Ask whether they were intended as a hotfix, and preserve a copy before anyone resets the tree.

**Network and zone rules may forbid sending logs outward.** Reproduce inside the zone. Write the note inside the zone. Carry out only what the client’s rules allow. A stage gate for data movement is a real stop, even when the technical reproduction would be easy on your own laptop.

**Time may be short.** A morning clerk queue is waiting. The smallest useful act is still the ordered one: confirm the revision, preserve the log and the drop, reproduce if allowed, then propose the smallest change. A hurried edit on the live checkout can restore this morning’s extract and destroy the ability to explain the failure. If a temporary operational workaround is required, keep it separate from the diagnosis, and write both down.

**Stakeholders may want a cause before lunch.** Give them the facts you hold, the claims that remain open, and the next request. A precise “not yet known” is more professional than a fluent guess. [T60](T60-executive-communication.md) covers how to say that to a steering audience. The technical duty remains: a waiting meeting does not turn a claim into a fact.

**Coding assistants may be available and still be the wrong first reader.** An assistant that has not been shown the log will invent a plausible portal story. An assistant that is shown an unredacted drop may retain personal data. Use an assistant, if the client allows it, on redacted excerpts and on your own map. Keep the files as the authority.

## 10. Where this appears in an FDE engagement

This topic appears whenever the engagement touches a repository, a terminal, a file tree, or a log. That is most of the technical life of the work.

On arrival, you confirm that you can open the client’s tree and that you know which folder is which. During discovery, you use files and logs to test operational claims. When you propose a change, you name the branch and the revision. When you hand over, you leave a map and a reproduction note the client can run without you. During an incident, you preserve evidence before you change the running system.

The course rehearsal uses the same professional habits on its own simulated client. This topic does not answer rehearsal questions, and it does not supply rehearsal commands. Use it as the transferable method. When a rehearsal morning asks you to work in a terminal or to read a failure, the lecture and the day’s chapters remain the instruction for that morning. The method in this topic should still make sense on Harborview, on a later real client, and on any repository you did not write.

Weeks 5 and 6 place the same method on a real client tree. The nouns change. The order stays: here, revision, log, copy, reproduction, fact, request.

## 11. Failure modes

**Wrong working directory.** The engineer runs a job, sees a missing module or a missing file, and concludes that the repository is broken. The window was in a parent folder, a child folder, or yesterday’s tree. The repair is to list names and confirm here.

**Reading the wrong revision.** The engineer studies `main` because `main` is familiar, while the log names another pointer. The proposed fix misses the lines that ran. The repair is to identify the running revision before reading for cause.

**Trusting the commit message.** The subject says “fix portal columns,” and the engineer repeats that sentence. The diff shows a different change, or an incomplete one. The repair is to read the diff.

**Dirty tree treated as a commit.** Uncommitted edits sit on disk. The engineer describes HEAD as if it were what ran. The repair is to record status and diff the working tree against HEAD.

**Reproduction on the original input.** The re-run overwrites the drop or the extract. Evidence is gone. The repair is to copy first.

**Different failure accepted as the same failure.** The re-run fails because a package is missing. The engineer reports that last night’s `KeyError` is reproduced. The repair is to match error class, file, line, and key.

**Live edit without a branch.** The extract appears, and nobody can say which lines changed or how to undo them. The repair is Rule 6 and Rule 7.

**Log pasted in full.** Personal data or a credential leaves the allowed zone. The repair is minimum quotation and redaction.

**Assistant summary treated as a map.** The summary names modules that do not exist, or misses `desk-live`. The repair is to open the tree.

**README treated as the running behavior.** The README describes `ward_code`. The live branch reads `district_code`. The repair is to treat the README as a claim and the running revision as the behavior that actually executed.

**History rewritten to tidy the investigation.** A force push or a reset removes the hotfix commit the investigation needed. Leave shared history alone unless a named owner has authorized a rewrite. This topic does not train history rewriting.

**Stopping at the first plausible story.** The portal is new, so the portal is blamed. The repair is the chain in section 5: claim, log, revision, input copy, reproduction, fact.

A weak engineer’s morning ends with a changed file and a confident cause. A strong engineer’s morning ends with a note another person can check, even if the cause is still partly open.

## 12. Field checklist

Use this list on a client machine or on your own clone of a client repository.

- I know which shell this window is, and I know how to interrupt a stuck command.
- I have listed the current folder and confirmed I am in the intended here.
- I have a map of entry point, configuration, tests, logs, and unknowns.
- I have recorded `git status`: branch, cleanliness, untracked files.
- I have identified the revision the log or the scheduler names, and I have compared it with HEAD.
- I have read the diff for the paths the failure named.
- I have preserved the original log and the original input.
- I have opened the input header or the equivalent contract surface.
- I have reproduced the failure on a copy, or I have written why reproduction is blocked.
- I have matched error class, file, line, and key or status.
- I have separated claims, facts, and the next request.
- I have left the live checkout unedited in place.
- I have kept secrets and personal data out of tickets and assistants.
- I have a note another engineer can follow.

If any box that the constraints allow is still empty, you are not ready to name a cause or to change code.

## 13. Artifact or evidence

The artifact this topic asks you to produce is a **reproduction note**. Keep it short enough to review and complete enough to re-run.

A usable note contains:

- the claim that started the work, quoted as a claim;
- the host or folder, the working directory, and the entry point;
- the revision: branch, commit hash, and whether the tree was clean;
- the log path and the quoted failure lines, redacted;
- the input path, the copy path, and the header or contract facts you opened;
- the reproduction command or operator steps, the scratch paths, the exit status, and the matching failure lines;
- the facts you now hold;
- the claims that remain open;
- the next request;
- the constraints: zone, access, authorization, and anything you refused to do.

Optional attachments are the diff between the two revisions that matter, and the repository map from section 7.5.

The note is evidence. A screenshot of a terminal can support it. A verbal report that the failure was reproduced cannot replace it. If reproduction was blocked, the note still exists, and the block is one of the facts.

You should also be able to produce the repository map on its own, even when nothing has failed. A map is the handover form of reading a repository you did not write.

## 14. Course lookup

Open this topic during **prep**, before the first course morning, if the shell, Git, diffs, branches, or logs are not yet working tools for you. P02 is the floor. This topic is the professional layer above that floor.

Open it again on **all build days**: every rehearsal day whose work is done in a terminal, a repository, a file tree, or a log, and every real-client build day in Weeks 5 and 6. Discovery and steering mornings still use it when a claim about code, a branch, or a failure needs to be checked against files.

The [course map](course-map.md) lists the topics each day typically needs. This topic does not unlock a day, and it does not contain that day’s commands or answers. The lecture comes first. The lab comes after the lecture.

## 15. Review, transfer, and further reading

### Review questions

1. What is the difference between the working directory, the working tree, the index, and HEAD?
2. Why can `git diff` with no arguments show nothing even after you have edited a file?
3. A log names `desk-live@9f3c1a2`. Your clone is on a clean `main`. What do you refuse to conclude, and what do you do next?
4. Which parts of a traceback do you read first, and why?
5. What makes a reproduction strong enough to support a fact?
6. A supervisor says the new feed sent bad files. Which sentence is the claim, which artifact can become a fact, and what request do you make?
7. Why is a clean `git status` on your laptop insufficient evidence that production is clean?
8. What do you refuse to paste into a ticket from a production log?
9. When reproduction is blocked by zone rules, what can the note still contain?
10. What evidence would change a decision to revert a hotfix?

### Transfer prompt

Take a repository you did not write, or a public sample repository if no client tree is available. Without changing any file, produce a repository map and a short inspection note: working directory, branch, latest commit, cleanliness, entry point, and one diff between two revisions or between HEAD and a named path. Then take any log or error text you are allowed to use, and write the reproduction note you would attempt, including the copies you would make and the conditions you would match. If you cannot reproduce, write the block. Reread the note a day later and check whether another person could follow it.

Do this without the rehearsal files. The method should still hold.

### Further reading

Public sources, summarized on this page. Prefer the primary pages.

- Git documentation, `git status`: reports index versus HEAD, working tree versus index, and untracked paths. https://git-scm.com/docs/git-status
- Git documentation, `git diff`: comparisons among working tree, index, commits, and files on disk. https://git-scm.com/docs/git-diff
- Git documentation, `git log`: commit history from a starting revision, with path limits. https://git-scm.com/docs/git-log
- Git documentation, `git branch`: listing and creating branch pointers. https://git-scm.com/docs/git-branch
- Git documentation, `gitignore`: patterns for intentionally untracked paths. https://git-scm.com/docs/gitignore
- Chacon and Straub, *Pro Git*, chapters on recording changes and on branches. Snapshots, the staging area, diffs, HEAD, and branches as pointers. https://git-scm.com/book/en/v2
- IEEE Std 1003.1 / POSIX.1, Shell Command Language: the shell as a command interpreter, expansions, redirection, and exit status. https://pubs.opengroup.org/onlinepubs/9799919799.2024edition/utilities/V3_chap02.html
- Git documentation, `git switch`: switching and creating branches. https://git-scm.com/docs/git-switch

Command names and default branch names drift slowly. The ideas in the primary pages are stable: confirm here, name the revision, read the diff, preserve the log, reproduce on a copy.

## 16. Instructor slide spine

Lean slides. One idea each. Keep the slides short; this topic is the after-class reference.

1. **The decision.** Change nothing until here, revision, log, and reproduction are known. Refuse live in-place edits and untested causes.
2. **Five objects.** Shell, working directory, file tree, Git snapshot and pointers, running process. Confusing two of them starts a false investigation.
3. **Here first.** Relative paths resolve from the working directory. A missing file is often the wrong folder.
4. **Files as evidence.** Source, config, generated output, logs, secrets. Copy originals before experiment. Read the file itself.
5. **Three Git comparisons.** Working tree, index, HEAD. Status names files. Diff shows lines.
6. **Read the hunk.** Minus lines left, plus lines arrived. Name both sides of the diff before you interpret it.
7. **Branches are pointers.** HEAD names the current pointer. The live pointer may differ from `main`. Inspect live; prepare changes elsewhere.
8. **Map unfamiliar code.** Entry point, config, tests, logs, revision, unknowns. README is a claim.
9. **From log to fact.** Timestamp, revision, file, line, error. Reproduce on a copy. Match class, file, line, and key.
10. **Harborview in one chain.** Claim: bad portal files. Log: `desk-live`, `district_code`. Drop: `ward_code`. Reproduction matches. Cause is still open for the portal.
11. **Constraints.** Read-only, dirty trees, zips without history, zone rules. Write the block. A stage gate stops the copy.
12. **The note.** Claims, revision, redacted log, copy paths, reproduction, facts, open claims, next request, refusals.
13. **Weak morning, strong morning.** Weak: a changed live file and a confident story. Strong: a note another engineer can check.
14. **Lookup.** Prep, then every build day. Method transfers. Rehearsal chapters remain the day’s instruction.
