export function debugLog(step, payload = {}) {
  if (typeof window === 'undefined') return;
  console.log(
    `%c[MENU_PENGGUNA] ${step}`,
    'color: #008f86; font-weight: bold;',
    {
      path: window.location.pathname + window.location.search,
      time: new Date().toISOString(),
      ...payload,
    }
  );
}

export function debugError(step, error, payload = {}) {
  console.error(`[MENU_PENGGUNA][ERROR] ${step}`, {
    path: typeof window !== 'undefined' ? window.location.pathname : 'server',
    message: error?.message || String(error),
    stack: error?.stack,
    ...payload,
  });
}