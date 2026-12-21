/* =========================================================
   加载画面控制：进度条 0→100%，跑完后淡出进入野餐垫
   用 setInterval 驱动，计时可靠，不依赖 requestAnimationFrame
   ========================================================= */
(function () {
  const loader = document.getElementById('loader');
  if (!loader) return;
  const fill = document.getElementById('loaderFill');
  const pct = document.getElementById('loaderPct');

  const DURATION = 3000;   // 进度条走满时长，与奔跑动画一致
  const HOLD = 220;        // 满格后短暂停留
  const start = Date.now();
  let done = false;

  const timer = setInterval(() => {
    const elapsed = Date.now() - start;
    const show = Math.min(100, Math.round((elapsed / DURATION) * 100));
    fill.style.width = show + '%';
    pct.textContent = show + '%';
    if (show >= 100) {
      clearInterval(timer);
      setTimeout(finish, HOLD);
    }
  }, 60);

  function finish() {
    if (done) return;
    done = true;
    loader.classList.add('done');       // 触发淡出
    setTimeout(() => loader.remove(), 800);
  }

  // 兜底：无论上面如何，4.5 秒后强制结束，绝不让加载画面卡住
  setTimeout(finish, DURATION + HOLD + 1500);
})();
