(() => {
  if (location.origin !== 'https://www.google.com' || !['/', '/webhp', '/search'].includes(location.pathname)) return;

  const searchField = 'input[name="q"]:not([type="hidden"]), textarea[name="q"]';
  const suggestionRow = '[role="option"], li.sbct';

  function isSearchForm(form) {
    if (!(form instanceof HTMLFormElement) || form.method !== 'get') return false;
    const action = new URL(form.action);
    return action.origin === location.origin && action.pathname === '/search';
  }

  function searchUrl(form, query, button) {
    const value = query?.trim();
    if (!isSearchForm(form) || !value) return null;
    const url = new URL(form.action);
    const fields = button ? new FormData(form, button) : new FormData(form);
    url.search = new URLSearchParams(fields).toString();
    url.searchParams.set('q', value);
    return url;
  }

  function suggestionText(row) {
    return row?.getAttribute('data-query') || row?.querySelector('.wM6W7d')?.textContent ||
      row?.querySelector('[data-suggestion-text]')?.textContent || row?.getAttribute('aria-label');
  }

  window.addEventListener('keydown', (event) => {
    const field = event.target;
    if (!pageTabs.isPlainEnter(event) ||
        !(field instanceof HTMLElement) || !field.matches(searchField) || !isSearchForm(field.form)) {
      return;
    }

    const selectedId = field.getAttribute('aria-activedescendant');
    const selected = selectedId && document.getElementById(selectedId)?.closest(suggestionRow);
    const url = searchUrl(field.form, suggestionText(selected || null) || field.value);
    pageTabs.open(event, url);
  }, true);

  window.addEventListener('click', (event) => {
    if (!pageTabs.isUnmodified(event) || event.button !== 0 || !(event.target instanceof Element)) return;

    const button = event.target.closest('button, input[type="submit"]');
    if (button?.type === 'submit' && isSearchForm(button.form)) {
      pageTabs.open(event, searchUrl(button.form, button.form.querySelector(searchField)?.value, button));
      return;
    }

    const row = event.target.closest(suggestionRow);
    const list = row?.closest('[role="listbox"]');
    const form = list?.closest('form');
    if (form && !row.contains(event.target.closest('button, [role="button"]'))) {
      const field = form.querySelector(searchField);
      if (field) {
        pageTabs.open(event, searchUrl(form, suggestionText(row)));
        return;
      }
    }

    const link = event.target.closest('a[href]');
    if (location.pathname === '/search' && link?.closest('#rso, #search') &&
        !link.hasAttribute('download') && ['https:', 'http:'].includes(link.protocol) &&
        !link.getAttribute('href').startsWith('#')) {
      pageTabs.open(event, new URL(link.href));
    }
  }, true);

  window.addEventListener('submit', (event) => {
    const form = event.target;
    if (!event.isTrusted || !isSearchForm(form)) return;
    pageTabs.open(event, searchUrl(form, form.querySelector(searchField)?.value, event.submitter));
  }, true);
})();
