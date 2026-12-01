/*
 * Main pages download in the background once the app is open and idle, so switching tabs is
 * instant instead of showing a placeholder while the page's code arrives. Skipped when the
 * phone asks to save data or the connection is very slow.
 */
const loaders = [];

/** Marks a page's import() to be fetched ahead of time. */
export function preloadable(load) {
  loaders.push(load);
  return load;
}

let started = false;
export function preloadPages() {
  if (started) return;
  started = true;
  const connection = navigator.connection;
  if (connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? "")) return;
  const run = () => loaders.forEach((load) => load().catch(() => {}));
  if ("requestIdleCallback" in window) requestIdleCallback(run, { timeout: 4000 });
  else setTimeout(run, 2000);
}
