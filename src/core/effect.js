export function effect(fn) {
  fn();
  return fn;
}
