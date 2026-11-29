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
