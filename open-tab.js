const pageTabs = {
  isUnmodified(event) {
    return event.isTrusted && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
  },

  isPlainEnter(event) {
    return this.isUnmodified(event) && event.key === 'Enter' && !event.isComposing && event.keyCode !== 229;
  },

  open(event, url) {
    if (!url || !chrome.runtime?.id) return;

    // Let an old page continue normally if Chrome has just reloaded the extension.
    try {
      if (!event.repeat) {
        chrome.runtime.sendMessage({ type: 'openSearchTab', url: url.href }).catch(console.error);
      }
    } catch (error) {
      console.error(error);
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
  },
};
