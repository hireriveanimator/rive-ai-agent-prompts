# Rive AI Agent prompts and review check

Prompt templates for the Rive AI Agent (the AI assistant built into the Rive Editor), a review checklist, and a small browser page that checks an agent-built `.riv` file against a runtime contract with the Rive Web (JS) runtime. Use it to get files from the agent that developers can drop into their app without renaming anything.

This repo goes with my article: [Rive AI Agent: Prompts, Credits and a Review Checklist for Agent-Built Files](https://hireriveanimator.com/rive-ai-agent/)

## Files

- `prompts/build-prompt-template.md`: a Build mode prompt template, plus a filled-in like button example
- `prompts/ask-prompts.md`: Ask mode prompts to inspect a file without changing it
- `CHECKLIST.md`: what to review before handoff
- `contract/like-button.contract.json`: example runtime contract (artboard, state machine, view model, properties)
- `check/index.html` and `check/check.js`: the browser check (uses `@rive-app/canvas` 2.61.0 from unpkg)
- `TEMPLATE.md`: a blank contract and prompt to copy for your own component

## Quick start

1. Write a contract for your component (copy `contract/like-button.contract.json`).
2. In the Rive Editor, open the **Agent** tab (Cmd + 5 / Ctrl + 5), choose **Build** and paste your filled-in prompt.
3. Review script diffs with Accept / Reject and run the Ask prompts.
4. Export the `.riv`, then serve the check page: `npx serve check` and open the URL it prints.
5. Pick the `.riv` and the contract, click **Check**, and fix anything that says FAIL.

## Gotchas

- The check reads `viewModel.properties` (each has a `name` and `type`). If a type string doesn't match on your runtime version, log `vm.properties` and copy the exact type into the contract.
- Values only show on the canvas after the state machine advances, so keep `autoplay` on.
- Use `stateMachine`, not the deprecated `stateMachines` parameter.
- The agent can make mistakes. Always review what it creates, especially scripts.

## Need a Rive animator?

I'm Maxim Tincu, a Rive animator and motion designer with 10+ years in motion design and 100+ projects. I make interactive mascots, animated logos and icons, and UI animations with a clean developer handoff. If you need a Rive expert for something bigger than a first draft, see [hireriveanimator.com](https://hireriveanimator.com/).

## License

MIT
