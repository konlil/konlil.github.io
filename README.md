
推荐用 VS Code 写 Markdown，再用 Hugo 预览实际网页。它适合技术文章里的代码、图片和 Git 管理。如果更喜欢接近 Word 的编辑体验，也可以用 Typora 打开同一个 .md 文件。

是的，你这个项目已经配置自动部署：把文章和图片推送到远端 master 分支，GitHub Actions 构建、部署成功后，网站就会更新。

日常写作可以按这四步：

1. 创建文章，在项目根目录运行：

   `hugo new content posts/my-new-article.md`

   然后编辑 content/posts/my-new-article.md，填写文件顶部的标题、日期、摘要、标签等信息。写作期间保留 draft = true。
2. 边写边预览：

   `npm run dev`

   浏览器打开 `http://localhost:1313/`，保存文章后即可查看效果。相比编辑器的 Markdown 预览，这里能看到网站实际的主题、代码高亮和排版。
3. 准备发布：把 draft 改成 false，确认日期不是未来时间，再执行：

   `npm run build`

   注意：当前本地预览会显示草稿和未来日期文章，正式构建会过滤它们。
4. 提交并推送：提交文章及相关图片，推送到 master，然后在 GitHub 的 Actions 页面确认部署成功。public/ 由工作流生成，不需要提交。

图片建议放在 static/images/my-new-article/，正文这样引用：

`![架构示意图](/images/my-new-article/architecture.png)`

本地预览和构建需要已安装 Hugo Extended 与 Node.js；只在线编辑 Markdown 并推送，则由 GitHub Actions 负责构建。
