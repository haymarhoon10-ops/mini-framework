export function createStore(initialState) {
  let state = initialState;
  const subscribers = [];

  return {
    getState() {
      return state;
    },

    setState(newState) {
      state = { ...state, ...newState };
      subscribers.forEach(fn => fn());
    },

    subscribe(fn) {
      subscribers.push(fn);
    }
  };
}

export function createRouter(routes) {
  function handleRoute() {
    const currentPath = window.location.pathname;
    const routeHandler = routes[currentPath] || routes["/"];
    routeHandler();
  }

  return {
    goTo(path) {
      window.history.pushState({}, "", path);
      handleRoute();
    },

    start() {
      window.addEventListener("popstate", handleRoute);
      handleRoute();
    }
  };
}