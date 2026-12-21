/* =========================================================
   three.js 层：阳光光斑粒子 + 飘落花瓣 + 鼠标视差
   依赖：THREE (r128)
   ========================================================= */
(function () {
  if (typeof THREE === 'undefined') {
    console.warn('three.js 未加载，跳过粒子层');
    return;
  }

  const canvas = document.getElementById('scene-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 10;

  /* ---------- 1. 柔和圆形光斑（Points + Shader） ---------- */
  const SPOT_COUNT = 145;
  const spotGeo = new THREE.BufferGeometry();
  const pos = new Float32Array(SPOT_COUNT * 3);
  const seed = new Float32Array(SPOT_COUNT);
  for (let i = 0; i < SPOT_COUNT; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 22;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
    seed[i] = Math.random();
  }
  spotGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  spotGeo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));

  const spotMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
    },
    vertexShader: `
      attribute float aSeed;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vAlpha;
      void main(){
        vec3 p = position;
        p.y += sin(uTime * 0.32 + aSeed * 12.0) * 1.1;
        p.x += cos(uTime * 0.24 + aSeed * 9.0) * 0.8;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float size = (30.0 + aSeed * 52.0) * uPixelRatio;
        gl_PointSize = size * (10.0 / -mv.z);
        vAlpha = 0.24 + aSeed * 0.34;
      }
    `,
    fragmentShader: `
      precision mediump float;
      uniform float uTime;
      varying float vAlpha;
      void main(){
        float d = length(gl_PointCoord - vec2(0.5));
        if(d > 0.5) discard;
        float soft = smoothstep(0.5, 0.0, d);
        soft = pow(soft, 1.8);
        float pulse = 0.75 + 0.25 * sin(uTime + vAlpha * 30.0);
        gl_FragColor = vec4(1.0, 0.94, 0.72, soft * vAlpha * pulse);
      }
    `,
  });
  const spots = new THREE.Points(spotGeo, spotMat);
  scene.add(spots);

  /* ---------- 1b. 金色浮尘：缓缓上升的发光微粒 ---------- */
  const DUST_COUNT = 85;
  const dustGeo = new THREE.BufferGeometry();
  const dustPos = new Float32Array(DUST_COUNT * 3);
  const dustSeed = new Float32Array(DUST_COUNT);
  for (let i = 0; i < DUST_COUNT; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 20;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 14;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 3 + 2;
    dustSeed[i] = Math.random();
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  dustGeo.setAttribute('aSeed', new THREE.BufferAttribute(dustSeed, 1));
  const dustMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) } },
    vertexShader: `
      attribute float aSeed;uniform float uTime;uniform float uPixelRatio;varying float vA;
      void main(){
        vec3 p = position;
        p.y = mod(p.y + uTime * (0.25 + aSeed * 0.35) + 7.0, 14.0) - 7.0;
        p.x += sin(uTime * 0.5 + aSeed * 20.0) * 0.5;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (5.0 + aSeed * 7.0) * uPixelRatio * (10.0 / -mv.z);
        vA = 0.35 + aSeed * 0.5;
      }
    `,
    fragmentShader: `
      precision mediump float;uniform float uTime;varying float vA;
      void main(){
        float d = length(gl_PointCoord - vec2(0.5));
        if(d > 0.5) discard;
        float soft = pow(smoothstep(0.5,0.0,d), 2.0);
        float tw = 0.55 + 0.45 * sin(uTime * 2.0 + vA * 40.0);
        gl_FragColor = vec4(1.0, 0.9, 0.62, soft * vA * tw);
      }
    `,
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  /* ---------- 2. 飘落花瓣（low-poly 平面，程序化纹理） ---------- */
  function makePetalTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const ctx = c.getContext('2d');
    ctx.translate(32, 32);
    // 花瓣形（椭圆一端稍尖）
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.bezierCurveTo(14, -14, 14, 12, 0, 20);
    ctx.bezierCurveTo(-14, 12, -14, -14, 0, -22);
    const g = ctx.createLinearGradient(0, -22, 0, 20);
    g.addColorStop(0, '#fffaf0');
    g.addColorStop(0.6, '#f7ecd2');
    g.addColorStop(1, '#efe0bd');
    ctx.fillStyle = g;
    ctx.fill();
    // 中脉
    ctx.strokeStyle = 'rgba(210,190,150,.5)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 16); ctx.stroke();
    const tex = new THREE.CanvasTexture(c);
    return tex;
  }

  const PETAL_COUNT = 55;
  const petalTex = makePetalTexture();
  const petals = [];
  const petalGeo = new THREE.PlaneGeometry(0.42, 0.62);
  for (let i = 0; i < PETAL_COUNT; i++) {
    const mat = new THREE.MeshBasicMaterial({
      map: petalTex, transparent: true, opacity: 0.9,
      side: THREE.DoubleSide, depthWrite: false,
    });
    const m = new THREE.Mesh(petalGeo, mat);
    m.position.set((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 4 + 1);
    m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    m.userData = {
      speed: 0.008 + Math.random() * 0.016,
      sway: 0.6 + Math.random() * 1.0,
      phase: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.03,
    };
    scene.add(m);
    petals.push(m);
  }

  /* ---------- 3. 光源方向（随鼠标轻微变化，影响光斑整体偏移） ---------- */
  const mouse = { x: 0, y: 0 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
  });

  /* ---------- 动画循环 ---------- */
  const clock = new THREE.Clock();
  function animate() {
    const t = clock.getElapsedTime();
    spotMat.uniforms.uTime.value = t;
    dustMat.uniforms.uTime.value = t;

    // 光斑整体视差
    spots.position.x += (mouse.x * 0.6 - spots.position.x) * 0.03;
    spots.position.y += (mouse.y * 0.4 - spots.position.y) * 0.03;
    dust.position.x += (mouse.x * 0.9 - dust.position.x) * 0.03;
    dust.position.y += (mouse.y * 0.6 - dust.position.y) * 0.03;

    petals.forEach((p) => {
      const u = p.userData;
      p.position.y -= u.speed;
      p.position.x += Math.sin(t * 0.6 + u.phase) * u.sway * 0.006;
      p.rotation.z += u.spin;
      p.rotation.y += u.spin * 0.6;
      if (p.position.y < -8) {
        p.position.y = 8;
        p.position.x = (Math.random() - 0.5) * 20;
      }
    });

    // 相机轻微视差（阳光方向变化感）
    camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.02;
    camera.position.y += (mouse.y * 0.35 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();

  /* ---------- 窗口缩放 ---------- */
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();
