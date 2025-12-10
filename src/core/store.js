export function createStore(initialState) {
  const subscribers = new Set();
  const state = { ...initialState };

  function notify() {
    subscribers.forEach(fn => fn(state));
  }

  return {
    state,
    subscribe(fn) {
      subscribers.add(fn);
      fn(state);
      return () => subscribers.delete(fn);
    },
    update(fn) {
      fn(state);
      notify();
    }
  };
}
