/* 康养陪伴漫剧 · 原型骨架轻交互
   仅用于演示页面骨架，不接后端、不存数据、不发请求。 */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- 字号档位（适老化：默认 / 大 / 更大） ---------- */
  var FS_KEY = 'km-proto-fs';
  var fsButtons = document.querySelectorAll('[data-fs-set]');

  function applyFs(value) {
    var v = value || 'md';
    if (v === 'md') {
      root.removeAttribute('data-fs');
    } else {
      root.setAttribute('data-fs', v);
    }
    Array.prototype.forEach.call(fsButtons, function (btn) {
      var on = btn.getAttribute('data-fs-set') === v;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    try { localStorage.setItem(FS_KEY, v); } catch (e) { /* 忽略隐私模式写入失败 */ }
  }

  if (fsButtons.length) {
    Array.prototype.forEach.call(fsButtons, function (btn) {
      btn.addEventListener('click', function () {
        applyFs(btn.getAttribute('data-fs-set'));
      });
    });
    var saved = null;
    try { saved = localStorage.getItem(FS_KEY); } catch (e) { saved = null; }
    applyFs(saved || 'md');
  }

  /* ---------- 导航高亮 ---------- */
  var page = document.body.getAttribute('data-page');
  if (page) {
    Array.prototype.forEach.call(document.querySelectorAll('.nav a[data-page]'), function (a) {
      if (a.getAttribute('data-page') === page) {
        a.setAttribute('aria-current', 'page');
      }
    });
  }

  /* ---------- 播放页 ---------- */
  var playBtn = document.getElementById('btn-play');
  var subBtn = document.getElementById('btn-sub');
  var speechBtn = document.getElementById('btn-speech');
  var speedBtn = document.getElementById('btn-speed');
  var subtitle = document.getElementById('subtitle');
  var playState = document.getElementById('play-state');

  function setPressed(btn, on) {
    if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  }

  if (playBtn) {
    playBtn.addEventListener('click', function () {
      var playing = playBtn.getAttribute('aria-pressed') === 'true';
      setPressed(playBtn, !playing);
      playBtn.textContent = playing ? '播放' : '暂停';
      if (playState) {
        playState.textContent = playing
          ? '已暂停（骨架演示，无真实视频源）'
          : '播放中（骨架演示，无真实视频源）';
      }
    });
  }

  if (subBtn && subtitle) {
    subBtn.addEventListener('click', function () {
      var off = subBtn.getAttribute('aria-pressed') === 'true';
      setPressed(subBtn, !off);
      subBtn.textContent = off ? '字幕：开' : '字幕：关';
      subtitle.classList.toggle('hidden', !off);
    });
  }

  if (speechBtn && playState) {
    speechBtn.addEventListener('click', function () {
      var on = speechBtn.getAttribute('aria-pressed') === 'true';
      setPressed(speechBtn, !on);
      playState.textContent = on
        ? '语音播报已关闭（骨架演示）'
        : '语音播报已开启（骨架演示，未接入语音合成）';
    });
  }

  if (speedBtn && playState) {
    speedBtn.addEventListener('click', function () {
      var slow = speedBtn.getAttribute('data-slow') === 'true';
      speedBtn.setAttribute('data-slow', slow ? 'false' : 'true');
      speedBtn.textContent = slow ? '语速：慢' : '语速：更慢';
      playState.textContent = slow
        ? '语速已设为「慢」（骨架演示）'
        : '语速已设为「更慢」（骨架演示）';
    });
  }

  /* ---------- 留言页 ---------- */
  var form = document.getElementById('msg-form');
  var text = document.getElementById('msg-text');
  var list = document.getElementById('msg-list');
  var formState = document.getElementById('form-state');

  if (form && text && list) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var value = text.value.trim();
      if (!value) {
        if (formState) formState.textContent = '请先写一句话再发送。';
        text.focus();
        return;
      }
      var li = document.createElement('li');
      li.className = 'msg demo';
      var who = document.createElement('div');
      who.className = 'who';
      var name = document.createElement('b');
      name.textContent = '当前浏览器';
      var when = document.createElement('span');
      when.textContent = '刚刚 · 演示';
      who.appendChild(name);
      who.appendChild(when);
      var p = document.createElement('p');
      p.className = 'text';
      p.textContent = value;
      li.appendChild(who);
      li.appendChild(p);
      list.insertBefore(li, list.firstChild);
      text.value = '';
      if (formState) formState.textContent = '已加到本页演示列表：刷新后即消失，未接后端。';
    });
  }

  var voiceBtn = document.getElementById('btn-voice');
  if (voiceBtn && formState) {
    voiceBtn.addEventListener('click', function () {
      formState.textContent = '语音留言尚未接入（骨架占位）。';
    });
  }

  /* ---------- 后台 tab ---------- */
  var tabs = document.querySelectorAll('[role="tab"]');
  Array.prototype.forEach.call(tabs, function (tab) {
    tab.addEventListener('click', function () {
      Array.prototype.forEach.call(tabs, function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.setAttribute('tabindex', on ? '0' : '-1');
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
    });
  });
})();