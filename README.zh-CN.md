# Open Links in New Tabs

[English](README.md)

单击普通网页链接或通过受支持的搜索框提交搜索时，这款 Chrome 扩展会打开并切换到新标签页，同时保留原来的网页。

## 在 Chrome 中安装

1. 下载或克隆本仓库。如果下载的是 ZIP 文件，请先解压。
2. 在 Chrome 地址栏输入 `chrome://extensions`，打开**开发者模式**。
3. 点击**加载未打包的扩展程序**，选择包含 `manifest.json` 的文件夹。
4. 刷新安装前已经打开的网页。[Chrome 官方安装说明](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world?hl=zh-cn)

## 使用方法

- 左键单击普通网页链接，也可以用键盘选中链接后按 `Enter`。
- 在支持的网页搜索框里按 `Enter`，或点击搜索按钮。扩展对 Google 搜索和 YouTube 做了专门适配，其他网站通过标准 `GET` 表单提交的搜索也可以使用。

扩展在 HTTP 和 HTTPS 网页内运行。地址栏、内置的新标签页和书签栏由 Chrome 管理。邮件正文里的普通网址可以在新标签页打开，从收件箱点开一封邮件可能需要针对该邮箱单独适配。

## 网站访问权限

在 `chrome://extensions` 中找到 **Open Links in New Tabs**，点击**详情**。如果希望在各网站使用，选择**在所有网站上**。如果只想在部分网站启用，选择**在特定网站上**并添加网址。更改后刷新相关网页。

Chrome 将这项权限称为「读取和更改网站数据」。扩展借此在你允许的网站上识别链接点击和搜索提交。[Chrome 官方网站权限说明](https://support.google.com/chrome/answer/2664769?hl=zh-Hans)

## 更新或移动扩展

- **更新扩展文件。** 在 `chrome://extensions` 中点击扩展卡片上的**重新加载**按钮，再刷新相关网页。[Chrome 官方重新加载说明](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world?hl=zh-cn#reload-the-extension)
- **移动扩展文件夹。** 在 `chrome://extensions` 中关闭旧条目，再点击**加载未打包的扩展程序**，选择移动后的文件夹。

## 版本记录

- **2.0.0** 将支持范围扩大到各网站的普通链接和标准搜索表单。
- **1.1.0** 加入 YouTube 搜索，以及视频、Shorts、播放列表和频道链接的支持。
- **1.0.0** 支持在新标签页进行 Google 搜索和打开搜索结果链接。

## 作者碎碎念

今天尝试了很多方法，都没有完全解决。比如这位大佬的方法：https://www.cnblogs.com/saber-and-archer/p/18209303 ，我尝试并重启了，并没有很好地解决我的问题。所以结合AI开发了这个小拓展，现在可以像Edge浏览器一样舒畅地浏览各个网页了，调整习惯还是很难的 ┭┮﹏┭┮
