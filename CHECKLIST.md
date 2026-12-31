# Review checklist for files built with the Rive AI Agent

Go through this before you hand an agent-built .riv to developers.

- [ ] Names match the contract exactly: artboard, state machine, view model and every property
- [ ] Every state is driven by view model properties; no state machine inputs are left over
- [ ] The view model is the artboard's default and has a Default instance
- [ ] Each script diff block was reviewed with Accept or Reject, and the Changes tab in the Debug Panel is empty
- [ ] Every state was tested in the Editor by changing the property values by hand
- [ ] The hierarchy is readable: groups named by part, no stray hidden shapes
- [ ] The file passes `check/index.html` with the contract (all PASS)
- [ ] The runtime and version you tested with are written down for the developer
