/* eslint-disable */
/**
 * Fluid 主题注入：在文章页左栏插入「作者卡 / 公告卡 / 音乐卡」
 * 原理：Fluid 提供 theme_inject 过滤器，postLeft 是文章页左侧栏的注入点
 * 想改卡片内容 → 编辑 source/_inject/post-left.ejs
 * 想改卡片样式 → 编辑 source/css/custom.css
 */
hexo.extend.filter.register('theme_inject', function (injects) {
  injects.postLeft.file('post-left.ejs', 'source/_inject/post-left.ejs');
});
