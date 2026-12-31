// Rive AI Agent review: check an agent-built .riv against a runtime contract.
// Uses the Rive Web (JS) runtime (@rive-app/canvas), loaded in index.html.
const canvas = document.getElementById("canvas");
const out = document.getElementById("out");
let r = null;

function log(ok, msg) {
  const line = document.createElement("li");
  line.textContent = (ok ? "PASS  " : "FAIL  ") + msg;
  line.className = ok ? "pass" : "fail";
  out.appendChild(line);
}

function runCheck(buffer, contract) {
  out.innerHTML = "";
  if (r) r.cleanup();
  r = new rive.Rive({
    buffer,
    canvas,
    artboard: contract.artboard,
    stateMachine: contract.stateMachine,
    autoplay: true,
    autoBind: false,
    onLoadError: () => log(false, "The file did not load. Check the artboard and state machine names."),
    onLoad: () => {
      r.resizeDrawingSurfaceToCanvas();
      log(r.activeArtboard === contract.artboard,
        `Artboard "${contract.artboard}" (found "${r.activeArtboard}")`);
      log(r.stateMachineNames.includes(contract.stateMachine),
        `State machine "${contract.stateMachine}" (found: ${r.stateMachineNames.join(", ") || "none"})`);

      const vm = r.viewModelByName(contract.viewModel);
      if (!vm) {
        log(false, `View model "${contract.viewModel}" not found`);
        return;
      }
      log(true, `View model "${contract.viewModel}"`);

      // Property descriptors: each has a name and a type.
      const found = new Map(vm.properties.map((p) => [p.name, p.type]));
      for (const want of contract.properties) {
        const type = found.get(want.name);
        log(type === want.type, `Property "${want.name}" is ${want.type} (found ${type ?? "missing"})`);
      }
      const extra = [...found.keys()].filter((n) => !contract.properties.some((p) => p.name === n));
      if (extra.length) log(true, `Extra properties, not in the contract (review them): ${extra.join(", ")}`);

      // Bind the Default instance so you can see the file run with real data.
      const vmi = vm.defaultInstance();
      log(Boolean(vmi), "Default instance exists");
      if (vmi) r.bindViewModelInstance(vmi);
    },
  });
}

document.getElementById("run").addEventListener("click", async () => {
  const rivFile = document.getElementById("riv").files[0];
  const contractFile = document.getElementById("contract").files[0];
  if (!rivFile || !contractFile) {
    alert("Choose a .riv file and a contract JSON file.");
    return;
  }
  const buffer = await rivFile.arrayBuffer();
  const contract = JSON.parse(await contractFile.text());
  runCheck(buffer, contract);
});
