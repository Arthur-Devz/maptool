/* tslint:disable */
/* eslint-disable */

/**
 * Result of a lookup. All fields are readable from JS (`s.x`, `s.z`, ...).
 */
export class Sample {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    b: number;
    g: number;
    r: number;
    u: number;
    v: number;
    /**
     * false when the query fell outside the map footprint (values are clamped).
     */
    valid: boolean;
    x: number;
    y: number;
    z: number;
}

export class TerrainMap {
    free(): void;
    [Symbol.dispose](): void;
    colormap_height(): number;
    colormap_width(): number;
    /**
     * Elevation at normalized UV (bilinear). Returns z_min if no heightmap is loaded.
     */
    height_at_uv(u: number, v: number): number;
    load_colormap(rgba: Uint8Array | number[], width: number, height: number): void;
    /**
     * `rgba` is the raw ImageData bytes (length = width*height*4).
     */
    load_heightmap(rgba: Uint8Array | number[], width: number, height: number): void;
    /**
     * `telemetry`: world bounds covered by the images.
     */
    constructor(x_min: number, x_max: number, y_min: number, y_max: number, z_min: number, z_max: number);
    /**
     * March a ray (e.g. a camera/sensor line of sight from telemetry) until it
     * first passes below the terrain. Direction need not be normalized.
     * `step` is in world units (try the map's meters-per-pixel).
     * Returns `undefined` in JS when nothing is hit.
     */
    raycast(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, max_dist: number, step: number): Sample | undefined;
    /**
     * Lookup from a pixel position on the COLOR map (what the user clicks on).
     * Fractional pixels are fine. Falls back to the heightmap size if no color map.
     */
    sample_pixel(px: number, py: number): Sample;
    /**
     * Full lookup from normalized UV.
     */
    sample_uv(u: number, v: number): Sample;
    /**
     * Lookup from world (x, y): the telemetry-driven direction. Z is read from the map.
     */
    sample_world(x: number, y: number): Sample;
    /**
     * 0 = 8-bit gray, 1 = 16-bit (R<<8 | G), 2 = Terrain-RGB.
     */
    set_height_encoding(encoding: number): void;
    set_telemetry(x_min: number, x_max: number, y_min: number, y_max: number, z_min: number, z_max: number): void;
    /**
     * (u,v) in 0..1 -> world (x,y).
     */
    uv_to_world(u: number, v: number): Float64Array;
    /**
     * World (x,y) -> [u, v] (may lie outside 0..1).
     */
    world_to_uv(x: number, y: number): Float64Array;
}

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_get_sample_b: (a: number) => number;
    readonly __wbg_get_sample_g: (a: number) => number;
    readonly __wbg_get_sample_r: (a: number) => number;
    readonly __wbg_get_sample_u: (a: number) => number;
    readonly __wbg_get_sample_v: (a: number) => number;
    readonly __wbg_get_sample_valid: (a: number) => number;
    readonly __wbg_get_sample_x: (a: number) => number;
    readonly __wbg_get_sample_y: (a: number) => number;
    readonly __wbg_get_sample_z: (a: number) => number;
    readonly __wbg_sample_free: (a: number, b: number) => void;
    readonly __wbg_set_sample_b: (a: number, b: number) => void;
    readonly __wbg_set_sample_g: (a: number, b: number) => void;
    readonly __wbg_set_sample_r: (a: number, b: number) => void;
    readonly __wbg_set_sample_u: (a: number, b: number) => void;
    readonly __wbg_set_sample_v: (a: number, b: number) => void;
    readonly __wbg_set_sample_valid: (a: number, b: number) => void;
    readonly __wbg_set_sample_x: (a: number, b: number) => void;
    readonly __wbg_set_sample_y: (a: number, b: number) => void;
    readonly __wbg_set_sample_z: (a: number, b: number) => void;
    readonly __wbg_terrainmap_free: (a: number, b: number) => void;
    readonly terrainmap_colormap_height: (a: number) => number;
    readonly terrainmap_colormap_width: (a: number) => number;
    readonly terrainmap_height_at_uv: (a: number, b: number, c: number) => number;
    readonly terrainmap_load_colormap: (a: number, b: number, c: number, d: number, e: number) => [number, number];
    readonly terrainmap_load_heightmap: (a: number, b: number, c: number, d: number, e: number) => [number, number];
    readonly terrainmap_new: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number];
    readonly terrainmap_raycast: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number) => number;
    readonly terrainmap_sample_pixel: (a: number, b: number, c: number) => number;
    readonly terrainmap_sample_uv: (a: number, b: number, c: number) => number;
    readonly terrainmap_sample_world: (a: number, b: number, c: number) => number;
    readonly terrainmap_set_height_encoding: (a: number, b: number) => [number, number];
    readonly terrainmap_set_telemetry: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => [number, number];
    readonly terrainmap_uv_to_world: (a: number, b: number, c: number) => [number, number];
    readonly terrainmap_world_to_uv: (a: number, b: number, c: number) => [number, number];
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
