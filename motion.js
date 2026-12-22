// A flowing, ring-shaped reflection behind the storefront.
function liquidRenderer(canvas) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return;
  const program = gl.createProgram();
  const sources = [
    [gl.VERTEX_SHADER, 'attribute vec2 position; void main(){gl_Position=vec4(position,0.,1.);}'],
    [gl.FRAGMENT_SHADER, `
      precision mediump float;
      uniform vec2 size;
      uniform float time, scroll, lightMode;
      void main(){
        vec2 uv = gl_FragCoord.xy / size;
        // A slow fan of fine reflections, like light across a sunburst dial.
        float t = time * .10 + scroll*.35;
        vec2 p = uv - vec2(.76, .62);
        p.x *= size.x / size.y;
        float r = length(p);
        float a = atan(p.y, p.x);
        float flow = r + smoothstep(0.,.25,r)*(.08*sin(2.*a + t) + .035*cos(3.*a - t)) + .04*sin(6.*p.x - t);
        float band = .5 + .5*cos(18.*flow + t);
        float filament = pow(.5 + .5*cos(185.*flow - t), 4.);
        float rim = pow(band, 20.);
        float light = exp(-2.4*r) * (.18 + .52*band + .23*rim + filament*.16);
        float shade = .5 + smoothstep(0.,.22,r)*.5*sin(a*2. + r*5. - t);
        vec3 ink = mix(vec3(.38,.34,.35), vec3(.79,.065,.14), .16 + .84*shade);
        float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233)))*43758.5453)*.017;
        vec3 dark = ink*light + grain;
        vec3 paper = vec3(250.,249.,247.) / 255.;
        vec3 lightPaper = paper - light*mix(vec3(.2,.22,.20), vec3(.27,.38,.28), shade) - grain*.22;
        gl_FragColor = vec4(mix(dark, lightPaper, lightMode), 1.);
      }`]
  ];
  for (const [type, source] of sources) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return;
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const size = gl.getUniformLocation(program, 'size');
  const time = gl.getUniformLocation(program, 'time');
  const scroll = gl.getUniformLocation(program, 'scroll');
  const lightMode = gl.getUniformLocation(program, 'lightMode');
  return {
    draw(seconds, progress) {
      const displayWidth = canvas.clientWidth;
      const displayHeight = canvas.clientHeight;
      const scale = Math.min(1, 1280 / displayWidth, Math.sqrt(750_000 / (displayWidth * displayHeight)));
      const width = Math.max(1, Math.round(displayWidth * scale));
      const height = Math.max(1, Math.round(displayHeight * scale));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      gl.uniform2f(size, width, height);
      gl.uniform1f(time, seconds);
      gl.uniform1f(scroll, progress);
      gl.uniform1f(lightMode, document.documentElement.dataset.theme === 'light' ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.classList.add('rendered');
    },
    destroy() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    }
  };
}

let stopHomeMotion = () => {};
window.setupHomeMotion = main => {
  stopHomeMotion();
  const hero = main.querySelector('.hero');
  if (!hero) return;

  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = main.querySelector('.home-art .liquid');
  if (!canvas) return;
  const reveals = main.querySelectorAll('[data-reveal]');
  let renderer = liquidRenderer(canvas);
  const start = performance.now();
  let frame = 0;
  let lastPaint = -Infinity;
  let dirty = true;
  let progress = 0;
  let backdropVisible = true;

  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px 80px', threshold: 0 });
  for (const element of reveals) revealObserver.observe(element);
  main.classList.add('motion-ready');

  function draw(now) {
    frame = 0;
    const reduced = preference.matches;
    if (dirty) {
      const heroRect = hero.getBoundingClientRect();
      backdropVisible = main.getBoundingClientRect().bottom > 0;
      const distance = Math.max(1, heroRect.height * .85);
      progress = Math.max(0, Math.min(1, window.scrollY / distance));
      main.style.setProperty('--hero-progress', progress.toFixed(3));
    }
    const interval = progress >= 1 ? 47 : 31;
    if (renderer && backdropVisible && !document.hidden && (dirty || now - lastPaint >= interval)) {
      renderer.draw(reduced ? 0 : (now - start) / 1000, reduced ? 0 : progress);
      lastPaint = now;
    }
    dirty = false;
    if (!reduced && renderer && backdropVisible && !document.hidden) frame = requestAnimationFrame(draw);
  }

  function schedule() {
    dirty = true;
    if (!frame) frame = requestAnimationFrame(draw);
  }

  const events = new AbortController();
  const options = { signal: events.signal, passive: true };
  window.addEventListener('scroll', schedule, options);
  window.addEventListener('resize', schedule, options);
  document.addEventListener('visibilitychange', schedule, options);
  document.addEventListener('sn-theme-change', schedule, options);
  preference.addEventListener('change', schedule, options);
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    renderer = null;
    canvas.classList.remove('rendered');
  }, { signal: events.signal });
  canvas.addEventListener('webglcontextrestored', () => {
    renderer = liquidRenderer(canvas);
    schedule();
  }, options);
  schedule();

  stopHomeMotion = () => {
    events.abort();
    revealObserver.disconnect();
    cancelAnimationFrame(frame);
    main.classList.remove('motion-ready');
    main.style.removeProperty('--hero-progress');
    renderer?.destroy();
  };
};
