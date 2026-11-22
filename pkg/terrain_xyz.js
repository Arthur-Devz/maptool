/* @ts-self-types="./terrain_xyz.d.ts" */

/**
 * Result of a lookup. All fields are readable from JS (`s.x`, `s.z`, ...).
 */
export class Sample {
    static __wrap(ptr) {
        const obj = Object.create(Sample.prototype);
        obj.__wbg_ptr = ptr;
        SampleFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        SampleFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_sample_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get b() {
        const ret = wasm.__wbg_get_sample_b(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get g() {
        const ret = wasm.__wbg_get_sample_g(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get r() {
        const ret = wasm.__wbg_get_sample_r(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get u() {
        const ret = wasm.__wbg_get_sample_u(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get v() {
        const ret = wasm.__wbg_get_sample_v(this.__wbg_ptr);
        return ret;
    }
    /**
     * false when the query fell outside the map footprint (values are clamped).
     * @returns {boolean}
     */
    get valid() {
        const ret = wasm.__wbg_get_sample_valid(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_sample_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_sample_y(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get z() {
        const ret = wasm.__wbg_get_sample_z(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set b(arg0) {
        wasm.__wbg_set_sample_b(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set g(arg0) {
        wasm.__wbg_set_sample_g(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set r(arg0) {
        wasm.__wbg_set_sample_r(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set u(arg0) {
        wasm.__wbg_set_sample_u(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set v(arg0) {
        wasm.__wbg_set_sample_v(this.__wbg_ptr, arg0);
    }
    /**
     * false when the query fell outside the map footprint (values are clamped).
     * @param {boolean} arg0
     */
    set valid(arg0) {
        wasm.__wbg_set_sample_valid(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_sample_x(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_sample_y(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set z(arg0) {
        wasm.__wbg_set_sample_z(this.__wbg_ptr, arg0);
    }
}
if (Symbol.dispose) Sample.prototype[Symbol.dispose] = Sample.prototype.free;

export class TerrainMap {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        TerrainMapFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_terrainmap_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    colormap_height() {
        const ret = wasm.terrainmap_colormap_height(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    colormap_width() {
        const ret = wasm.terrainmap_colormap_width(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Elevation at normalized UV (bilinear). Returns z_min if no heightmap is loaded.
     * @param {number} u
     * @param {number} v
     * @returns {number}
     */
    height_at_uv(u, v) {
        const ret = wasm.terrainmap_height_at_uv(this.__wbg_ptr, u, v);
        return ret;
    }
    /**
     * @param {Uint8Array | number[]} rgba
     * @param {number} width
     * @param {number} height
     */
    load_colormap(rgba, width, height) {
        const val2 = +width;
        const val3 = +height;
        const ptr0 = passArray8ToWasm0(rgba, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.terrainmap_load_colormap(this.__wbg_ptr, ptr0, len0, val2, val3);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * `rgba` is the raw ImageData bytes (length = width*height*4).
     * @param {Uint8Array | number[]} rgba
     * @param {number} width
     * @param {number} height
     */
    load_heightmap(rgba, width, height) {
        const val2 = +width;
        const val3 = +height;
        const ptr0 = passArray8ToWasm0(rgba, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.terrainmap_load_heightmap(this.__wbg_ptr, ptr0, len0, val2, val3);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * `telemetry`: world bounds covered by the images.
     * @param {number} x_min
     * @param {number} x_max
     * @param {number} y_min
     * @param {number} y_max
     * @param {number} z_min
     * @param {number} z_max
     */
    constructor(x_min, x_max, y_min, y_max, z_min, z_max) {
        const ret = wasm.terrainmap_new(x_min, x_max, y_min, y_max, z_min, z_max);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        TerrainMapFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * March a ray (e.g. a camera/sensor line of sight from telemetry) until it
     * first passes below the terrain. Direction need not be normalized.
     * `step` is in world units (try the map's meters-per-pixel).
     * Returns `undefined` in JS when nothing is hit.
     * @param {number} ox
     * @param {number} oy
     * @param {number} oz
     * @param {number} dx
     * @param {number} dy
     * @param {number} dz
     * @param {number} max_dist
     * @param {number} step
     * @returns {Sample | undefined}
     */
    raycast(ox, oy, oz, dx, dy, dz, max_dist, step) {
        const ret = wasm.terrainmap_raycast(this.__wbg_ptr, ox, oy, oz, dx, dy, dz, max_dist, step);
        return ret === 0 ? undefined : Sample.__wrap(ret);
    }
    /**
     * Lookup from a pixel position on the COLOR map (what the user clicks on).
     * Fractional pixels are fine. Falls back to the heightmap size if no color map.
     * @param {number} px
     * @param {number} py
     * @returns {Sample}
     */
    sample_pixel(px, py) {
        const ret = wasm.terrainmap_sample_pixel(this.__wbg_ptr, px, py);
        return Sample.__wrap(ret);
    }
    /**
     * Full lookup from normalized UV.
     * @param {number} u
     * @param {number} v
     * @returns {Sample}
     */
    sample_uv(u, v) {
        const ret = wasm.terrainmap_sample_uv(this.__wbg_ptr, u, v);
        return Sample.__wrap(ret);
    }
    /**
     * Lookup from world (x, y): the telemetry-driven direction. Z is read from the map.
     * @param {number} x
     * @param {number} y
     * @returns {Sample}
     */
    sample_world(x, y) {
        const ret = wasm.terrainmap_sample_world(this.__wbg_ptr, x, y);
        return Sample.__wrap(ret);
    }
    /**
     * 0 = 8-bit gray, 1 = 16-bit (R<<8 | G), 2 = Terrain-RGB.
     * @param {number} encoding
     */
    set_height_encoding(encoding) {
        const ret = wasm.terrainmap_set_height_encoding(this.__wbg_ptr, encoding);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * @param {number} x_min
     * @param {number} x_max
     * @param {number} y_min
     * @param {number} y_max
     * @param {number} z_min
     * @param {number} z_max
     */
    set_telemetry(x_min, x_max, y_min, y_max, z_min, z_max) {
        const ret = wasm.terrainmap_set_telemetry(this.__wbg_ptr, x_min, x_max, y_min, y_max, z_min, z_max);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * (u,v) in 0..1 -> world (x,y).
     * @param {number} u
     * @param {number} v
     * @returns {Float64Array}
     */
    uv_to_world(u, v) {
        const ret = wasm.terrainmap_uv_to_world(this.__wbg_ptr, u, v);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * World (x,y) -> [u, v] (may lie outside 0..1).
     * @param {number} x
     * @param {number} y
     * @returns {Float64Array}
     */
    world_to_uv(x, y) {
        const ret = wasm.terrainmap_world_to_uv(this.__wbg_ptr, x, y);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
}
if (Symbol.dispose) TerrainMap.prototype[Symbol.dispose] = TerrainMap.prototype.free;
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg_Error_208446807d0d1e30: function(arg0, arg1) {
            const ret = Error(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg___wbindgen_throw_4c88d8bf264fd984: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            table.set(0, undefined);
            table.set(1024, undefined);
            table.set(1025, null);
            table.set(1026, true);
            table.set(1027, false);
        },
    };
    return {
        __proto__: null,
        "./terrain_xyz_bg.js": import0,
    };
}

const SampleFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_sample_free(ptr, 1));
const TerrainMapFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_terrainmap_free(ptr, 1));

function getArrayF64FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat64ArrayMemory0().subarray(ptr / 8, ptr / 8 + len);
}

let cachedFloat64ArrayMemory0 = null;
function getFloat64ArrayMemory0() {
    if (cachedFloat64ArrayMemory0 === null || cachedFloat64ArrayMemory0.byteLength === 0) {
        cachedFloat64ArrayMemory0 = new Float64Array(wasm.memory.buffer);
    }
    return cachedFloat64ArrayMemory0;
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return decodeText(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function passArray8ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 1, 1) >>> 0;
    getUint8ArrayMemory0().set(arg, ptr / 1);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function takeFromExternrefTable0(idx) {
    const value = wasm.__wbindgen_externrefs.get(idx);
    wasm.__externref_table_dealloc(idx);
    return value;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(bytes) {
    numBytesDecoded += bytes.length;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
        cachedTextDecoder.decode();
        numBytesDecoded = bytes.length;
    }
    return cachedTextDecoder.decode(bytes);
}

let WASM_VECTOR_LEN = 0;

let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
    wasmInstance = instance;
    wasm = instance.exports;
    wasmModule = module;
    cachedFloat64ArrayMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (!module.ok) {
            throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
        }

        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

let __wbg_init_promise;
async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;
    if (__wbg_init_promise === undefined) {
        __wbg_init_promise = __wbg_init_once(module_or_path);
        __wbg_init_promise.catch(() => { __wbg_init_promise = undefined; });
    }
    return __wbg_init_promise;
}

async function __wbg_init_once(module_or_path) {

    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('terrain_xyz_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
