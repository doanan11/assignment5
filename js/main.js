/* =========================================================
   交互逻辑：悬停 tooltip + 点击弹窗 + 场景视差
   内容严格照抄自 新媒体交互.docx，未做扩写/改写/归类
   ========================================================= */
(function () {
  const tooltip = document.getElementById('tooltip');
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modalBody');
  const modalCard = document.getElementById('modalCard');
  const modalClose = document.getElementById('modalClose');
  const scene = document.getElementById('scene');

  /* ---------- 弹窗内容：文字为原文照抄；作品配真实图片与可打开入口 ---------- */
  const content = {
    /* 原文[1][2][3]：个人简历 / 联系方式 / 邮箱 */
    resume: `
      <h3>董倩莲</h3><span class="tag">个人简历</span>
      <p>董倩莲，西北大学新闻传播学院网络与新媒体专业智能传播方向的大二学生。</p>
      <p>联系方式：手机号/微信号/QQ号</p>
      <p>写信给我（邮箱）：<a href="mailto:ssdd1234455@163.com">ssdd1234455@163.com</a></p>
      <a class="open-btn" href="index01.html">打开完整简历页 ↗</a>`,

    /* 原文[15][18][19][20][21]：作品1 AI插画（配真实插画图） */
    work1: `
      <h3>《送王船·焚舟祈海》</h3><span class="tag">AI插画作品 · 数智插画课程作品</span>
      <img class="work-pic" src="images/送王船插画.jpg" alt="《送王船·焚舟祈海》AI插画作品" />
      <a class="open-btn" href="images/送王船插画.jpg" target="_blank">查看完整插画 ↗</a>
      <p><strong>介绍：</strong>午夜海滩，王船化火——闽南人以一场火光送别“代天巡狩”的王爷，把灾厄付与烈焰，把平安托付大海。</p>
      <p><strong>构思：</strong>送王船是广泛流传于我国闽南（泉州、厦门、漳州）地区和马来西亚马六甲沿海地区禳灾祈安的民俗活动。是闽南人表达对海洋的敬畏和感恩而举行的一种祭祀活动，拥有600多年的历史，它以送船入海或海边焚船的形式祭祀神灵、普度海上遇难的亡魂，是以渔民为主要群体的民间信俗。送王船起源于滨海渔村的“海醮”习俗，送王船送的是“代天巡狩”的王爷，是代替皇帝巡游四方，赏善罚恶，保佑风调雨顺、国泰民安的保护神。水上送王船是漳州九龙江疍民习俗，“送王船”民俗活动不仅是疍民信仰的传承，更是疍民文化延续的象征。本图左侧为正在燃烧的王船，右边为观看送王船活动的百姓。主要突出王船的巍峨和神圣，同时通过黑夜与火焰使视觉上更有冲击感。</p>
      <p><strong>使用工具：</strong>WorkBuddy细化提示词并前后生成了4版，豆包也生成了2版。最终使用的是用workbuddy生成的两者的结合。</p>`,

    /* 原文[22]-[70]：作品2 公众号文案（笔记类推文），正文照抄（配推文封面与链接） */
    work2: `
      <h3>公众号文案（笔记类推文）</h3><span class="tag">新闻采写与公众号写作</span>
      <img class="work-pic" src="images/work-wechat-cover.jpg" alt="公众号推文《笔下生花！NWUers的优秀有“记”可循~》封面" />
      <a class="open-btn" href="https://mp.weixin.qq.com/s/X6XYeQ4LpjgNyFyBf0pdSg" target="_blank" rel="noopener">打开公众号推文 ↗</a>
      <p><strong>开头</strong><br>你是不是经常觉得做笔记很困难呢<br>布局凌乱，字迹潦草，没有重点<br>别急，<br>做笔记自然也有其中的奥妙<br>接下来让我们看看NWUers的笔记<br>一起探索不烧心的秘密！</p>
      <p><strong>手写抄录笔记</strong>（专注内容，笔笔入心）<br>笔尖细小的颤动<br>却在纸上留下了深刻的痕迹<br>一笔一划中承载着的既是知识<br>也是那份不肯敷衍的用心</p>
      <p><strong>公式推导笔记</strong>（过程可查，步步有据）<br>排列整齐的符号<br>让推导有了章法<br>删去的、改过的、补在页边的<br>一点一点<br>明白知识内在的逻辑</p>
      <p><strong>电子书写笔记</strong>（随取随用，便捷智能）<br>一键删除，写错的地方马上撤回<br>换色丝滑，重点的地方立即勾画<br>无纸化学习的热潮<br>给了NWUers提供了新的笔记思路</p>
      <p><strong>图文框架笔记</strong>（直观有趣，灵感外化）<br>图与文的结合，让笔记更加美观<br>或直或弯的线条，让知识更加连贯<br>增添趣味的同时<br>我们看到了<br>无穷无尽的想象力<br>看到了<br>NWUers对于学习的热情与创新</p>
      <p><strong>结尾</strong><br>看到了这么多各有千秋的笔记<br>你是否要按捺不住自己的笔了呢？<br>规矩立住了，路就不会弯<br>属于你的笔记，就从这一笔开始</p>
      <p><a href="https://mp.weixin.qq.com/s/X6XYeQ4LpjgNyFyBf0pdSg" target="_blank" rel="noopener">链接：https://mp.weixin.qq.com/s/X6XYeQ4LpjgNyFyBf0pdSg ↗</a></p>`,

    /* 原文[71]：个人网页——配真实网页截图与可打开页面 */
    work3: `
      <h3>意见领袖 · 传播学理论档案</h3><span class="tag">个人网页</span>
      <img class="work-pic" src="images/work-web.jpg" alt="个人网页《意见领袖 · 传播学理论档案》首页截图" />
      <a class="open-btn" href="works/opinion-leader/index.html" target="_blank" rel="noopener">打开网页作品 ↗</a>
      <p>个人网页：意见领袖 · 传播学理论档案</p>`,

    /* 原文[72]：个人博客——配真实博客截图与可打开页面 */
    work4: `
      <h3>doanan</h3><span class="tag">个人博客</span>
      <img class="work-pic" src="images/work-blog.jpg" alt="个人博客 doanan 首页截图" />
      <a class="open-btn" href="works/blog/index.html" target="_blank" rel="noopener">打开个人博客 ↗</a>
      <p>个人博客：doanan</p>`,

    /* 手机位置：两个 AI 短视频 */
    videos: `
      <h3>AI 短视频作品</h3><span class="tag">两个 AI 短视频</span>
      <div class="video-grid">
        <div class="video-item">
          <video controls playsinline preload="metadata" poster="videos/poster-01.jpg">
            <source src="videos/ai-short-01.mp4" type="video/mp4" />
            你的浏览器不支持视频播放。
          </video>
          <div class="vt">AI 短视频 01 · 00:16</div>
        </div>
        <div class="video-item">
          <video controls playsinline preload="metadata" poster="videos/poster-02.jpg">
            <source src="videos/ai-short-02.mp4" type="video/mp4" />
            你的浏览器不支持视频播放。
          </video>
          <div class="vt">AI 短视频 02 · 00:32</div>
        </div>
      </div>`,

    /* 原文[2][3]：联系方式（信封） */
    contact: `
      <h3>联系方式</h3><span class="tag">拆开野餐垫上的信封</span>
      <p>联系方式：手机号/微信号/QQ号</p>
      <p>写信给我（邮箱）：<a href="mailto:ssdd1234455@163.com">ssdd1234455@163.com</a></p>
      <a class="open-btn" href="mailto:ssdd1234455@163.com">✉ 写邮件给我</a>
      <a class="open-btn" href="index04.html">更多联系方式 ↗</a>`,

    /* 原文[10][11][12][13]：兴趣（含听歌偏好）+ 耳机里的推荐歌单 */
    music: `
      <h3>兴趣</h3><span class="tag">Hobbies</span>
      <ul>
        <li>写短篇小说</li>
        <li>听歌，偏好 r&amp;b，纯音乐风格</li>
        <li>运动，如打乒乓球</li>
        <li>喜欢的风格：y2k，极简风</li>
      </ul>
      <div class="playlist">
        <div class="pl-title">耳机里的推荐歌单</div>
        <p class="pl-hint">♪ 点一下歌名就能在这里直接播放</p>
        <ol>
          <li class="pl-song" data-songid="2676664123" data-songname="Ditto" role="button" tabindex="0"><span class="n">01</span><span class="song">《Ditto》</span><span class="wave"><i></i><i></i><i></i></span></li>
          <li class="pl-song" data-songid="2619125556" data-songname="才二十三" role="button" tabindex="0"><span class="n">02</span><span class="song">《才二十三》</span><span class="wave"><i></i><i></i><i></i></span></li>
          <li class="pl-song" data-songid="424262164" data-songname="临安初雨" role="button" tabindex="0"><span class="n">03</span><span class="song">《临安初雨》</span><span class="wave"><i></i><i></i><i></i></span></li>
        </ol>
        <div class="pl-player" id="plPlayer" aria-live="polite"></div>
      </div>`,

    /* 相机：摄影作品（5 张真实照片） */
    photos: `
      <h3>摄影作品</h3><span class="tag">喜欢拍照 · 喜欢浓郁的色彩</span>
      <p class="photo-note">喜欢拍照，喜欢浓郁的色彩，正在提高拍照技术中。点击照片可以查看原图。</p>
      <div class="photo-grid">
        <a href="images/photos/photo-01-red.jpg" target="_blank"><img src="images/photos/photo-01-red.jpg" alt="红色灯光装置与石头" /><span class="pc">红与石</span></a>
        <a href="images/photos/photo-02-gate.jpg" target="_blank"><img src="images/photos/photo-02-gate.jpg" alt="城墙下的巴士" /><span class="pc">城墙下的巴士</span></a>
        <a href="images/photos/photo-03-lamp.jpg" target="_blank"><img src="images/photos/photo-03-lamp.jpg" alt="粉花与路灯" /><span class="pc">花与灯</span></a>
        <a href="images/photos/photo-04-magnolia.jpg" target="_blank"><img src="images/photos/photo-04-magnolia.jpg" alt="暮色里的白玉兰" /><span class="pc">暮色里的玉兰</span></a>
        <a href="images/photos/photo-05-dew.jpg" target="_blank"><img src="images/photos/photo-05-dew.jpg" alt="草叶上的水珠" /><span class="pc">草叶上的水珠</span></a>
      </div>`,

    /* 原文[9]：经历 */
    experience: `
      <h3>经历</h3><span class="tag">Experience</span>
      <p>目前暂未有实习经验，但有过多次实践经历，参与过生态保护类的志愿活动。有在专业课上学到领域相关知识与内容。</p>
      <p>在课程实践中，我把新闻写作、公众号推文制作、AI 插画生成、传播学理论网页与个人博客搭建串联起来，从选题、资料整理到内容制作与发布，逐步熟悉新媒体内容生产的基本流程。志愿活动让我更关注现实议题，也让我意识到内容表达不仅要有创意，更要有温度与责任感。</p>`,

    /* 原文[4]-[8]：技能清单，逐字照抄 */
    skills: `
      <h3>技能清单</h3><span class="tag">Skills</span>
      <ul>
        <li>具有编写能力，能独自完成新闻的写作与一部短篇小说的构思与写作。</li>
        <li>较为熟练地运用剪映，具有一定的剪辑能力与审美水平。</li>
        <li>熟练掌握目前热门的AI工具，如：WorkBuddy、Codex等。</li>
        <li>具有单人独自生产短剧的能力，目前正在创作一个原创的短剧。</li>
        <li>掌握135编辑器，可以独立完成一篇公众号推文的制作。</li>
        <li>喜欢拍照，喜欢浓郁的色彩，正在提高拍照技术中。</li>
      </ul>`,

    /* 原文[72]：个人博客（笔记本） */
    laptop: `
      <h3>doanan</h3><span class="tag">个人博客</span>
      <img class="work-pic" src="images/work-blog.jpg" alt="个人博客 doanan 首页截图" />
      <a class="open-btn" href="works/blog/index.html" target="_blank" rel="noopener">打开个人博客 ↗</a>
      <p>个人博客：doanan</p>`,
  };
  content.phone = content.contact;

  function stopMusic() {
    const player = modalBody.querySelector('#plPlayer');
    if (player) player.innerHTML = '';
    modalBody.querySelectorAll('.pl-song.playing').forEach((el) => el.classList.remove('playing'));
  }

  function closeModal() {
    modal.classList.remove('open');
    modalBody.querySelectorAll('video').forEach((v) => v.pause());
    stopMusic();
  }

  /* ---------- 歌单播放：点击歌名加载网易云官方外链播放器 ---------- */
  function playSong(li) {
    const id = li.getAttribute('data-songid');
    const name = li.getAttribute('data-songname');
    if (!id) return;
    const player = modalBody.querySelector('#plPlayer');
    if (!player) return;
    // 点当前正在播放的歌 → 收起播放器
    if (li.classList.contains('playing')) {
      stopMusic();
      return;
    }
    modalBody.querySelectorAll('.pl-song.playing').forEach((el) => el.classList.remove('playing'));
    li.classList.add('playing');
    player.innerHTML =
      '<div class="pl-player-head"><span>正在播放 · 《' + name + '》</span>' +
      '<button type="button" class="pl-player-close" aria-label="关闭播放器">✕</button></div>' +
      '<iframe class="pl-player-frame" frameborder="no" border="0" marginwidth="0" marginheight="0" ' +
      'scrolling="no" title="网易云音乐播放器" ' +
      'src="https://music.163.com/outchain/player?type=2&id=' + id + '&auto=1&height=66"></iframe>';
    player.querySelector('.pl-player-close').addEventListener('click', stopMusic);
  }

  /* ---------- 悬停 tooltip ---------- */
  document.querySelectorAll('.hotspot').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      const tip = el.getAttribute('data-tip');
      if (!tip) return;
      const r = el.getBoundingClientRect();
      tooltip.textContent = tip;
      tooltip.style.left = r.left + r.width / 2 + 'px';
      tooltip.style.top = r.top - 6 + 'px';
      tooltip.classList.add('show');
    });
    el.addEventListener('mouseleave', () => tooltip.classList.remove('show'));

    el.addEventListener('click', () => {
      const key = el.getAttribute('data-modal');
      if (!key || key === 'none' || !content[key]) return;
      stopMusic();
      modalBody.innerHTML = content[key];
      modalCard.classList.toggle('wide', key === 'videos' || key === 'photos');
      modal.classList.add('open');
      tooltip.classList.remove('show');
    });
  });

  /* 点击歌名播放 / 键盘回车播放 */
  modalBody.addEventListener('click', (e) => {
    const song = e.target.closest('.pl-song');
    if (song) playSong(song);
  });
  modalBody.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const song = e.target.closest('.pl-song');
    if (song) { e.preventDefault(); playSong(song); }
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* ---------- 场景轻微视差（含 3:2 居中，不破坏热点对齐） ---------- */
  window.addEventListener('mousemove', (e) => {
    if (window.matchMedia('(max-width: 960px)').matches) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    scene.style.transform = `translate(-50%,-50%) scale(1.06) translate(${x * -8}px, ${y * -6}px)`;
  });
})();
