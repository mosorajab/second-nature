// An original interference pattern, drawn directly at the hero's display ratio.
function liquidRenderer(canvas) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return;
  const program = gl.createProgram();
  const sources = [
    [gl.VERTEX_SHADER, 'attribute vec2 position; void main(){gl_Position=vec4(position,0.,1.);}'],
    [gl.FRAGMENT_SHADER, `
      precision mediump float;
      uniform vec2 size;
      uniform float time, scroll;
      void main(){
        vec2 uv = gl_FragCoord.xy / size;
        vec2 p = (uv - .5) * vec2(size.x / size.y, 1.);
        float t = time * .22;
        p *= 1. + scroll * .20;
        p += vec2(.08*sin(t), .08*cos(t*.77));
        float r = length(p * vec2(.82, 1.17));
        float u = p.x + .3 * sin(p.y * 3. - t);
        float v = p.y + .24 * cos(u * 3.8 + t*.71);
        float warp = sin(6.*u + 4.*v + 2.1*sin(v*3.-t*.5) + .7*cos(u*5.+t));
        float rings = sin(r*21. - t*.9 + warp*1.15);
        float ridge = pow(1.-abs(rings*.90+.06), 5.);
        float silk = pow(.5+.5*warp, 6.);
        // Cycle the colour along each line as well as over time.
        float phase = 3. * fract(.54*u - .32*v + .12*warp + time*.055 + .26);
        vec3 red = vec3(.69,.077,.17);
        vec3 blue = vec3(.105,.32,.89);
        vec3 white = vec3(.98,.985,1.);
        vec3 hue;
        if (phase < 1.) {
          hue = mix(red, blue, smoothstep(.12,.88,phase));
        } else if (phase < 2.) {
          hue = mix(blue, white, smoothstep(.12,.88,phase-1.));
        } else {
          hue = mix(white, red, smoothstep(.12,.88,phase-2.));
        }
        float gloss = (.072 + ridge*.52 + silk*.23) * (.62+.38*cos(5.*v+t));
        float vignette = 1.-.58*smoothstep(.24,1.,length((uv-.5)*1.55));
        float halo = exp(-abs(r-.29)*19.)*.08;
        float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233)))*43758.5453)*.017;
        gl_FragColor = vec4((vec3(.017,.017,.019) + hue*(gloss + halo))*vignette + grain, 1.);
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
  return {
    draw(seconds, progress) {
      const scale = Math.min(1, 1280 / canvas.clientWidth);
      const width = Math.max(1, Math.round(canvas.clientWidth * scale));
      const height = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      gl.uniform2f(size, width, height);
      gl.uniform1f(time, seconds);
      gl.uniform1f(scroll, progress);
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
  const canvas = hero.querySelector('.liquid');
  const reveals = main.querySelectorAll('[data-reveal]');
  const drift = [...main.querySelectorAll('[data-drift]')];
  const renderer = liquidRenderer(canvas);
  const stage = hero.querySelector('.hero-stage');
  const start = performance.now();
  let frame = 0;
  let lastPaint = -Infinity;
  let dirty = true;
  let progress = 0;
  let heroVisible = true;

  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  }, { threshold: .12 });
  for (const element of reveals) revealObserver.observe(element);
  main.classList.add('motion-ready');

  function draw(now) {
    frame = 0;
    const reduced = preference.matches;
    if (dirty) {
      const viewport = innerHeight;
      const heroRect = hero.getBoundingClientRect();
      heroVisible = heroRect.bottom > 0;
      const distance = Math.max(1, heroRect.height - stage.clientHeight);
      progress = reduced ? 0 : Math.max(0, Math.min(1, -heroRect.top / distance));
      hero.style.setProperty('--hero-progress', progress.toFixed(3));
      document.body.classList.toggle('home-scrolled', heroRect.top < -110);
      for (const image of drift) {
        const rect = image.getBoundingClientRect();
        const center = (rect.top + rect.height / 2 - viewport / 2) / viewport;
        const offset = reduced ? 0 : Math.max(-6, Math.min(6, center * 12));
        image.style.setProperty('--image-drift', offset.toFixed(2) + '%');
      }
    }
    if (renderer && heroVisible && (dirty || now - lastPaint >= 31)) {
      renderer.draw(reduced ? 0 : (now - start) / 1000, progress);
      lastPaint = now;
    }
    dirty = false;
    if (!reduced && renderer && heroVisible && !document.hidden) frame = requestAnimationFrame(draw);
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
  preference.addEventListener('change', schedule, options);
  canvas.addEventListener('webglcontextlost', () => canvas.classList.remove('rendered'), options);
  schedule();

  stopHomeMotion = () => {
    events.abort();
    revealObserver.disconnect();
    cancelAnimationFrame(frame);
    main.classList.remove('motion-ready');
    document.body.classList.remove('home-scrolled');
    renderer?.destroy();
  };
};
