# Jinjun Zeng 的个人主页

- 线上地址：https://relinquish0.github.io/
- GitHub 仓库：https://github.com/Relinquish0/Relinquish0.github.io
- 唯一源码维护目录：`E:\homepage`
- 技术栈：Jekyll、Chirpy 7.5 构建依赖、自定义页面布局、GitHub Pages。

2026-12-01 从 `zengjj@10.26.13.21:/curie-home/zengjj/Relinquish0.github.io` 迁移，包含完整 Git 历史。今后在本目录修改、检查、提交和发布。服务器副本在本地提交成功推送后移除。

## 常用文件

| 内容 | 文件 |
| --- | --- |
| 首页、教育背景、论文 | `index.md` |
| 样式及手机布局 | `assets/css/jekyll-theme-chirpy.scss` |
| 论文图片 | `assets/img/publications/` |
| 图片来源 | `docs/publication-images.md` |
| 网站配置 | `_config.yml` |
| 中英文切换 | `assets/js/lang-switch.js` |
| 全站页面骨架 | `_layouts/default.html` |
| 顶部导航、页脚 | `_includes/topbar.html`、`_includes/footer.html` |
| 深浅色、手机导航 | `assets/js/site.js`、`assets/js/theme-init.js` |
| 网站图标 | `favicon.ico`、`assets/img/favicons/` |
| 自动构建及发布 | `.github/workflows/pages-deploy.yml` |

论文按时间倒序排列，电脑端左图右文，手机端上图下文。描述保留 `data-i18n-en` 和 `data-i18n-zh` 两个版本。

## 本地预览

Chirpy 7.5 需要 Ruby 3.x；推荐与线上一致的 Ruby 3.4。Windows 构建还需要 RubyInstaller DevKit。系统中的 Ruby 4 不兼容当前主题。

```powershell
Set-Location E:\homepage
bundle install
bundle exec jekyll serve --host 127.0.0.1 --force_polling
```

访问 http://127.0.0.1:4000/ 。依赖与缓存均不提交到 Git。

如无法连接 `rubygems.org`，可对当前目录设置官方索引域名：

```powershell
bundle config set --local mirror.https://rubygems.org https://index.rubygems.org
```

## 检查与发布

```powershell
$env:JEKYLL_ENV = 'production'
bundle exec jekyll build
bundle exec htmlproofer _site --disable-external
git diff --check
git add index.md assets/css/jekyll-theme-chirpy.scss assets/img/publications
git commit -m "Update publications"
git push origin main
```

推送到 `main` 后，GitHub Actions 自动构建、检查并发布到 GitHub Pages。发布成功后检查线上首页。

GitHub 登录保存在本机凭据管理器中，不随源码保存；若登录失效，运行 `git credential-manager github login --username Relinquish0 --browser` 重新授权。

本机已完成 Relinquish0 账号授权，使用 Windows 凭据管理器保存 GitHub 凭据。`git push origin main` 从本机通过 HTTPS 直连 GitHub，不再依赖服务器中转。服务器上的旧网站目录已在推送和部署成功后删除。

## 视觉维护

全站采用用户指定的七色：深蓝 `#14365F`、绿 `#76A287`、奶油白 `#F8F2EC`、浅蓝 `#BFD9E5`、红 `#D64F38`、浅紫 `#E1D9E8`、紫 `#BDAACC`。颜色变量集中在样式文件开头，深色模式有对应的表面色和文字色。

页面布局和交互由本仓库维护，不再依赖主题侧栏。字体 DM Sans 和 DM Serif Display 位于 `assets/fonts/`，附有 OFL 许可证，不依赖外部字体 CDN。网站图标源图由用户提供，`favicon-source.jpg` 保存原图，其他文件为浏览器和移动设备所需尺寸。

## 版权

主题代码沿用 MIT 许可证（见 `LICENSE`）；论文插图的来源见 `docs/publication-images.md`。
