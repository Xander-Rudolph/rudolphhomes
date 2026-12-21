(() => {
  const walk = document.querySelector(".walk");
  const boxes = [...walk.querySelectorAll("input")];
  const status = walk.querySelector(".walk-status");
  const reset = status.querySelector(".walk-reset");
  const stops = [...walk.querySelectorAll("li")];
  const map = walk.querySelector(".walk-map");
  const key = "rudolph-homes.seattle-walk";

  // The place name stays hidden until a guest asks for it or finds the stop.
  // Google Maps loads only after the first tap.
  function reveal(stop) {
    stop.querySelector("a").hidden = false;
    stop.querySelector(".walk-show").hidden = true;
  }

  function show(stop) {
    const button = stop.querySelector(".walk-show");
    const frame = map.querySelector("iframe");
    reveal(stop);
    map.querySelector("figcaption").textContent = button.dataset.place;
    if (frame.src !== button.dataset.map) frame.src = button.dataset.map;
    stop.querySelector("p").after(map);
    map.hidden = false;
  }

  function hideAnswers() {
    map.hidden = true;
    stops.forEach((stop, i) => {
      const found = boxes[i].checked;
      stop.querySelector("a").hidden = !found;
      stop.querySelector(".walk-show").hidden = found;
    });
  }

  function storageUnavailable() {
    status.querySelector("small").textContent = "Keep this page open. This browser can't save your progress.";
  }

  function update() {
    const found = boxes.filter(box => box.checked).map(box => box.value);
    status.querySelector("progress").value = found.length;
    status.querySelector("strong").textContent = found.length === boxes.length
      ? "You found all " + boxes.length + "!"
      : found.length + " of " + boxes.length + " found";
    reset.disabled = !found.length;
    try {
      if (found.length) localStorage.setItem(key, found.join(","));
      else localStorage.removeItem(key);
    } catch {
      storageUnavailable();
    }
  }

  try {
    const saved = (localStorage.getItem(key) || "").split(",");
    boxes.forEach(box => { box.checked = saved.includes(box.value); });
  } catch {
    storageUnavailable();
  }
  hideAnswers();
  stops.forEach(stop => {
    stop.querySelector(".walk-show").addEventListener("click", () => {
      show(stop);
      stop.querySelector("a").focus({ preventScroll: true });
    });
  });
  walk.addEventListener("change", event => {
    const stop = event.target.closest("li");
    if (event.target.checked) {
      reveal(stop);
      if (stop.contains(map)) map.hidden = true;
    }
    update();
  });
  reset.addEventListener("click", () => {
    boxes.forEach(box => { box.checked = false; });
    hideAnswers();
    update();
    boxes[0].focus();
  });
  update();
  status.hidden = false;
})();
