# UI work in the adopting project

Merge these rules with existing project instructions. Preserve project conventions.

- Before changing UI, read the relevant DESIGN.md, UX.md, workflow notes and adjacent implementation. Identify one frequent task and the information it needs.
- State the user’s decision, evidence, uncertainty and cost of an error. Preserve the visual cues they rely on. Trace one interruption through to recovery and identify the usability question that still needs a participant.
- Specify every applicable control state in DESIGN.md, including open surfaces and their contents. Document interaction, transitions, recovery and feedback in UX.md.
- Decide where each action belongs by intent, scope, frequency and consequence. Use existing components. Explain any new interaction beyond the visual reference. Avoid mapping database operations directly to visible controls.
- For a recurring placement problem, identify the owning region, state changes, focus return and behavior on both sides of the breakpoint. Record a counterexample and what evidence would justify moving it again. Choose a pattern only if its scope matches.
- Record material choices and a rejected alternative in docs/ui.md. For small fixes, update the affected rule or test in place.
- Verify the primary path and one recovery in the rendered product. Operate each control on desktop and mobile, including keyboard and touch. Open, use, close and reopen expandable controls. Verify focus, retained values and supported languages. Test any specified absence of redundant controls.
- Report observations and untested risks separately. Use synthetic examples in public artifacts.
