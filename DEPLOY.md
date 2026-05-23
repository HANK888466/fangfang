# 把「芳芳书单」部署到网上（GitHub Pages）

你的网站是纯 HTML/CSS/JS，适合 **GitHub Pages** 免费托管。

部署后地址类似：`https://你的用户名.github.io/仓库名/`

---

## 方式一：GitHub Pages（推荐，可长期更新）

### 第 1 步：准备 GitHub 账号

1. 打开 https://github.com 注册/登录
2. 记住你的 **用户名**（例如 `hankl`）

### 第 2 步：在 GitHub 上新建仓库

1. 右上角 **+** → **New repository**
2. Repository name 填：`fangfang-books`（或任意英文名，不要空格）
3. 选 **Public**
4. **不要**勾选 "Add a README"（避免和本地冲突）
5. 点 **Create repository**

### 第 3 步：在终端上传 `web-learning` 文件夹

在 Cursor 里打开终端，**逐行**执行（把下面两处改成你的）：

```bash
cd "/Users/hankl/软件/cursor/web-learning"

git init
git add .
git commit -m "上线芳芳书单主页"

git branch -M main
git remote add origin https://github.com/你的用户名/fangfang-books.git
git push -u origin main
```

**若从未配置过 Git 身份**（会报 `Author identity unknown`），先执行（改成你的名字和邮箱）：

```bash
git config --global user.name "你的名字"
git config --global user.email "你的GitHub邮箱@example.com"
```

然后再执行 `git commit`。

- 第一次 `git push` 会要求登录 GitHub（浏览器或令牌）
- 若提示 `remote origin already exists`，先执行：`git remote remove origin` 再 `git remote add origin ...`（地址里的用户名必须是真实的，不能保留「你的用户名」）
- 若提示 `src refspec main does not match any`，说明还没有成功 `commit`，先解决身份配置再 `git commit`

### 第 4 步：开启 GitHub Pages

1. 打开你的仓库页面：`https://github.com/你的用户名/fangfang-books`
2. **Settings** → 左侧 **Pages**
3. **Build and deployment** → Source 选 **Deploy from a branch**
4. Branch 选 **main**，文件夹选 **/ (root)** → **Save**
5. 等 1～3 分钟，页面顶部会出现绿色地址

### 第 5 步：访问你的网站

| 页面 | 地址 |
|------|------|
| 首页（自动进主页） | `https://你的用户名.github.io/fangfang-books/` |
| 芳芳书单主页 | `https://你的用户名.github.io/fangfang-books/step-05-layout/index.html` |
| 温度小工具 | `https://你的用户名.github.io/fangfang-books/step-03-interactive/index.html` |

把链接发到手机浏览器里试一下。

### 以后改了代码怎么更新？

```bash
cd "/Users/hankl/软件/cursor/web-learning"
git add .
git commit -m "更新书单内容"
git push
```

等一两分钟刷新网页即可。

---

## 方式二：Netlify 拖拽（不用 Git，最快试一次）

1. 打开 https://www.netlify.com 注册
2. 把整个 `web-learning` 文件夹**拖到** Netlify 的 Deploy 区域
3. 会得到一个随机网址，例如 `https://random-name.netlify.app`
4. 首页访问：`https://随机名.netlify.app/step-05-layout/index.html`

缺点：每次改完要重新拖一次；适合先试水。

---

## 常见问题

**Q：打开是 404？**  
- 确认 Pages 已开启，且等了几分钟  
- 先试带完整路径：`.../step-05-layout/index.html`

**Q：样式丢了？**  
- `index.html` 和 `style.css` 必须在正确相对路径  
- 不要只上传单个 html 文件，要上传整个 `web-learning` 目录结构

**Q：步骤 3 按钮没反应？**  
- 本地能跑，线上一般也能；按 F12 看 Console 是否报 `script.js` 404

---

## 建议用作「正式主页」的文件夹

对外分享优先用：**step-05-layout**（Flex + 手机适配）。

`index.html` 在 `web-learning` 根目录，会自动跳转到该主页。
