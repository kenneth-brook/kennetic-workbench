export function bindText(el, signal) {
  const node = typeof el === "string" ? document.querySelector(el) : el;
  signal.subscribe((v) => node.textContent = v);
}

export function bindInput(el, signal) {
  const node = typeof el === "string" ? document.querySelector(el) : el;

  node.addEventListener("input", e => {
    signal.value = e.target.value;
  });

  signal.subscribe((v) => {
    if (node.value !== v) node.value = v;
  });
}
