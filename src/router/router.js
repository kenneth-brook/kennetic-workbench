export function createRouter(routes) {
  const routeEntries = Object.entries(routes);
  let guard = null;

  function parse(path) {
    for (const [pattern, handler] of routeEntries) {
      const keys = [];
      const regex = new RegExp("^" + pattern
        .replace(/:[^/]+/g, (m) => {
          keys.push(m.slice(1));
          return "([^/]+)";
        }) + "$");

      const match = path.match(regex);
      if (!match) continue;

      const params = {};
      keys.forEach((k, i) => params[k] = match[i + 1]);

      return { handler, params };
    }
    return null;
  }

  function go(path) {
    if (guard) {
      const redir = guard(path);
      if (redir) return go(redir);
    }

    history.pushState({}, "", path);
    resolve(path);
  }

  function resolve(path) {
    const r = parse(path);
    if (r) r.handler(r.params);
  }

  function start() {
    resolve(location.pathname);

    window.addEventListener("popstate", () => {
      resolve(location.pathname);
    });

    document.addEventListener("click", (e) => {
      if (e.target.matches("[data-nav]")) {
        e.preventDefault();
        const href = e.target.getAttribute("href");
        go(href);
      }
    });
  }

  function beforeEach(fn) {
    guard = fn;
  }

  return { start, go, beforeEach };
}
