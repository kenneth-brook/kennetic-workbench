export function signal(initial) {
  let value = initial;
  const subscribers = new Set();

  return {
    get value() { return value; },
    set value(newVal) {
      value = newVal;
      subscribers.forEach(fn => fn(newVal));
    },
    subscribe(fn) {
      subscribers.add(fn);
      fn(value); // initial call
      return () => subscribers.delete(fn);
    }
  };
}
