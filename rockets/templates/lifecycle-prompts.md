# Official ROCKETS Lifecycle Prompt Templates

These 7 prompts come directly from the official **ROCKETS Responsibilities Template** (`Prompts` tab), covering the full lifecycle of managing agent responsibilities. Swap `[bracketed]` placeholders when generating prompts.

---

## 1. Audit What the Agent Is Already Doing
**When to use:** Before adding any new responsibility, so you do not create overlaps or zombie checks. *(Originally from Nick Baumann's post.)*

```text
What are you keeping an eye on for me right now? Give me a short list of the responsibilities you're tracking. For each one, tell me what I asked you to handle, when you check, and when I should expect to hear from you. Flag anything we talked about but never set up. Show them in order of importance over the past month.
```

---

## 2. Add a Row to the ROCKETS Sheet
**When to use:** After an audit, to let the agent draft the first pass of a responsibility before you edit each field.

```text
Here's my ROCKETS sheet: [sheet_link]. Add number [item_number] from your list to the sheet. Fill it out to the best of your ability and put it beneath [existing_row_name].
```

---

## 3. Hand Off and Test a Responsibility
**When to use:** When moving a responsibility from `Proposed` to tested. Only mark it `Active` after this test run comes back clean.

```text
Read my ROCKETS row at [sheet_or_spec_link]. Check for overlap and ask me if anything's missing. Set up the check, run it once, and show me what happened. Give me the check link and flag anything that blocked you.
```

---

## 4. Test in a Local / Computer-Use / Codex Session
**When to use:** For responsibilities that need access to your computer, local files, browser sessions, or signed-in tools.

```text
Spin up a Codex session to test [responsibility_name] from the sheet. Read the instructions and run it now on my [machine_name].
```

---

## 5. Refine After a Result
**When to use:** After inspecting output from a run—turn every piece of feedback into a permanent rule inside `Key result`.

```text
That result was [great / off because ...]. Update the Key result for this row so next time [what_should_change]. Let's review it every Friday until we're in a rhythm.
```

---

## 6. Pause or Stop a Job
**When to use:** When you want to halt a responsibility without losing its refined instructions.

```text
Set [responsibility_name] to Paused and stop the check. Confirm nothing is still scheduled for it.
```

---

## 7. Weekly Health Check
**When to use:** Every Friday, to keep your active roster lean (target ~10–12 active responsibilities).

```text
Read every row in my ROCKETS sheet. Tell me which ones overlap, which have no verified run, which haven't reported in 7 days, and which you'd retire.
```
