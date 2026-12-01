# 网站维护约定

- `E:\homepage` 是 `Relinquish0.github.io` 的唯一源码维护目录。所有修改、检查、提交和推送均从这里进行。
- 网站使用 Jekyll / Chirpy；线上地址为 https://relinquish0.github.io/ 。
- 首页及论文条目：`index.md`；自定义样式：`assets/css/jekyll-theme-chirpy.scss`；论文图片：`assets/img/publications/`。
- 论文条目按年份倒序。桌面使用左图右文，手机使用上图下文；保留中英文切换、深浅色模式和原文链接。
- arXiv:2611.40851 使用用户提供的图；NJP 27 (10), 104502 使用出版社的图 1。图片来源记录在 `docs/publication-images.md`。
- 构建：`bundle exec jekyll build`；预览：`bundle exec jekyll serve`；检查：`bundle exec htmlproofer _site --disable-external`。
- 推送到 `origin/main` 触发 `.github/workflows/pages-deploy.yml` 的 GitHub Pages 部署。需要发布时从本地仓库推送。
- 不在仓库中写入密码、令牌或 SSH 私钥。
