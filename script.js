let count = 0;

function render() {
  const el = document.getElementById("countText");
  if (!el) return;
  el.textContent = `Count: ${count}`;
}

function onReady() {
  const decBtn = document.getElementById("decBtn");
  const incBtn = document.getElementById("incBtn");
  const resetBtn = document.getElementById("resetBtn");

  decBtn?.addEventListener("click", () => {
    count -= 1;
    render();
  });

  incBtn?.addEventListener("click", () => {
    count += 1;
    render();
  });

  resetBtn?.addEventListener("click", () => {
    count = 0;
    render();
  });

  render();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", onReady);
} else {
  onReady();
}

