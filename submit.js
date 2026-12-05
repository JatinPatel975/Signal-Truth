(() => {
  const config = window.SIGNAL_TRUTH_CONFIG;
  const form = document.querySelector("#reading-form");
  const zoneSelect = document.querySelector("#zone");
  const status = document.querySelector("#form-status");

  if (!form || !zoneSelect || !status) {
    throw new Error("SignalTruth is missing required reading form elements.");
  }
  if (!config || !Array.isArray(config.zones)) {
    throw new Error("SignalTruth is missing its zone configuration.");
  }

  config.zones.forEach((zone) => {
    const option = document.createElement("option");
    option.value = zone.id;
    option.textContent = zone.name;
    zoneSelect.append(option);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "Your entries are valid, but this reading has not been sent or saved.";
  });
})();
