(() => {
  if (!['https://www.youtube.com', 'https://youtube.com'].includes(location.origin)) return;

  const searchBox = 'yt-searchbox, ytd-searchbox';
  const searchField = 'input[name="search_query"], input#search';
  const searchButton = 'button.ytSearchboxComponentSearchButton, #search-icon-legacy';
  const suggestion = '[role="option"], .sbsb_c';
  const contentPath = /^\/(?:watch$|playlist$|(?:shorts|live|clip|channel|c|user|post)\/[^/]+|@[^/]+)/;

  function searchUrl(query) {
    const value = query?.trim();
    if (!value) return null;
    const url = new URL('/results', location.origin);
    url.searchParams.set('search_query', value);
    return url;
  }

  function suggestionText(row) {
    const label = row?.querySelector('.ytSuggestionComponentText, .sbqs_c');
    return label?.textContent || row?.getAttribute('aria-label');
  }

  window.addEventListener('keydown', (event) => {
    if (!pageTabs.isPlainEnter(event)) return;
    const field = event.composedPath()[0];
    if (!(field instanceof HTMLInputElement) || !field.matches(searchField) || !field.closest(searchBox)) {
      return;
    }

    const selectedId = field.getAttribute('aria-activedescendant');
    const selected = selectedId && field.getRootNode().getElementById(selectedId)?.closest(suggestion);
    pageTabs.open(event, searchUrl(suggestionText(selected || null) || field.value));
  }, true);

  window.addEventListener('click', (event) => {
    if (!pageTabs.isUnmodified(event) || event.button !== 0) return;
    const path = event.composedPath().filter(node => node instanceof Element);
    const button = path.find(node => node.matches(searchButton));
    if (button) {
      const box = path.find(node => node.matches(searchBox)) || button.closest('ytd-masthead');
      pageTabs.open(event, searchUrl(box?.querySelector(searchField)?.value));
      return;
    }

    const rowIndex = path.findIndex(node => node.matches(suggestion));
    if (rowIndex >= 0 && !path.slice(0, rowIndex).some(node => node.matches('button, [role="button"]'))) {
      const row = path[rowIndex];
      const list = row.closest('[role="listbox"], .sbsb_a');
      const field = document.querySelector(`:is(${searchBox}) :is(${searchField})`);
      const box = path.find(node => node.matches(searchBox));
      if (box || (list?.id && list.id === field?.getAttribute('aria-controls')) || list?.matches('.sbsb_a')) {
        const url = searchUrl(suggestionText(row));
        if (url) {
          pageTabs.open(event, url);
          return;
        }
      }
    }

    const link = path.find(node => node.matches('a[href]'));
    if (link && !link.hasAttribute('download') && !link.getAttribute('href').startsWith('#')) {
      const url = new URL(link.href);
      if (url.origin === location.origin && contentPath.test(url.pathname)) pageTabs.open(event, url);
    }
  }, true);

  window.addEventListener('submit', (event) => {
    const form = event.target;
    if (event.isTrusted && form instanceof HTMLFormElement && form.closest(searchBox)) {
      pageTabs.open(event, searchUrl(form.querySelector(searchField)?.value));
    }
  }, true);
})();
