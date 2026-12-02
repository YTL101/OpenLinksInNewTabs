chrome.runtime.onMessage.addListener((message, sender) => {
  if (message?.type !== 'openSearchTab' || typeof message.url !== 'string' ||
      !/^https?:\/\//.test(sender.origin) || sender.frameId !== 0 || !sender.tab) {
    return;
  }

  let url;
  try {
    url = new URL(message.url);
  } catch {
    return;
  }
  if (!['https:', 'http:'].includes(url.protocol)) return;

  chrome.tabs.create({
    url: url.href,
    active: true,
    windowId: sender.tab.windowId,
    openerTabId: sender.tab.id,
  }).catch(console.error);
});
