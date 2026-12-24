# Monitoring example workflow

[Workflow gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery) · [Preview the layouts](https://github.com/Billy775326/frontend-md/wiki/UI) · [Recovery walkthrough](https://github.com/Billy775326/frontend-md/wiki/UX) · [Blank worksheet](../templates/ui.md)

One operator reviews synthetic tasks during a single page visit. A task has a stable ID, name, optional plan, latest sample counts and a run state. The example keeps all writes in memory. Reloading resets tasks and trash. There is no account, backend, scheduler or permanent delete.

## Decision to test

An operator needs to identify the unfinished batch before telling the team that work is complete. The running task stays readable and gives a reason for the edit restriction. A second link to the same record adds a stop for keyboard users. Keep one entry per task unless a shortcut leads to a different object or scope.

## Choose the surface

A person comparing completion counts benefits from [aligned fields](../profiles/media/ibm.md). A person reading several plans benefits from a [persistent inspector](../profiles/productivity/linear.app.md). Both layouts share data. The selector lets reviewers test the two hypotheses. A production screen should choose based on the real task.

## Action map

| Object and intent | Entry | Result and return |
| --- | --- | --- |
| Collection · start a draft | New task in header | Save a name. The draft has an ID and no assigned model. Focus its row or offer to reveal it if filtered out. |
| Task · review a run | Task name | Show its plan, ID, time and result. No second entry for the same run. The sample has one model per configured task. |
| Task · change its name | Rename in detail | Retain the ID. Show the saved name in the list. Cancel leaves data intact. |
| Task · remove | Move to trash in detail | Confirm with the name and recovery limit. Focus the next record, previous record or search. |
| Trash item · recover | Restore in trash detail | Keep the original ID and order. Return to tasks to see it again. |

The running task supports inspection only. Search matches the current language's title, preserves the query during inspection and clears on switching collections. Switching layouts preserves the selected record when it still matches. A filter that hides it selects the first match or clears the inspector. Closing an editor with changes raises a discard confirmation. Escape backs out of the top decision. A save in progress guards repeated submission until it resolves.

## What survives an interruption

| Starting point | Interruption | Expected result |
| --- | --- | --- |
| Task #3 is open in Review | Resize from 761 to 760 CSS pixels | The persistent inspector disappears. The task name opens a dialog. Closing it returns focus to the task. |
| An edited name is unsaved | Simulate one failed save | The editor retains the draft. A retry updates the same ID. |
| The query is `Mobile` | Save the name `Support review` | The saved record falls outside the filter. The confirmation offers to reveal it. |
| A completed record is in Trash | Restore before reloading | Its original ID and position are available in the task list. |

## Manual review

1. Start in Compare. Find the running task and read its completed count without opening a record.
2. Search for Mobile. Inspect the second result. Close and check the query, position and focus. Switch to Review. Select the two results in sequence and verify that the plan and available actions change.
3. Enable the failed-save simulation in the footer. Rename a completed task, retry, move it to trash and restore. Check the ID and the absence of duplicate records.
4. Try keyboard-only navigation, long translations, zoom and a narrow viewport. Verify that focus stays visible and errors are understandable. Record actual observations separately from [automated assertions](../tests/queue.mjs).

For a real service, add role and ownership checks, stale-write protection, failure during removal and ambiguous write recovery. The sample simulates a confirmed failure before mutation. It does not model those server scenarios.

## Refresh the Wiki screenshots

After the [browser setup](../README.md#verification), run `node tests/previews.mjs` at the repository root. This replaces the English and Chinese images in [docs/previews](previews) using local sample data. Review the images and the Wiki instructions together before publishing any change. The scenario checks focus on return, retention after a simulated failure, identity after saving and restoration from Trash.
