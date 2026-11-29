# Apocalypse 的博客

Hexo 7 + Fluid 主题的个人博客，爱弥斯「樱花白昼」浅粉白风格（也带一套深色夜间模式）。
结构是：左栏（作者卡 / 公告卡 / 音乐卡 + 分类胶囊）、中栏文章、右栏文章目录、顶部 banner。

> 现在站里只有一篇占位文章 `source/_posts/开始.md`，其余内容已清空，等你填自己的东西。
> 站点标题、作者、简介、联系方式都已经是 `Apocalypse` 这套，要改就按下面第三节的表格找文件。

---

## 一、怎么跑起来

双击 **`start.cmd`**，然后浏览器打开 <http://127.0.0.1:4100>。
改文章或 CSS 会自动重新生成，刷新浏览器即可看到，`Ctrl+C` 停止。

> `_config.yml` 里的 `url` 已经写成线上地址 <https://ameath080312-create.github.io>，
> 这只影响 RSS / sitemap / og 标签里的绝对地址；站内链接都是根路径，本地预览照样能用。

命令行等价写法（注意不要用 `npx hexo`，本机装的是局部依赖）：

```
cd C:\Users\15252\Desktop\ai工作区\blog
node node_modules\hexo\bin\hexo server -p 4100
```

只生成静态文件（产出到 `public\`）：双击 `build.cmd`，或

```
node node_modules\hexo\bin\hexo clean
node node_modules\hexo\bin\hexo generate
```

---

## 二、目录地图

```
blog\
├─ _config.yml              站点级配置（名字、作者、网址、permalink、主题名）
├─ _config.fluid.yml        ★ 主题配置，日常改得最多的是这个
├─ _config.anzhiyu.yml      备选主题 Anzhiyu 的配置（当前未启用，留着玩的）
├─ package.json             依赖与脚本
├─ start.cmd / build.cmd    一键预览 / 一键生成
├─ scripts\
│   └─ inject.js            往 Fluid 的「左栏」注入自定义卡片（主题升级不会丢）
├─ source\
│   ├─ _posts\              ★ 文章都放这里
│   ├─ _inject\post-left.ejs  左栏三张卡（作者 / 公告 / 音乐）的 HTML
│   ├─ about\index.md       关于我
│   ├─ categories\index.md  分类页
│   ├─ tags\index.md        标签页
│   ├─ links\index.md       友链页
│   ├─ css\custom.css       ★ 自定义样式（卡片、导航、正文排版都在这）
│   ├─ js\custom.js         ★ 整页数据雨、桌宠随机闪现、公告卡关闭、音乐卡按钮
│   └─ img\                 banner-new.jpg（头图）/ avatar-pet.png（桌宠）/ cover-ame.jpg / favicon.svg
└─ themes\                   没有！主题在 node_modules\hexo-theme-fluid
```

主题本体在 `node_modules\hexo-theme-fluid\`，**不要直接改里面的文件**——
`npm install` 一升级就没了。要改外观就改 `source\css\custom.css`，要改结构就改 `scripts\inject.js`。

---

## 三、想改什么，改哪里

| 想改的东西 | 文件 | 位置 / 键名 |
| --- | --- | --- |
| 网站标题、副标题、作者、语言 | `_config.yml` | `title` / `subtitle` / `author` / `language` |
| 上线后的域名 | `_config.yml` | `url`（部署到 GitHub Pages 必须改） |
| 顶部导航的菜单项 | `_config.fluid.yml` | `navbar.menu`，格式 `{ key, link, icon }` |
| 导航栏标题 | `_config.fluid.yml` | `navbar.blog_title` |
| **整套配色** | `_config.fluid.yml` | `color:` 段，深色值都是 `*_dark` 结尾 |
| 默认深色 / 浅色 | `_config.fluid.yml` | `dark_mode.default: light`（改 `dark` 就默认夜间） |
| 首页大图 | `_config.fluid.yml` | `index.banner_img` + `index.banner_img_height` |
| 文章页大图 | `_config.fluid.yml` | `post.banner_img` |
| banner 图本身 | `source\img\banner-ghost.jpg` | 换成自己的 jpg/png 后，把上面两处路径一起改 |
| 头像 | `source\img\avatar-ame.png` | 同上，`about.avatar` 与左栏卡片里也要改 |
| 左栏作者卡文案 | `source\_inject\post-left.ejs` | `.author-name` / `.author-desc` / `.author-social` |
| 左栏公告 | 同上 | `.notice-text` |
| 左栏音乐卡 | 同上 | `.music-title` / `.music-artist`；放真音乐见下文 |
| 分类胶囊条 | `_config.fluid.yml` | `post.category_bar`（`post_limit` 控制显示几个） |
| 右侧文章目录 | `_config.fluid.yml` | `post.toc`（`expand_all` 全展开 / `collapseDepth` 折叠层级） |
| 正文排版、卡片样式 | `source\css\custom.css` | 顶部 `:root` 里是主色变量 |
| 页脚版权 | `_config.fluid.yml` | `footer.content` |
| 关于页内容 | `source\about\index.md` | 正文随便写；头像是 `_config.fluid.yml` 的 `about` 段 |
| 友链 | `source\links\index.md` | 复制一段 `<a class="link-item">` |
| 搜索 | `_config.fluid.yml` | `search.enable`（内置本地搜索，无需服务端） |

### 配色最常动的几个键（`_config.fluid.yml` 的 `color:` 段）

```yaml
# 浅色（默认这套）
body_bg_color:  "#fdf6fa"   # 页面底色（奶白粉）
board_color:    "#ffffff"   # 卡片底色
navbar_bg_color:"#ffffff"   # 导航栏
text_color:     "#3b2c37"   # 正文
post_link_color:"#d9548f"   # 链接（玫粉）
line_color:     "#f1dde8"   # 分隔线

# 夜间模式（右上角月亮图标切）
body_bg_color_dark:  "#100a14"
board_color_dark:    "#191121"
post_link_color_dark:"#ff8cc6"
```

`source\css\custom.css` 顶部还有自己的强调色，改这里就能整体换色调：

```css
:root {
  --accent: #ef6fa9;        /* 主粉（按钮、竖条、进度条） */
  --accent-deep: #d9548f;   /* 深一点的粉（文字、链接） */
  --accent-soft: #ffc2da;   /* 浅粉（渐变、描边） */
  --accent-mint: #8fe6f2;   /* 青（点缀，呼应角色羽饰） */
}
```

想换成一整套别的色（比如青色 / 玫红），把这三个变量和上面 yml 里那几个 `*_dark` 一起改就行。

---

## 三点五、两个「电子幽灵」特效

这两个东西都在 `source\js\custom.js` 里，纯 JS 生成 DOM + `custom.css` 里写动效，没有引入任何插件，所以关掉 JS 也只是没有特效、不影响阅读。

- **整页数据雨**：`#ghost-rain` 是固定定位的一层，里面画 120 条细竖线（手机 58 条），各自随机长度、颜色（粉/玫红/蓝/青/紫）、下落时长 6–16 秒，`z-index: 0` 垫在正文下面。想调密度就改 `count = narrow ? 58 : 120`，想调快慢就改 `6 + Math.random() * 10`。
- **桌宠**：`#pet-ghost` 在页面留白处随机出现（300 个候选点，避开导航、卡片、目录周围 16px 的区域），用 `clip-path: inset()` 切成横条做「撕开—闪烁—浮现」，消失时反向碎掉。想改节奏看 `setTimeout(cycle, ...)` 那几个延时。

## 四、写一篇新文章

最省事的做法：复制 `source\_drafts\文章模板.md` 到 `source\_posts\`，改名，然后改 front-matter。
现在的 `source\_posts\开始.md` 就是一篇可以直接改的占位文章（改完记得改文件名，网址跟文件名走）。

```yaml
---
title: 文章标题
date: 2026-11-29 21:00:00
updated: 2026-11-29 22:00:00
categories:
  - 分类名
tags:
  - 标签A
banner_img: /img/banner-ghost.jpg
excerpt: 首页列表里显示的一句摘要（可省略，省略时自动截取正文）
---

正文用 Markdown 写，`##` 开头会自动进右侧目录。
```

- **`_posts` 里至少要有一篇文章**，否则首页（`/`）和归档页（`/archives/`）不会生成、直接 404。
- 草稿放 `source\_drafts\`，不会出现在站点上；想发布就移动到 `_posts`。
- 分类是单层的（`categories:` 数组第一项即主分类），标签随意加。
- 文章里插图放 `source\img\` 下，用 `/img/xxx.png` 引用。
- 想置顶：`sticky: 100`（数字越大越靠前，需 `index.post_sticky.enable: true`，已开）。

---

## 五、让音乐卡真的会响

1. 把 mp3 放到 `source\audio\song.mp3`；
2. 打开 `source\_inject\post-left.ejs`，找到被注释的
   `<audio id="bgm" src="/audio/song.mp3" loop></audio>`，去掉注释；
3. 刷新，播放按钮就会真实播放，进度条和时间走真实进度。

没有 audio 标签时，按钮只做界面动画（不会报错），方便先看效果。

---

## 六、部署到 GitHub Pages（已按你的账号配好）

现在 `_config.yml` 里已经是：

```yaml
url: https://ameath080312-create.github.io
root: /
deploy:
  type: git
  repo: https://github.com/ameath080312-create/ameath080312-create.github.io.git
  branch: main
```

本地 git 仓库也已经 init 并提交过（共 4 个 commit），远端 `origin` 已指向上面那个仓库。

### 剩下 4 步（要你手动做，因为推送要登录你的 GitHub）

1. **建仓库**：打开 <https://github.com/new>，仓库名必须填 `ameath080312-create.github.io`
   （和用户名一模一样），选 **Public**，**不要**勾 Add a README / .gitignore / license。
2. **推送**：在 `C:\Users\15252\Desktop\ai工作区\blog` 打开终端（或在这个目录右键 → Git Bash Here）执行：

   ```
   git push -u origin main
   ```

   第一次会弹 GitHub 登录窗口（Git Credential Manager），浏览器里点授权即可。
   如果没弹窗，就手动输入用户名 + **Personal Access Token**（Settings → Developer settings →
   Personal access tokens → Fine-grained tokens，勾 `repo` 权限；**不要**用账号密码，GitHub 早就不支持了）。
3. **开 Pages**：仓库 → Settings → Pages → Build and deployment → Source 选 **GitHub Actions**。
4. **等**：仓库 → Actions，会看到 `Deploy Hexo to Pages` 在跑，绿的之后访问
   <https://ameath080312-create.github.io>。

`.github/workflows/pages.yml` 已经写好在仓库里了：以后你只要 `git push`，它就会自动
`npm ci` → `hexo generate` → 发布，不用本地跑 deploy。

### 备用：本地 `hexo deploy`（不想用 Actions 时）

```
node node_modules\hexo\bin\hexo clean
node node_modules\hexo\bin\hexo generate
node node_modules\hexo\bin\hexo deploy
```

它会把 `public` 复制到 `.deploy_git` 再强推上去（同样需要 GitHub 登录）。
注意这条路的 Pages Source 要选 **Deploy from a branch → main / (root)**，
不能和 Actions 同时用，二选一。

### 以后更新博客的节奏

```
# 写完文章后
git add -A
git commit -m "post: 新文章标题"
git push          # Actions 自动发布，约 1 分钟
```

---

## 七、这台机器上的环境备忘（踩过的坑）

- **npm 缓存**必须指到工作区里，否则沙箱外目录写入会 EPERM：
  `$env:npm_config_cache="C:\Users\15252\Desktop\ai工作区\_npmcache"`
- **npm 一律加 `--ignore-scripts`**：本机沙箱禁止 npm 以管道方式 spawn 子进程，
  `hexo-util` 的 postinstall 会报 `EPERM: spawn`。需要它生成的 `dist\highlight.js` 时，
  手动 `node node_modules\hexo-util\scripts\build_highlight_alias.js`。
- **`npm` 别用 `npm.ps1`**（执行策略禁止），用 `cmd /c "npm ..."`。
- **不要用 PowerShell 的 `Get-Content -Raw` + `Set-Content -Encoding utf8` 改含中文的文件**，
  PS 5.1 会按 GBK 读、写回就乱码（YAML 直接报 `bad indentation of a mapping entry`）。
  用编辑器 / 本工具改。
- 远程仓库地址被墙时 `Invoke-WebRequest` 可能报「基础连接已经关闭」，但 `node` 的 fetch 是通的。
- **浏览器截图工具在这台机器上不可用**（Edge headless 无法产出截图、puppeteer 起浏览器 EPERM），
  所以视觉核对得麻烦你自己开浏览器看。
- `hexo-theme-anzhiyu` 试过，和 Hexo 7 不兼容（`article-sort.pug` 报 `posts.each is not a function`），
  配置留在 `_config.anzhiyu.yml`，想折腾可以再试，但要降 Hexo 版本。

---

## 八、下一步可以自己加的东西

- 评论区：`_config.fluid.yml` 的 `post_comments`，支持 Waline / Giscus / Artalk 等。
- 访问统计：`_config.yml` 里的 `busuanzi`、或接 umami。
- 看板娘：Fluid 有 `fun_features.live2d` 段，填 live2d 模型 CDN 地址即可。
- 自定义 404：`source\404.md`，front-matter 里 `layout: 404`。
- 想彻底换主题：`_config.yml` 的 `theme:` 改成 `anzhiyu` 试试（需处理上面的兼容问题）。
