import init, { TerrainMap } from './pkg/terrain_xyz.js';



// ------------------------------------------------------------------ CONFIG

// Edit these to match your telemetry.

const COLOR_MAP  = 'color.png';    // the visual map (shown on screen)

const HEIGHT_MAP = 'height.png';  // grayscale heightmap (hidden, used for Y)



// Height: pixel value 0 -> Y = 0, pixel value 255 -> Y = 500

const Y_AT_0   = 0;

const Y_AT_255 = 500;



// Horizontal extent of the map in world units.

// X runs left -> right. Z runs top -> bottom (top edge = Z_TOP, bottom edge = Z_BOTTOM).

// Leave as null to use 1 world unit per image pixel (X: 0..width, Z: 0..height).

const X_LEFT   = null, X_RIGHT    = null;

const Z_TOP    = null, Z_BOTTOM   = null;

// -------------------------------------------------------------------------



const canvas = document.getElementById('map');

const tip = document.getElementById('tip');



const loadImage = (src) => new Promise((res, rej) => {

  const img = new Image();

  img.onload = () => res(img);

  img.onerror = () => rej(new Error(`Could not load ${src}`));

  img.src = src;

});



function rgba(img) {

  const c = document.createElement('canvas');

  c.width = img.naturalWidth; c.height = img.naturalHeight;

  const ctx = c.getContext('2d', { willReadFrequently: true });

  ctx.drawImage(img, 0, 0);

  return ctx.getImageData(0, 0, c.width, c.height);

}



function fail(msg) {

  tip.hidden = false;

  tip.style.transform = 'translate(16px,16px)';

  tip.textContent = msg;

}



async function main() {

  await init();

  const [colorEl, heightEl] = await Promise.all([loadImage(COLOR_MAP), loadImage(HEIGHT_MAP)]);

  const color = rgba(colorEl), height = rgba(heightEl);



  canvas.width = color.width; canvas.height = color.height;

  canvas.getContext('2d').putImageData(color, 0, 0);



  const xl = X_LEFT ?? 0, xr = X_RIGHT ?? color.width;

  const zt = Z_TOP ?? 0,  zb = Z_BOTTOM ?? color.height;



  // The WASM crate treats the vertical image axis as its "y" (top = y_max),

  // and its "z" as height. We remap to the display convention: X, Y = height, Z.

  const map = new TerrainMap(xl, xr, zb, zt, Y_AT_0, Y_AT_255);

  map.set_height_encoding(0);

  const u8 = (i) => new Uint8Array(i.data.buffer, i.data.byteOffset, i.data.byteLength);

  map.load_heightmap(u8(height), height.width, height.height);

  map.load_colormap(u8(color), color.width, color.height);



  canvas.addEventListener('pointermove', (e) => {

    const r = canvas.getBoundingClientRect();

    const u = (e.clientX - r.left) / r.width;

    const v = (e.clientY - r.top) / r.height;

    if (u < 0 || u > 1 || v < 0 || v > 1) { tip.hidden = true; return; }



    const s = map.sample_uv(u, v);

    tip.textContent = `X ${s.x}\nY ${s.z}\nZ ${s.y}`;   // wasm z (height) -> display Y; wasm y -> display Z

    s.free();

    tip.hidden = false;



    // keep the box on screen

    const w = tip.offsetWidth, h = tip.offsetHeight, pad = 16;

    const left = e.clientX + pad + w > innerWidth ? e.clientX - pad - w : e.clientX + pad;

    const top = e.clientY + pad + h > innerHeight ? e.clientY - pad - h : e.clientY + pad;

    tip.style.transform = `translate(${left}px, ${top}px)`;

  });

  canvas.addEventListener('pointerleave', () => { tip.hidden = true; });

}



main().catch((e) => fail(e.message ?? String(e)));
