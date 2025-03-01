import { routes } from "./pages";

function waitUntil(condition: () => boolean, callback: () => void, interval = 1000) {
  let timer: NodeJS.Timeout | undefined = undefined;

  const waiter = () => {
    if (condition() && timer) {
      clearInterval(timer);
      callback();
    }
  };
  timer = setInterval(waiter, interval);
}

function render() {
  const path = window.location.pathname;
  const route = routes.find((r) => r.match.test(path));
  if (route) {
    route.initialize();
    route.activate();
  }
}

// HACK: ロードを遅延してレンダリングを待つ
(() => {
  const isLoaded = () => {
    return routes.some((r) => r.canActivate());
  };
  let currentPath = window.location.pathname;

  // HACK: SPA の URL 変更を検知するために、title タグの変更を監視する
  const title = document.getElementsByTagName("title")[0];
  const observer = new MutationObserver(() => {
    if (currentPath === window.location.pathname) return;

    // 遷移前のページ専用の処理を終了させる
    const route = routes.find((r) => r.match.test(currentPath));
    if (route) {
      route.deactivate();
    }

    currentPath = window.location.pathname;

    waitUntil(isLoaded, () => {
      render();
    });
  });

  observer.observe(title, { childList: true });

  waitUntil(isLoaded, () => {
    render();
  });
})();
