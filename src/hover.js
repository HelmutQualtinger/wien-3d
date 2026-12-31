/* Card with photograph and short text while the pointer is on the golden statue. The texts are keys of i18n.js, so they follow the chosen language. */
{
  const card = document.createElement('div'); card.id = 'hoverCard'; card.hidden = true;
  card.style.cssText = 'position:fixed;z-index:9;width:330px;max-width:calc(100vw - 16px);box-sizing:border-box;padding:12px;border-radius:6px;background:rgba(18,24,32,0.94);color:var(--panel-fg);font:13px/1.45 system-ui,sans-serif;pointer-events:none';
  card.innerHTML = '<h3 style="margin:0 0 8px;font-size:17px;color:#ffcc45">Hero of freedom</h3><img alt="Julian Assange" style="float:left;width:120px;margin:2px 12px 6px 0;border-radius:4px"><b>Julian Assange</b><p style="margin:4px 0 0">Born in Australia in 1971, founder of WikiLeaks (2006). In 2010 the platform published secret US documents on allied war crimes in Afghanistan and Iraq. He lived in the embassy of Ecuador in London from 2012 to 2019 and was then held in Belmarsh prison until 2024. After a plea agreement with the US justice system he returned to Australia a free man.</p><small style="display:block;clear:both;padding-top:6px;color:var(--panel-muted)">Photo: Kacy Bao, Wikimedia Commons, CC BY-SA 4.0</small>';
  card.querySelector('img').src = ASSANGE_PHOTO; document.body.append(card); I18N.apply(card);
  const S = DATA.sites.assange, cv = renderer.domElement, y0 = GROUND_Y + S.y / 100 * VE, box = new THREE.Box3(new THREE.Vector3(S.x / 100 - 0.026, y0, -S.u / 100 - 0.026), new THREE.Vector3(S.x / 100 + 0.026, y0 + 0.13, -S.u / 100 + 0.026));
  const ray = new THREE.Raycaster(), nd = new THREE.Vector2(), inv = new THREE.Matrix4(), hit = new THREE.Vector3(); let at = null;
  const over = () => { if (!at || (nav.drag && at.type === 'mouse')) return false;
    const r = cv.getBoundingClientRect(); nd.set((at.clientX - r.left) / r.width * 2 - 1, 1 - (at.clientY - r.top) / r.height * 2); ray.setFromCamera(nd, camera); const o = ray.ray.origin.clone();
    ray.ray.applyMatrix4(inv.copy(content.matrixWorld).invert()); if (!ray.ray.intersectBox(box, hit)) return false;
    const d = content.localToWorld(hit).distanceTo(o); if (d > 8) return false;                                   // from 800 m on it is only a dot
    const h = pickPoint(at); cv.style.cursor = h && h.object.userData.video ? 'pointer' : ''; if (h && h.object.userData.video) return false;        // over the screen: no card
    return !h || h.distance > d - 0.02; };                                               // no house in front of it
  const look = () => { const on = over(); if (on) { const w = Math.min(330, innerWidth - 16), h = card.offsetHeight || 300, x = at.clientX + 18; card.style.left = Math.max(8, x + w > innerWidth - 8 ? at.clientX - w - 18 : x) + 'px'; card.style.top = Math.max(8, Math.min(innerHeight - h - 8, at.clientY - h / 2)) + 'px'; } card.hidden = !on; };
  for (const n of ['pointermove', 'pointerdown', 'pointerup']) cv.addEventListener(n, e => { at = { clientX: e.clientX, clientY: e.clientY, type: e.pointerType }; });
  cv.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') at = null; });
  setInterval(look, 120);                                                                                         // also when only the camera moves
}
