/* The screen at the statue plays while it is in view, with its sound (the radio is silent meanwhile; box "Sound effects" switches it off): a YouTube player (embedded as its owner, eNCA, allows) laid over the drawn screen
 * with the CSS matrix of its four corners, so it stands in perspective. It takes no pointer events: a click goes to the screen below (clickGo).
 * From a file the player refuses to run; then the still picture stays. */
let TV_SOUND = false;                                             // the video is being heard: SFX turns the radio off
if (location.protocol !== 'file:') {
  const ID = '3fIn5Uw5fWE', W = 640, H = 360, el = document.createElement('iframe'); let screen = null, on = false, clear = false, checked = 0, state = -1, loud = false, refused = false;
  landmarkGroup.traverse(o => { if (o.userData.video) screen = o; });
  el.id = 'tvVideo'; el.title = 'Julian Assange, 19.08.2012 (eNCA)'; el.allow = 'autoplay; encrypted-media'; el.referrerPolicy = 'strict-origin-when-cross-origin'; el.tabIndex = -1;
  el.style.cssText = `position:fixed;left:0;top:0;width:${W}px;height:${H}px;border:0;transform-origin:0 0;pointer-events:none;z-index:1;visibility:hidden;background:#000`;
  const post = o => el.contentWindow && el.src && el.contentWindow.postMessage(JSON.stringify(o), '*'), tell = (func, ...args) => post({ event: 'command', func, args });
  window.addEventListener('message', e => { if (e.source !== el.contentWindow) return; let d; try { d = JSON.parse(e.data); } catch { return; } const q = d.event === 'onStateChange' ? d.info : d.info && d.info.playerState; if (typeof q === 'number') state = q;
    if (loud && state === 2) { refused = true; loud = false; tell('mute'); tell('playVideo'); } });          // a browser that will not let it sound stops it: go on without
  const corner = [[-4.26, 2.4], [4.26, 2.4], [4.26, -2.4], [-4.26, -2.4]], v = new THREE.Vector3(), eye = new THREE.Vector3(), mid = new THREE.Vector3(), nm = new THREE.Vector3(), ray = new THREE.Raycaster();
  const place = now => {
    requestAnimationFrame(place);
    const r = renderer.domElement.getBoundingClientRect(); let p = null;
    screen.getWorldPosition(mid); camera.getWorldPosition(eye); nm.set(0, 0, 1).transformDirection(screen.matrixWorld);
    if (!FISH.on && nm.dot(v.copy(eye).sub(mid)) > 0 && mid.distanceTo(eye) < 2) {          // seen from the front, within 200 m
      p = corner.map(([x, y]) => { screen.localToWorld(v.set(x, y, 0.01)).project(camera); return v.z > -1 && v.z < 1 ? [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height] : null; });
      if (p.includes(null) || p.every(q => q[0] < r.left) || p.every(q => q[0] > r.right) || p.every(q => q[1] < r.top) || p.every(q => q[1] > r.bottom) || Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]) < 24) p = null;
    }
    if (p && now - checked > 500) { checked = now; ray.camera = camera; ray.set(eye, v.copy(mid).sub(eye).normalize()); ray.far = mid.distanceTo(eye) - 0.005;       // nothing in front of it
      clear = !ray.intersectObjects(scene.children, true).some(h => h.object.isMesh && h.object !== screen && h.object !== water); }
    const show = !!p && clear;
    if (show) {
      if (!el.src) { el.src = `https://www.youtube-nocookie.com/embed/${ID}?autoplay=1&mute=1&playsinline=1&controls=0&disablekb=1&rel=0&loop=1&playlist=${ID}&enablejsapi=1`; document.body.append(el); }      // asked from YouTube only when first seen
      const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = p, dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3, d = dx1 * dy2 - dx2 * dy1,
        g = (sx * dy2 - dx2 * sy) / d, h = (dx1 * sy - sx * dy1) / d;                                  // unit square -> the four corners
      el.style.transform = `matrix3d(${(x1 - x0 + g * x1) / W},${(y1 - y0 + g * y1) / W},0,${g / W},${(x3 - x0 + h * x3) / H},${(y3 - y0 + h * y3) / H},0,${h / H},0,0,1,0,${x0},${y0},0,1)`;
    }
    if (show !== on) { on = show; el.style.visibility = show ? 'visible' : 'hidden'; if (!show) { loud = false; tell('mute'); } tell(show ? 'playVideo' : 'pauseVideo'); }
    const box = document.getElementById('optSound'), want = show && state === 1 && !refused && (!box || box.checked) && (navigator.userActivation ? navigator.userActivation.hasBeenActive : true);      // only after a click or key press
    if (want && !loud) { loud = true; tell('unMute'); tell('setVolume', 100); } else if (loud && (!show || (box && !box.checked))) { loud = false; tell('mute'); }
    TV_SOUND = loud && state === 1;
  };
  el.addEventListener('load', () => { state = -1; loud = false; post({ event: 'listening', id: 1 }); tell('mute'); tell(on ? 'playVideo' : 'pauseVideo'); });
  if (screen) requestAnimationFrame(place);
}
