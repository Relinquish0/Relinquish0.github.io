# Jinjun Zeng 的个人主页

- 线上地址：https://relinquish0.github.io/
- GitHub 仓库：https://github.com/Relinquish0/Relinquish0.github.io
- 唯一源码维护目录：`E:\homepage`
- 技术栈：Jekyll、Chirpy 7.5、GitHub Pages。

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

迁移时本机 GitHub 登录失效，因此已在本地 `.git/config` 配置 SSH 认证中转，`git push origin main` 可直接使用。中转通过 `.git/github-ssh-relay.sh` 借用 `10.26.13.21` 已获 GitHub 授权的 SSH 密钥，只传输本地 Git 数据，不依赖服务器上的网站目录。

完成本机 GitHub 授权后，执行以下命令改为本机直接推送：

```powershell
git config --unset remote.origin.pushurl
git config --unset core.sshCommand
git config --unset ssh.variant
```

## 版权

主题代码沿用 MIT 许可证（见 `LICENSE`）；论文插图的来源见 `docs/publication-images.md`。
