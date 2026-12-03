(() => {
  const control = 'button, input, select, textarea, [contenteditable]:not([contenteditable="false"]), ' +
    '[role="button"], [role="tab"], [role="checkbox"], [role="switch"], ' +
    '[aria-haspopup]:not([aria-haspopup="false"]), [aria-disabled="true"]';
  const queryNames = 'input[name="q" i], input[name="query" i], input[name="s" i], input[name="search" i], ' +
    'input[name="search_query" i], input[name="searchTerm" i], input[name="keyword" i], input[name="keywords" i]';
  const textQuery = 'input[name]:is([type="search"], [type="text"], :not([type]))';

  function webUrl(href, base) {
    try {
      const url = new URL(href, base);
      return url.protocol === 'http:' || url.protocol === 'https:' ? url : null;
    } catch {
      return null;
    }
  }

  function targetsCurrentPage(target) {
    return ['', '_self', '_top', '_parent'].includes(target.toLowerCase());
  }

  window.addEventListener('click', (event) => {
    if (!pageTabs.isUnmodified(event) || event.button !== 0) return;

    const path = event.composedPath().filter(node => node instanceof Element);
    const linkIndex = path.findIndex(node => node instanceof HTMLAnchorElement && node.hasAttribute('href'));
    if (linkIndex < 0 || path.slice(0, linkIndex + 1).some(node => node.matches(control))) return;

    const link = path[linkIndex];
    const href = link.getAttribute('href').trim();
    const target = link.getAttribute('target') ?? document.querySelector('base[target]')?.target ?? '';
    if (!href || href.startsWith('#') || link.hasAttribute('download') || !targetsCurrentPage(target)) return;
    if ([link.dataset.method, link.dataset.turboMethod].some(method => method && method.toLowerCase() !== 'get')) {
      return;
    }

    const url = webUrl(link.href);
    // Let ChatGPT handle conversation switches in the current tab.
    if (location.origin === 'https://chatgpt.com' && url?.origin === location.origin &&
        /^\/(?:g\/[^/]+\/)?c\/[^/]+\/?$/.test(url.pathname)) return;

    if (url?.hash && url.origin === location.origin &&
        url.pathname === location.pathname && url.search === location.search) return;
    pageTabs.open(event, url);
  }, true);

  window.addEventListener('submit', (event) => {
    const form = event.target;
    if (!event.isTrusted || !navigator.userActivation.isActive || !(form instanceof HTMLFormElement)) return;

    const button = event.submitter;
    const method = button?.getAttribute('formmethod') ?? form.getAttribute('method') ?? '';
    const target = button?.getAttribute('formtarget') ?? form.getAttribute('target') ??
      document.querySelector('base[target]')?.target ?? '';
    if (!['', 'get'].includes(method.toLowerCase()) || !targetsCurrentPage(target)) return;

    const action = button?.getAttribute('formaction') ?? form.getAttribute('action');
    const url = webUrl(action || location.href, document.baseURI);
    if (!url || form.querySelector('input[type="password"], input[type="file"]')) return;

    const searchForm = form.closest('[role="search"], search');
    const searchPath = /(?:^|\/)(?:search|results)(?:\/|$)/i.test(url.pathname);
    const field = form.querySelector('input[type="search"][name]') ||
      (searchForm || searchPath ? form.querySelector(`${textQuery}:is(${queryNames})`) : null);
    if (!field?.value.trim() || field.matches(':disabled')) return;

    const values = button ? new FormData(form, button) : new FormData(form);
    if ([...values.values()].some(value => typeof value !== 'string')) return;
    url.search = new URLSearchParams(values).toString();
    pageTabs.open(event, url);
  }, true);
})();
