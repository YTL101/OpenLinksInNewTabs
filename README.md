# Open Links in New Tabs

[简体中文](README.zh-CN.md)

A Chrome extension that opens regular links and supported web searches in a new tab. It switches to the new tab and keeps the original page open.

## Install in Chrome

1. Download or clone this repository. If you download a ZIP file, extract it first.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder that contains `manifest.json`.
4. Refresh any web pages that were open before installation. [Chrome's guide to loading an unpacked extension](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world)

## Use the extension

- Left-click a regular link, or focus it and press `Enter`.
- Press `Enter` in a supported search box or click its search button. Google Search and YouTube have dedicated support. On other sites, the extension handles standard `GET` search forms.

The extension runs inside HTTP and HTTPS web pages. The address bar, built-in New Tab page, and bookmarks bar are part of Chrome's interface. A regular link in an email can open in a new tab. Selecting a message from the inbox may require support specific to that email app.

## Website access

In `chrome://extensions`, open **Details** for **Open Links in New Tabs**. Choose **On all sites** to use it across websites, or **On specific sites** and add the websites where you want it to run. Refresh the affected pages after changing access.

Chrome describes this permission as the ability to read and change site data. The extension uses it to detect link clicks and search submissions on the sites you allow. [Chrome's guide to extension site access](https://support.google.com/chrome/answer/2664769?hl=en)

## Update or move the extension

- **Update the files.** Click **Reload** on the extension card in `chrome://extensions`, then refresh any affected pages. [Chrome's guide to reloading an extension](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#reload-the-extension)
- **Move the folder.** Turn off the old entry in `chrome://extensions`, then use **Load unpacked** to select the folder at its new location.

## Version history

- **2.0.0** added support for regular links and standard search forms across websites.
- **1.1.0** added YouTube searches and links to videos, Shorts, playlists, and channels.
- **1.0.0** added new-tab search and result links on Google Search.

## A note from the author

I tried a bunch of fixes today. I followed the steps in a CNBlogs post and tried restarting, and the problem still came up. [The CNBlogs post I tried](https://www.cnblogs.com/saber-and-archer/p/18209303)

So I built this little extension with some help from AI. Now browsing in Chrome feels as smooth as it does in Edge. Old habits are hard to change. ┭┮﹏┭┮
