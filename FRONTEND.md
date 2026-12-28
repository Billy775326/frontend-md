# Design decisions for AI-assisted frontend development

[简体中文](docs/FRONTEND.zh-CN.md) · [Try the examples](examples/gallery/README.md)

Begin with a decision the user must make. A reader checking the limits of a finding needs to see the claim again. A writer deciding on a revision needs to hear how it changes the paragraph. Both tasks involve text and AI. They call for different ways of reading.

## Six decisions

Use these six decisions when building or reviewing a front end. Record the ones that affect the workflow in the project's [worksheet](templates/ui.md). For a local fix, a test and a short explanation may suffice.

1. **Locate the evidence.** Read the actual DESIGN.md and adjacent product screens. Identify what the reference shows, what it leaves out and which existing components cover the gap. A screenshot of an input cannot establish how a failed save behaves.
2. **Find the cost of a mistake.** Name the actor, object, repeated task and consequence of getting it wrong. Check past defects or feedback. In a monitoring list, duplicate entry links consume room, but a link scoped to a specific model can justify its place.
3. **Choose what stays visible.** Decide what people need side by side, what they need in sequence and what can wait. Compare the [table](profiles/media/ibm.md) with the [inspector](profiles/productivity/linear.app.md). A palette alone cannot choose between them.
4. **Separate concerns.** Put visual tokens in DESIGN.md, reusable behavior in [UX.md](UX.md), product commitments in workflow notes and delivery instructions in AGENTS.md. Resolve differences in favor of explicit product requirements. Document any new behavior inferred from a visual reference.
5. **Pick controls by intent.** State the object, scope, frequency and consequence. A [status update](profiles/productivity/monday.md) may belong in a cell. A [purchase approval](profiles/productivity/sap.md) needs context. Check supported CRUD operations only after placing actions.
6. **Prove the outcome.** Test the main path and an interruption with representative data. Check focus, narrow layouts and recovery. Assert what must be absent as well as what must work. Identify server guarantees that need integration tests and ease-of-use claims that need user observation.

## Review every control

Inventory the controls in both versions, including actions revealed by another control. Keep the upstream reference intact. Record any missing visual states as project decisions in the adopting project's DESIGN.md.

| Owner | What to specify | Example from the [Gemini briefing](ux/ai/gemini/UX.md) |
| --- | --- | --- |
| DESIGN.md | Visual language and every applicable state. Include default, hover, focus, pressed, selected, disabled, expanded, loading, empty, error and success. Cover the open surface, its contents and narrow layouts. | Show the menu surface, its edge spacing and the selected checkmark. A focused option must remain distinct from the saved choice. |
| UX.md | Trigger, state change, feedback, cancellation, error recovery, focus and retained data. | Moving through options keeps the saved format. Choosing one updates the trigger. Escape preserves the format and the question. |
| Acceptance | Operate each control on desktop and mobile. Open, use, dismiss and reopen each expandable surface. Exercise keyboard and touch, then record the observed result for each version. | Select Bullets, reopen and move to Brief. Cancel and check the selection, focus and draft. Confirm that the downloaded answer uses bullets. |

Check what the browser actually displays, including native popups. When a platform surface cannot be inspected in automation, record the missing manual check. A closed trigger alone cannot establish that its menu fits.

## Review a template

Use the six decisions above throughout these ten steps. Start with a blank task description before looking at a neighboring case.

| Step | Evidence to leave for the next reviewer |
| --- | --- |
| 1. Inspect the visual source | Link the pinned layout and component sections. Identify what must stay recognizable in both versions. |
| 2. Check the reference | Look for product instructions, a working flow or source. Mark the boundary between documented behavior and a new proposal. |
| 3. Limit the task | Name the role, object, costly mistake and a situation where this layout would fail. |
| 4. Map the page | Follow entry, repeated work and return. Separate global, section and object actions. |
| 5. Choose a pattern | Compare simultaneous reading with sequential work. Choose from the [pattern index](patterns/README.md) or explain why none fits. |
| 6. Decide the controls | Record the owner, states, position, rejected alternative and conditions for changing the decision. Check permissions and focus. |
| 7. Trace interruption | Follow a cancelled edit, stale response or partial result. Specify which object and draft survive. Write the case UX.md. |
| 8. Implement both pages | Use the same visual cues, fictional records and primary action. Capture the same moment. Separate additional proposals from demonstrated behavior. |
| 9. Verify the behavior | Test the success path and recovery by keyboard and across content breakpoints. Record the untested participant question. |
| 10. Compare across cases | Remove a repeated control mentally. If the task still works, justify its cost or remove it. Try swapping two case decisions and explain what breaks. |

## Working with unfamiliar products

Use these evidence labels to trace a claim. The order guides research. Relevance to the task determines applicability. An observation about one role cannot establish another role’s permissions.

| Evidence | What it can establish |
| --- | --- |
| P0 · Direct use or feedback | A specific problem in the observed context. Record the role, conditions and outcome. |
| P1 · Official design system | Component intent and constraints inside the documented system. |
| P2 · Product documentation or demo | Supported actions in a described flow. Check version and platform. |
| P3 · Pinned source | What a given implementation checks or displays. A client check cannot prove server enforcement. |
| P4 · Visual reference | Visible hierarchy, spacing and component cues. A still image leaves recovery open. |
| P5 · Analogy | A candidate pattern from a similar task, with the differences stated. |
| P6 · Proposal | A decision to test. Write a disconfirming observation before implementing it. |

The visual catalog starts with P4 references. The enterprise examples include P3 source ranges. Treat the new control choices as proposals unless separately evidenced. A browser check demonstrates a local behavior. It supplies no participant feedback.

### Six examples of the boundary

| Reference and documented scope | Local decision to challenge |
| --- | --- |
| [Carbon left panel](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-left-panel/guidelines) distinguishes product navigation from the header. | [IBM](ux/media/ibm/UX.md) keeps comparison in the table. The [workspace](patterns/navigation/sidebar.md) adds navigation for repeated module switches. Can someone find expand after scrolling? |
| [Linear Inbox](https://linear.app/docs/inbox) supports actions on the selected notification. | [Plan review](ux/productivity/linear.app/UX.md) separates run completion from human review. Can a reviewer resume after filtering? |
| [Slack threads](https://slack.com/help/articles/115000769927-Use-threads-to-organize-discussions) organize replies around a message. | [Thread draft](ux/productivity/slack/UX.md) isolates sharing intent. Can someone name the audience after switching twice? |
| [Claude citations](https://platform.claude.com/docs/en/build-with-claude/citations) describe source references in responses. | [Anthropic](ux/ai/anthropic/UX.md) places short evidence under a sentence. Can readers identify the sample limitation? |
| [Midjourney inspiration images](https://docs.midjourney.com/hc/en-us/articles/32040250122381-Inspiration-Images) can guide a generation. | [Image review](ux/ai/midjourney/UX.md) couples comparable crops. Does an unusual aspect ratio hide a defect? |
| [ERPNext source](enterprise/erp/WORKFLOW.md) distinguishes order and receipt filters. | [Invoice picker](enterprise/erp/UX.md) separates date inputs. Can a clerk switch twice without mixing date meanings? |

### Coverage for one case

Review twelve areas in the [worksheet](templates/ui.md). Combine related decisions in the narrative. Exclude unsupported operations explicitly when a reader might expect them.

| Scope | Questions |
| --- | --- |
| 01–03 · Fit | Where does the task stop? Which visual cues must survive? How are objects grouped? |
| 04–06 · Placement | What needs to fit together? How do people navigate? Which region owns each control? |
| 07–09 · State | Which data operations are allowed? What input survives? How is a failure explained and recovered? |
| 10–12 · Verification | What changes on narrow screens? Where does focus return? Which test or observation would invalidate the choice? |

For example, [Cohere](ux/ai/cohere/UX.md) needs paired scores before showing a difference. [Oura](ux/media/oura/UX.md) needs a visible gap where a reading is missing. Both deal with missing data. A shared zero fallback would invalidate both decisions.

## Five user journeys

Open the [gallery](examples/gallery/README.md) and select **5 highlights**. Read a linked UX.md for the actor, uncertainties, choices, failure paths and a task to give a participant. Each links to its visual source.

| Task | What stays recognizable | What to observe |
| --- | --- | --- |
| [Anthropic](ux/ai/anthropic/UX.md) · Check the scope of a study | Ivory reading column and mixed editorial type | Can a reader explain the desktop limitation, retry a failed citation and return to the sentence? |
| [Claude](ux/ai/claude/UX.md) · Protect the narrator’s voice | Warm paper, serif prose and quiet coral emphasis | Can the author accept one revision, reject another and undo only the second? |
| [Linear](ux/productivity/linear.app/UX.md) · Review a queue | Compact dark rows and a persistent selected state | Does filtering replace the entire active plan without losing prior decisions? |
| [IBM](ux/media/ibm/UX.md) · Compare batches | Flat aligned columns and a single task link | Can an operator compare outstanding work and cancel a rename without losing the filter? |
| [Apple](ux/media/apple/UX.md) · Review a configuration | Product imagery, generous space and a short headline | Does changing the view or returning from review preserve capacity and finish? |

## Enterprise decisions

When the work depends on roles or record state, [choose a workflow by role](enterprise/README.md). The source project, the local design and the acceptance case answer different questions.

| Question | Bulk leave review |
| --- | --- |
| What did the reference implement? | [WORKFLOW.md](enterprise/days/WORKFLOW.md) links the selection and action checks to the exact source revision. |
| What should remain visible? | [DESIGN.md](enterprise/days/DESIGN.md) keeps the selection count beside the list of requests. |
| What could go wrong? | [UX.md](enterprise/days/UX.md) asks the reviewer to distinguish scheduled and pending leave. Removing the scheduled request makes approval available. |

Try the [comparison](https://github.com/Billy775326/frontend-md/wiki/Enterprise-days). Before removing Ivy from the selection, ask which requests would change. Verify the remaining identity before confirming and again after undo.

## Adapt a decision to a product

Use [shared UX defaults](UX.md) for recovery and access. Find the recurring problem in a [category](ux/README.md), then read one template’s journey alongside its DESIGN.md. Carry the decision into the [project worksheet](templates/ui.md) with the actual permissions, devices, data volume and failure costs. If a queue changes into a comparison task, revisit which values need to stay visible. For example, the IBM and Linear studies share two records but differ in what the operator must remember between actions.

## Evaluate the claim

Give participants a goal without naming a control. Keep the content, starting state, viewport and success criteria equal. Alternate version order across participants and reset between trials. Record whether they reached the correct result unaided, elapsed time, errors, successful recovery and confidence in what changed. Ask what they believe was saved. A fast wrong answer counts as a failure.

Record each observation separately from the original hypothesis. Watch for a recurring error that would make you reverse the decision. [Browser checks](tests/journeys.mjs) exercise defined paths and selected visual properties. They cannot establish comprehension, preference or production reliability.

## Review prompt

> Read the local instructions, DESIGN.md and UX.md. Choose the closest task in the profile catalog and read its companion `ux/<category>/<template>/UX.md`. State what is known from the product, what you infer and one alternative you rejected. Implement the smallest complete flow. Verify the outcome and recovery in a browser, then report what remains untested.
