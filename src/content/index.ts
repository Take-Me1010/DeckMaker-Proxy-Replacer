import { routes } from "./pages";

// HACK: ロードを遅延してレンダリングを待つ
(() => {
  let timer: NodeJS.Timeout | undefined = undefined;
  const isLoaded = () => {
    return routes.some((r) => r.canActivate());
  };

  const waiter = () => {
    if (isLoaded() && timer) {
      clearInterval(timer);
      const path = window.location.pathname;
      const route = routes.find((r) => r.match.test(path));
      if (route) {
        route.initialize();
        route.activate();
      }
    }
  };
  timer = setInterval(waiter, 1000);
})();
