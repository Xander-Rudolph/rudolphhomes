(() => {
  const walk = document.querySelector(".walk");
  const boxes = [...walk.querySelectorAll("input")];
  const status = walk.querySelector(".walk-status");
  const reset = status.querySelector("button");
  const key = "rudolph-homes.seattle-walk";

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
  walk.addEventListener("change", update);
  reset.addEventListener("click", () => {
    boxes.forEach(box => { box.checked = false; });
    update();
    boxes[0].focus();
  });
  update();
  status.hidden = false;
})();
