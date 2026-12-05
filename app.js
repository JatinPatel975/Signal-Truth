(() => {
  const config = window.SIGNAL_TRUTH_CONFIG;
  const zoneList = document.querySelector("#zone-list");
  const zoneCount = document.querySelector("#zone-count");
  const selectionMessage = document.querySelector("#selection-message");
  const mapZones = [...document.querySelectorAll(".zone[data-zone]")];

  if (!config || !Array.isArray(config.zones) || !zoneList || !zoneCount || !selectionMessage) {
    throw new Error("SignalTruth is missing its zone configuration or map elements.");
  }

  const zonesById = new Map(config.zones.map((zone) => [zone.id, zone]));
  const missingMapZones = config.zones.filter((zone) => !mapZones.some((mapZone) => mapZone.dataset.zone === zone.id));
  if (missingMapZones.length > 0) {
    throw new Error(`The campus map is missing zones: ${missingMapZones.map((zone) => zone.name).join(", ")}.`);
  }

  zoneCount.textContent = `${config.zones.length} zones`;

  config.zones.forEach((zone, index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.className = "zone-option";
    button.type = "button";
    button.dataset.zone = zone.id;
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-controls", "selection-message");

    const number = document.createElement("span");
    number.className = "zone-number";
    number.setAttribute("aria-hidden", "true");
    number.textContent = String(index + 1).padStart(2, "0");

    const label = document.createElement("span");
    label.className = "zone-option-label";
    label.textContent = zone.name;

    const arrow = document.createElement("span");
    arrow.className = "zone-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";

    button.append(number, label, arrow);
    item.append(button);
    zoneList.append(item);
  });

  function selectZone(zoneId) {
    const zone = zonesById.get(zoneId);
    if (!zone) return;

    document.querySelectorAll("[data-zone]").forEach((element) => {
      const selected = element.dataset.zone === zoneId;
      element.classList.toggle("is-selected", selected);
      element.setAttribute("aria-pressed", String(selected));
    });

    selectionMessage.textContent = `${zone.name} selected.`;
  }

  zoneList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-zone]");
    if (button) selectZone(button.dataset.zone);
  });

  mapZones.forEach((zoneElement) => {
    zoneElement.addEventListener("click", () => selectZone(zoneElement.dataset.zone));
    zoneElement.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectZone(zoneElement.dataset.zone);
      }
    });
  });
})();
