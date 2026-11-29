/* ============================================================
   自定义脚本
   - 公告卡关闭（状态记在 localStorage，关掉之后不再出现）
   - 音乐卡播放按钮的「假动作」（没有音频文件时只做 UI 反馈）
   - 想放真音乐：在 source/_inject/post-left.ejs 里取消 <audio> 注释
   ============================================================ */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    /* ---------- 公告卡关闭 ---------- */
    var notice = document.querySelector('.notice-card');
    var closeBtn = document.querySelector('.notice-close');
    if (notice && closeBtn) {
      var key = 'blog-notice-closed';
      if (window.localStorage && localStorage.getItem(key) === '1') {
        notice.style.display = 'none';
      }
      closeBtn.addEventListener('click', function () {
        notice.style.display = 'none';
        try {
          localStorage.setItem(key, '1');
        } catch (e) {}
      });
    }

    /* ---------- 音乐卡 ---------- */
    var card = document.querySelector('.music-card');
    if (!card) return;

    var audio = card.querySelector('audio');
    var playBtn = card.querySelector('.m-play');
    var bar = card.querySelector('.music-bar');
    var cur = card.querySelector('.music-time .cur');
    var dur = card.querySelector('.music-time .dur');

    function fmt(sec) {
      if (!isFinite(sec) || sec < 0) sec = 0;
      var m = Math.floor(sec / 60);
      var s = Math.floor(sec % 60);
      return (m < 10 ? '0' + m : m) + ':' + (s < 10 ? '0' + s : s);
    }

    function setPlaying(on) {
      card.classList.toggle('is-playing', on);
      if (playBtn) {
        var icon = playBtn.querySelector('i');
        if (icon) icon.className = on ? 'iconfont icon-pause' : 'iconfont icon-play';
      }
    }

    if (audio && playBtn) {
      // 有音频：真实播放
      audio.addEventListener('loadedmetadata', function () {
        if (dur) dur.textContent = fmt(audio.duration);
      });
      audio.addEventListener('timeupdate', function () {
        if (audio.duration) {
          bar.style.width = (audio.currentTime / audio.duration) * 100 + '%';
        }
        if (cur) cur.textContent = fmt(audio.currentTime);
      });
      audio.addEventListener('ended', function () {
        setPlaying(false);
        bar.style.width = '0%';
      });
      playBtn.addEventListener('click', function () {
        if (audio.paused) {
          audio.play().then(function () { setPlaying(true); }).catch(function () {});
        } else {
          audio.pause();
          setPlaying(false);
        }
      });
    } else if (playBtn) {
      // 没音频：只做界面反馈
      var playing = false;
      var timer = null;
      var progress = 0;
      playBtn.addEventListener('click', function () {
        playing = !playing;
        setPlaying(playing);
        if (playing) {
          timer = setInterval(function () {
            progress = (progress + 0.4) % 100;
            bar.style.width = progress + '%';
            if (cur) cur.textContent = fmt((progress / 100) * 198);
          }, 1000);
        } else {
          clearInterval(timer);
        }
      });
    }

    var prev = card.querySelector('.m-prev');
    var next = card.querySelector('.m-next');
    [prev, next].forEach(function (btn) {
      if (!btn) return;
      btn.addEventListener('click', function () {
        if (bar) bar.style.width = '0%';
        if (cur) cur.textContent = '00:00';
      });
    });
  });
})();

/* ===== electronic ghost: full page data rain ===== */
(function () {
  function boot() {
    if (document.getElementById('ghost-rain')) return;
    var layer = document.createElement('div');
    layer.id = 'ghost-rain';
    layer.setAttribute('aria-hidden', 'true');

    var colors = ['#ef6fa9', '#e35e9c', '#6fb8dd', '#8fd4ea', '#b39ae6', '#c9558f'];
    var narrow = window.innerWidth < 768;
    var count = narrow ? 58 : 120;

    for (var i = 0; i < count; i++) {
      var bar = document.createElement('i');
      bar.style.left = (Math.random() * 100).toFixed(2) + '%';
      bar.style.height = (22 + Math.random() * 74).toFixed(0) + 'px';
      bar.style.setProperty('--c', colors[i % colors.length]);
      bar.style.setProperty('--dur', (6 + Math.random() * 10).toFixed(2) + 's');
      bar.style.setProperty('--delay', (-Math.random() * 16).toFixed(2) + 's');
      bar.style.opacity = (0.30 + Math.random() * 0.45).toFixed(2);
      layer.appendChild(bar);
    }
    document.body.appendChild(layer);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

/* ===== pet: ghost flash on empty space ===== */
(function () {
  function boot() {
    if (document.getElementById('pet-ghost')) return;

    var pet = document.createElement('div');
    pet.id = 'pet-ghost';
    pet.setAttribute('aria-hidden', 'true');

    var img = document.createElement('img');
    img.src = '/img/avatar-pet.png';
    img.alt = '';
    pet.appendChild(img);

    var bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.textContent = '有什么需要帮助的吗？';
    pet.appendChild(bubble);

    document.body.appendChild(pet);

    var showing = false;
    var rnd = Math.random;
    var selector = '#navbar, #banner .banner-text, #board, .index-card, .sidebar, .category-bar, #toc, #footer, .left-card';

    function blockers() {
      var list = [];
      var nodes = document.querySelectorAll(selector);
      for (var i = 0; i < nodes.length; i++) {
        var r = nodes[i].getBoundingClientRect();
        if (r.width > 4 && r.height > 4) list.push(r);
      }
      return list;
    }

    function isFree(x, y, w, h) {
      var m = 16;
      if (x < 8 || y < 8 || x + w > window.innerWidth - 8 || y + h > window.innerHeight - 8) return false;
      var rs = blockers();
      for (var i = 0; i < rs.length; i++) {
        var r = rs[i];
        if (x < r.right + m && x + w > r.left - m && y < r.bottom + m && y + h > r.top - m) return false;
      }
      return true;
    }

    function place() {
      var w = 74 + Math.round(rnd() * 26);
      var h = Math.round(w * 112 / 117);
      pet.style.width = w + 'px';
      for (var i = 0; i < 300; i++) {
        var x = rnd() * (window.innerWidth - w - 16) + 8;
        var y = rnd() * (window.innerHeight - h - 16) + 8;
        if (isFree(x, y, w, h)) {
          pet.style.left = x + 'px';
          pet.style.top = y + 'px';
          return true;
        }
      }
      return false;
    }

    function appear() {
      if (!place()) return false;
      pet.classList.remove('out');
      void pet.offsetWidth;
      pet.classList.add('in');
      pet.classList.add('live');
      showing = true;
      return true;
    }

    function vanish() {
      if (!showing) return;
      pet.classList.remove('in', 'live');
      void pet.offsetWidth;
      pet.classList.add('out');
      showing = false;
    }

    function cycle() {
      var wait;
      if (showing) {
        vanish();
        wait = 2600 + rnd() * 5200;
      } else if (appear()) {
        wait = 4200 + rnd() * 3000;
      } else {
        wait = 1200 + rnd() * 1600;
      }
      setTimeout(cycle, wait);
    }

    pet.addEventListener('click', function () {
      pet.classList.add('show');
      clearTimeout(pet._b);
      pet._b = setTimeout(function () { pet.classList.remove('show'); }, 2400);
    });

    window.addEventListener('resize', function () {
      if (!showing) return;
      var x = parseFloat(pet.style.left) || 0;
      var y = parseFloat(pet.style.top) || 0;
      if (!isFree(x, y, pet.offsetWidth, pet.offsetHeight)) vanish();
    });

    setTimeout(cycle, 1400);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

/* ===== 只有一篇文章时，首页直接进文章页 ===== */
(function () {
  function boot() {
    var path = location.pathname;
    if (path !== '/' && path !== '/index.html') return;

    var cards = document.querySelectorAll('.index-card');
    if (cards.length !== 1) return;

    var link = cards[0].querySelector('a[href]');
    if (!link || !link.href) return;
    if (link.href.indexOf(location.origin) !== 0) return;

    location.replace(link.href);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
