# Template: contract + prompt for one component

## 1. Contract (save as `contract/<component>.contract.json`)

```json
{
  "artboard": "<ArtboardName>",
  "stateMachine": "<StateMachineName>",
  "viewModel": "<ViewModelName>",
  "properties": [
    { "name": "<propertyName>", "type": "<boolean | number | string | trigger | color | enum>" }
  ]
}
```

## 2. Build prompt

Use the names from the contract in `prompts/build-prompt-template.md`.

## 3. Review

- [ ] Script diffs reviewed (Accept / Reject), Changes tab empty
- [ ] Ask mode: properties and types listed, no state machine inputs left
- [ ] `check/index.html`: all PASS
