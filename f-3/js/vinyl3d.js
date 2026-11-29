/* ============================================================
   MusicVers · WebGL vinyl model (PC layouts only)
   A small, local Three.js scene: grooved disc, album label and
   spindle. Opens full-screen; drag to orbit, scroll to zoom, Esc to exit.
   ============================================================ */

(function (MV) {
  'use strict';

  var state = null;
  var failed = false;

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function grooveTexture(THREE) {
    var canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    var ctx = canvas.getContext('2d');
    var center = canvas.width / 2;

    ctx.fillStyle = '#0f0e0c';
    ctx.beginPath();
    ctx.arc(center, center, center, 0, Math.PI * 2);
    ctx.fill();

    for (var radius = 120; radius < 505; radius += 4) {
      ctx.beginPath();
      ctx.arc(center, center, radius, 0, Math.PI * 2);
      ctx.strokeStyle = radius % 12 === 0
        ? 'rgba(255, 255, 255, .075)'
        : 'rgba(255, 255, 255, .035)';
      ctx.lineWidth = radius % 12 === 0 ? 2 : 1;
      ctx.stroke();
    }

    var texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    texture.anisotropy = 4;
    return texture;
  }

  function ensure(trigger, host) {
    if (failed || !trigger || !window.THREE) return false;
    host = host || trigger;
    if (state && state.trigger === trigger && state.host === host) return true;

    var THREE = window.THREE;
    var canvas = document.createElement('canvas');
    canvas.className = 'flow-vinyl-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    host.appendChild(canvas);

    try {
      var renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true,
        preserveDrawingBuffer: true
      });
    } catch (error) {
      canvas.remove();
      failed = true;
      return false;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputEncoding = THREE.sRGBEncoding;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0.18, 3.5);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.78));
    var key = new THREE.DirectionalLight(0xfff3df, 1.05);
    key.position.set(2.5, 3, 4);
    scene.add(key);
    var rim = new THREE.PointLight(0xb9a2e6, 0.75);
    rim.position.set(-2.2, -1, 2.5);
    scene.add(rim);

    var pivot = new THREE.Group();
    var discRoot = new THREE.Group();
    discRoot.rotation.x = Math.PI / 2;
    pivot.add(discRoot);
    scene.add(pivot);

    var sideMaterial = new THREE.MeshStandardMaterial({
      color: 0x14120f, roughness: 0.48, metalness: 0.14
    });
    var grooveMaterial = new THREE.MeshStandardMaterial({
      map: grooveTexture(THREE), color: 0xffffff, roughness: 0.58, metalness: 0.08
    });
    var labelMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0.7, metalness: 0.02
    });
    var steelMaterial = new THREE.MeshStandardMaterial({
      color: 0xd8d8d8, roughness: 0.24, metalness: 0.8
    });

    var disc = new THREE.Group();
    var body = new THREE.Mesh(
      new THREE.CylinderGeometry(1, 1, 0.06, 96),
      [sideMaterial, grooveMaterial, sideMaterial]
    );
    var label = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.07, 64),
      [sideMaterial, labelMaterial, sideMaterial]
    );
    label.position.y = 0.005;
    var spindle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 0.09, 24),
      steelMaterial
    );
    spindle.position.y = 0.045;
    var edge = new THREE.Mesh(
      new THREE.TorusGeometry(0.995, 0.012, 8, 96),
      steelMaterial
    );
    edge.rotation.x = Math.PI / 2;
    edge.position.y = 0.03;

    disc.add(body, label, spindle, edge);
    discRoot.add(disc);

    if (state) state.dispose();
    state = {
      trigger: trigger,
      host: host,
      canvas: canvas,
      renderer: renderer,
      scene: scene,
      camera: camera,
      pivot: pivot,
      disc: disc,
      labelMaterial: labelMaterial,
      labelTexture: null,
      textureKey: '',
      active: false,
      playing: false,
      timer: 0,
      last: 0,
      targetX: 0,
      targetY: 0,
      zoom: 0,
      baseDistance: 3.5,
      resizeBound: false,
      dispose: function () {
        if (this.timer) clearTimeout(this.timer);
        if (this.resizeBound) window.removeEventListener('resize', this.onResize);
        if (this.canvas && this.canvas.parentNode) this.canvas.parentNode.removeChild(this.canvas);
        body.geometry.dispose();
        label.geometry.dispose();
        spindle.geometry.dispose();
        edge.geometry.dispose();
        grooveMaterial.map.dispose();
        grooveMaterial.dispose();
        sideMaterial.dispose();
        labelMaterial.dispose();
        steelMaterial.dispose();
        if (this.labelTexture) this.labelTexture.dispose();
        renderer.dispose();
      }
    };

    state.onResize = function () { resize(); };
    return true;
  }

  function resize() {
    if (!state || !state.active) return;
    var rect = state.host.getBoundingClientRect();
    var width = Math.round(rect.width);
    var height = Math.round(rect.height);
    if (!width || !height) return;
    state.renderer.setSize(width, height, false);
    state.camera.aspect = width / height;
    var halfFov = state.camera.fov * Math.PI / 360;
    var fit = Math.min(1, state.camera.aspect);
    state.baseDistance = clamp(1 / (Math.tan(halfFov) * fit * 0.9), 2.8, 6.5);
    state.camera.position.y = 0.18;
    state.camera.position.z = clamp(state.baseDistance + state.zoom, 2.4, 8);
    state.camera.lookAt(0, 0, 0);
    state.camera.updateProjectionMatrix();
  }

  function tick() {
    if (!state || !state.active) return;
    var now = Date.now();
    var delta = state.last ? Math.min((now - state.last) / 1000, 0.05) : 0;
    state.last = now;
    if (state.playing) state.disc.rotation.y += delta * 1.35;
    state.pivot.rotation.x += (state.targetX - state.pivot.rotation.x) * 0.14;
    state.pivot.rotation.y += (state.targetY - state.pivot.rotation.y) * 0.14;
    state.renderer.render(state.scene, state.camera);
    state.timer = setTimeout(tick, 16);
  }

  function setTexture(image, key) {
    if (!state || state.textureKey === key) return;
    if (state.labelTexture) state.labelTexture.dispose();
    var texture = new window.THREE.Texture(image);
    texture.needsUpdate = true;
    texture.encoding = window.THREE.sRGBEncoding;
    state.labelTexture = texture;
    state.labelMaterial.map = texture;
    state.labelMaterial.needsUpdate = true;
    state.textureKey = key;
  }

  function applyTrack(stateKey, url, fallback) {
    if (!state || state.textureKey === stateKey) return;

    function load(src, canRetry) {
      var image = new Image();
      image.crossOrigin = 'anonymous';
      image.onload = function () {
        if (state && state.textureKey !== stateKey) setTexture(image, stateKey);
      };
      image.onerror = function () {
        if (canRetry && fallback && fallback !== src) load(fallback, false);
      };
      image.src = src;
    }

    load(url, true);
  }

  MV.vinyl3d = {
    available: function () { return !failed && Boolean(window.THREE); },

    activate: function (trigger, host) {
      if (!ensure(trigger, host)) return false;
      state.active = true;
      state.trigger.classList.add('has-3d');
      state.host.classList.add('has-3d');
      if (!state.resizeBound) {
        window.addEventListener('resize', state.onResize);
        state.resizeBound = true;
      }
      resize();
      state.last = 0;
      if (!state.timer) state.timer = setTimeout(tick, 0);
      return true;
    },

    deactivate: function () {
      if (!state || !state.active) return;
      state.active = false;
      state.trigger.classList.remove('has-3d');
      state.host.classList.remove('has-3d');
      if (state.timer) clearTimeout(state.timer);
      state.timer = 0;
      state.targetX = 0;
      state.targetY = 0;
      state.pivot.rotation.x = 0;
      state.pivot.rotation.y = 0;
    },

    isActive: function () { return Boolean(state && state.active); },

    setPlaying: function (playing) {
      if (state) state.playing = Boolean(playing);
    },

    setTrack: function (track, coverUrl, fallbackUrl) {
      if (!state || !track) return;
      var source = coverUrl || fallbackUrl;
      var key = [track.id, track.title, String(source)].join('|');
      applyTrack(key, source, fallbackUrl);
    },

    orbit: function (deltaX, deltaY) {
      if (!state || !state.active) return;
      state.targetY = clamp(state.targetY + deltaX * 0.006, -0.8, 0.8);
      state.targetX = clamp(state.targetX + deltaY * 0.006, -0.6, 0.6);
    },

    zoom: function (delta) {
      if (!state || !state.active) return;
      state.zoom = clamp(state.zoom + delta * 0.002, -1.1, 2.2);
      state.camera.position.z = clamp(state.baseDistance + state.zoom, 2.4, 8);
    },

    reset: function () {
      if (!state) return;
      state.targetX = 0;
      state.targetY = 0;
      state.zoom = 0;
      state.camera.position.z = state.baseDistance;
    }
  };
})(window.MV = window.MV || {});
