var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// src/animation-frame-manager.ts
var WebAnimationFrameStrategy = class {
  requestAnimationFrame(callback) {
    return requestAnimationFrame(callback);
  }
  cancelAnimationFrame(id) {
    cancelAnimationFrame(id);
  }
};
var NodeAnimationFrameStrategy = class {
  constructor() {
    __publicField(this, "_lastHandleId", 0);
    __publicField(this, "_lastImmediate", null);
  }
  requestAnimationFrame(callback) {
    if (this._lastHandleId >= Number.MAX_SAFE_INTEGER) {
      this._lastHandleId = 0;
    }
    this._lastHandleId += 1;
    this._lastImmediate = setImmediate(() => {
      callback(performance.now());
    });
    return this._lastHandleId;
  }
  cancelAnimationFrame(_id) {
    if (this._lastImmediate) {
      clearImmediate(this._lastImmediate);
    }
  }
};
var AnimationFrameManager = class {
  constructor() {
    __publicField(this, "_strategy");
    this._strategy = typeof requestAnimationFrame === "function" ? new WebAnimationFrameStrategy() : new NodeAnimationFrameStrategy();
  }
  requestAnimationFrame(callback) {
    return this._strategy.requestAnimationFrame(callback);
  }
  cancelAnimationFrame(id) {
    this._strategy.cancelAnimationFrame(id);
  }
};

// src/constants.ts
var IS_BROWSER = typeof window !== "undefined" && typeof window.document !== "undefined";
var ZIP_SIGNATURE = new Uint8Array([80, 75, 3, 4]);
var LOTTIE_JSON_MANDATORY_FIELDS = ["v", "ip", "op", "layers", "fr", "w", "h"];
var PACKAGE_VERSION = "0.83.2";
var PACKAGE_NAME = "@lottiefiles/dotlottie-web";
var DEFAULT_DPR_FACTOR = 0.75;
var BYTES_PER_PIXEL = 4;

// src/core/dotlottie-player.js
var wasm;
var heap = new Array(128).fill(void 0);
heap.push(void 0, null, true, false);
function getObject(idx) {
  return heap[idx];
}
var heap_next = heap.length;
function addHeapObject(obj) {
  if (heap_next === heap.length) heap.push(heap.length + 1);
  const idx = heap_next;
  heap_next = heap[idx];
  heap[idx] = obj;
  return idx;
}
function handleError(f, args) {
  try {
    return f.apply(this, args);
  } catch (e) {
    wasm.__wbindgen_export_0(addHeapObject(e));
  }
}
var cachedTextDecoder = typeof TextDecoder !== "undefined" ? new TextDecoder("utf-8", { ignoreBOM: true, fatal: true }) : { decode: () => {
  throw Error("TextDecoder not available");
} };
if (typeof TextDecoder !== "undefined") {
  cachedTextDecoder.decode();
}
var cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
  if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
    cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
  }
  return cachedUint8ArrayMemory0;
}
function getStringFromWasm0(ptr, len) {
  ptr = ptr >>> 0;
  return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}
var WASM_VECTOR_LEN = 0;
var cachedTextEncoder = typeof TextEncoder !== "undefined" ? new TextEncoder("utf-8") : { encode: () => {
  throw Error("TextEncoder not available");
} };
var encodeString = typeof cachedTextEncoder.encodeInto === "function" ? function(arg, view) {
  return cachedTextEncoder.encodeInto(arg, view);
} : function(arg, view) {
  const buf = cachedTextEncoder.encode(arg);
  view.set(buf);
  return {
    read: arg.length,
    written: buf.length
  };
};
function passStringToWasm0(arg, malloc, realloc) {
  if (realloc === void 0) {
    const buf = cachedTextEncoder.encode(arg);
    const ptr2 = malloc(buf.length, 1) >>> 0;
    getUint8ArrayMemory0().subarray(ptr2, ptr2 + buf.length).set(buf);
    WASM_VECTOR_LEN = buf.length;
    return ptr2;
  }
  let len = arg.length;
  let ptr = malloc(len, 1) >>> 0;
  const mem = getUint8ArrayMemory0();
  let offset = 0;
  for (; offset < len; offset++) {
    const code = arg.charCodeAt(offset);
    if (code > 127) break;
    mem[ptr + offset] = code;
  }
  if (offset !== len) {
    if (offset !== 0) {
      arg = arg.slice(offset);
    }
    ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
    const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
    const ret = encodeString(arg, view);
    offset += ret.written;
    ptr = realloc(ptr, len, offset, 1) >>> 0;
  }
  WASM_VECTOR_LEN = offset;
  return ptr;
}
var cachedDataViewMemory0 = null;
function getDataViewMemory0() {
  if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || cachedDataViewMemory0.buffer.detached === void 0 && cachedDataViewMemory0.buffer !== wasm.memory.buffer) {
    cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
  }
  return cachedDataViewMemory0;
}
function dropObject(idx) {
  if (idx < 132) return;
  heap[idx] = heap_next;
  heap_next = idx;
}
function takeObject(idx) {
  const ret = getObject(idx);
  dropObject(idx);
  return ret;
}
var cachedFloat32ArrayMemory0 = null;
function getFloat32ArrayMemory0() {
  if (cachedFloat32ArrayMemory0 === null || cachedFloat32ArrayMemory0.byteLength === 0) {
    cachedFloat32ArrayMemory0 = new Float32Array(wasm.memory.buffer);
  }
  return cachedFloat32ArrayMemory0;
}
function passArrayF32ToWasm0(arg, malloc) {
  const ptr = malloc(arg.length * 4, 4) >>> 0;
  getFloat32ArrayMemory0().set(arg, ptr / 4);
  WASM_VECTOR_LEN = arg.length;
  return ptr;
}
function isLikeNone(x) {
  return x === void 0 || x === null;
}
function passArray8ToWasm0(arg, malloc) {
  const ptr = malloc(arg.length * 1, 1) >>> 0;
  getUint8ArrayMemory0().set(arg, ptr / 1);
  WASM_VECTOR_LEN = arg.length;
  return ptr;
}
function passArrayJsValueToWasm0(array, malloc) {
  const ptr = malloc(array.length * 4, 4) >>> 0;
  const mem = getDataViewMemory0();
  for (let i = 0; i < array.length; i++) {
    mem.setUint32(ptr + 4 * i, addHeapObject(array[i]), true);
  }
  WASM_VECTOR_LEN = array.length;
  return ptr;
}
function register_font(name, data) {
  const ptr0 = passStringToWasm0(name, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
  const len0 = WASM_VECTOR_LEN;
  const ptr1 = passArray8ToWasm0(data, wasm.__wbindgen_export_2);
  const len1 = WASM_VECTOR_LEN;
  const ret = wasm.register_font(ptr0, len0, ptr1, len1);
  return ret !== 0;
}
var Mode = Object.freeze({
  Forward: 0,
  "0": "Forward",
  Reverse: 1,
  "1": "Reverse",
  Bounce: 2,
  "2": "Bounce",
  ReverseBounce: 3,
  "3": "ReverseBounce"
});
var Status = Object.freeze({
  Idle: 0,
  "0": "Idle",
  Playing: 1,
  "1": "Playing",
  Paused: 2,
  "2": "Paused",
  Stopped: 3,
  "3": "Stopped",
  Tweening: 4,
  "4": "Tweening"
});
var DotLottiePlayerWasmFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((ptr) => wasm.__wbg_dotlottieplayerwasm_free(ptr >>> 0, 1));
var DotLottiePlayerWasm = class {
  __destroy_into_raw() {
    const ptr = this.__wbg_ptr;
    this.__wbg_ptr = 0;
    DotLottiePlayerWasmFinalization.unregister(this);
    return ptr;
  }
  free() {
    const ptr = this.__destroy_into_raw();
    wasm.__wbg_dotlottieplayerwasm_free(ptr, 0);
  }
  /**
   * @param {string} id
   * @returns {boolean}
   */
  clear_slot(id) {
    const ptr0 = passStringToWasm0(id, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_clear_slot(this.__wbg_ptr, ptr0, len0);
    return ret !== 0;
  }
  /**
   * @returns {string}
   */
  layout_fit() {
    let deferred1_0;
    let deferred1_1;
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      wasm.dotlottieplayerwasm_layout_fit(retptr, this.__wbg_ptr);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      deferred1_0 = r0;
      deferred1_1 = r1;
      return getStringFromWasm0(r0, r1);
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
      wasm.__wbindgen_export_1(deferred1_0, deferred1_1, 1);
    }
  }
  /**
   * @returns {number}
   */
  loop_count() {
    const ret = wasm.dotlottieplayerwasm_loop_count(this.__wbg_ptr);
    return ret >>> 0;
  }
  /**
   * Poll the next player event.  Returns `null` if the queue is empty,
   * otherwise a plain JS object with a `type` string field and optional
   * payload fields (`frameNo`, `loopCount`).
   * @returns {any}
   */
  poll_event() {
    const ret = wasm.dotlottieplayerwasm_poll_event(this.__wbg_ptr);
    return takeObject(ret);
  }
  /**
   * Reset a slot to its default value from the animation.
   * @param {string} id
   * @returns {boolean}
   */
  reset_slot(id) {
    const ptr0 = passStringToWasm0(id, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_reset_slot(this.__wbg_ptr, ptr0, len0);
    return ret !== 0;
  }
  /**
   * Set the layout.
   *
   * `fit` is one of `"contain"`, `"fill"`, `"cover"`, `"fit-width"`,
   * `"fit-height"`, `"none"`.  `align_x` / `align_y` are in [0, 1].
   * @param {string} fit
   * @param {number} align_x
   * @param {number} align_y
   * @returns {boolean}
   */
  set_layout(fit, align_x, align_y) {
    const ptr0 = passStringToWasm0(fit, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_set_layout(this.__wbg_ptr, ptr0, len0, align_x, align_y);
    return ret !== 0;
  }
  /**
   * @param {string} name
   */
  set_marker(name) {
    const ptr0 = passStringToWasm0(name, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    wasm.dotlottieplayerwasm_set_marker(this.__wbg_ptr, ptr0, len0);
  }
  /**
   * @returns {boolean}
   */
  clear_slots() {
    const ret = wasm.dotlottieplayerwasm_clear_slots(this.__wbg_ptr);
    return ret !== 0;
  }
  /**
   * @returns {boolean}
   */
  is_complete() {
    const ret = wasm.dotlottieplayerwasm_is_complete(this.__wbg_ptr);
    return ret !== 0;
  }
  /**
   * Reset all slots to their default values from the animation.
   * @returns {boolean}
   */
  reset_slots() {
    const ret = wasm.dotlottieplayerwasm_reset_slots(this.__wbg_ptr);
    return ret !== 0;
  }
  /**
   * @returns {boolean}
   */
  reset_theme() {
    const ret = wasm.dotlottieplayerwasm_reset_theme(this.__wbg_ptr);
    return ret !== 0;
  }
  /**
   * @returns {number}
   */
  segment_end() {
    const ret = wasm.dotlottieplayerwasm_segment_end(this.__wbg_ptr);
    return ret;
  }
  /**
   * @param {number} quality
   * @returns {boolean}
   */
  set_quality(quality) {
    const ret = wasm.dotlottieplayerwasm_set_quality(this.__wbg_ptr, quality);
    return ret !== 0;
  }
  /**
   * @param {number} start
   * @param {number} end
   * @returns {boolean}
   */
  set_segment(start, end) {
    const ret = wasm.dotlottieplayerwasm_set_segment(this.__wbg_ptr, start, end);
    return ret !== 0;
  }
  /**
   * @param {bigint} seed
   * @returns {boolean}
   */
  sm_set_seed(seed) {
    const ret = wasm.dotlottieplayerwasm_sm_set_seed(this.__wbg_ptr, seed);
    return ret !== 0;
  }
  /**
   * @param {string} name
   * @returns {boolean}
   */
  static unload_font(name) {
    const ptr0 = passStringToWasm0(name, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_unload_font(ptr0, len0);
    return ret !== 0;
  }
  /**
   * @returns {string | undefined}
   */
  animation_id() {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      wasm.dotlottieplayerwasm_animation_id(retptr, this.__wbg_ptr);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      let v1;
      if (r0 !== 0) {
        v1 = getStringFromWasm0(r0, r1).slice();
        wasm.__wbindgen_export_1(r0, r1 * 1, 1);
      }
      return v1;
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
  /**
   * Returns the current global audio volume multiplier.
   * @returns {number}
   */
  audio_volume() {
    const ret = wasm.dotlottieplayerwasm_audio_volume(this.__wbg_ptr);
    return ret;
  }
  /**
   * @returns {number}
   */
  background_a() {
    const ret = wasm.dotlottieplayerwasm_background_a(this.__wbg_ptr);
    return ret;
  }
  /**
   * @returns {number}
   */
  background_b() {
    const ret = wasm.dotlottieplayerwasm_background_b(this.__wbg_ptr);
    return ret;
  }
  /**
   * @returns {number}
   */
  background_g() {
    const ret = wasm.dotlottieplayerwasm_background_g(this.__wbg_ptr);
    return ret;
  }
  /**
   * @returns {number}
   */
  background_r() {
    const ret = wasm.dotlottieplayerwasm_background_r(this.__wbg_ptr);
    return ret;
  }
  clear_marker() {
    wasm.dotlottieplayerwasm_clear_marker(this.__wbg_ptr);
  }
  emit_on_loop() {
    wasm.dotlottieplayerwasm_emit_on_loop(this.__wbg_ptr);
  }
  /**
   * Get all slot IDs as a JS array.
   * @returns {any}
   */
  get_slot_ids() {
    const ret = wasm.dotlottieplayerwasm_get_slot_ids(this.__wbg_ptr);
    return takeObject(ret);
  }
  /**
   * Get the JSON value of a single slot by ID, or `undefined` if not found.
   * @param {string} id
   * @returns {string | undefined}
   */
  get_slot_str(id) {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      const ptr0 = passStringToWasm0(id, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
      const len0 = WASM_VECTOR_LEN;
      wasm.dotlottieplayerwasm_get_slot_str(retptr, this.__wbg_ptr, ptr0, len0);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      let v2;
      if (r0 !== 0) {
        v2 = getStringFromWasm0(r0, r1).slice();
        wasm.__wbindgen_export_1(r0, r1 * 1, 1);
      }
      return v2;
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
  /**
   * Returns an array of marker name strings.
   * @returns {any}
   */
  marker_names() {
    const ret = wasm.dotlottieplayerwasm_marker_names(this.__wbg_ptr);
    return takeObject(ret);
  }
  /**
   * @param {boolean} v
   */
  set_autoplay(v) {
    wasm.dotlottieplayerwasm_set_autoplay(this.__wbg_ptr, v);
  }
  /**
   * Set a single slot by ID from a JSON value string.
   * @param {string} id
   * @param {string} json
   * @returns {boolean}
   */
  set_slot_str(id, json) {
    const ptr0 = passStringToWasm0(id, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(json, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_set_slot_str(this.__wbg_ptr, ptr0, len0, ptr1, len1);
    return ret !== 0;
  }
  /**
   * @param {number} x
   * @param {number} y
   * @param {number} w
   * @param {number} h
   * @returns {boolean}
   */
  set_viewport(x, y, w, h) {
    const ret = wasm.dotlottieplayerwasm_set_viewport(this.__wbg_ptr, x, y, w, h);
    return ret !== 0;
  }
  /**
   * @returns {number}
   */
  total_frames() {
    const ret = wasm.dotlottieplayerwasm_total_frames(this.__wbg_ptr);
    return ret;
  }
  /**
   * @returns {boolean}
   */
  clear_segment() {
    const ret = wasm.dotlottieplayerwasm_clear_segment(this.__wbg_ptr);
    return ret !== 0;
  }
  /**
   * @returns {number}
   */
  current_frame() {
    const ret = wasm.dotlottieplayerwasm_current_frame(this.__wbg_ptr);
    return ret;
  }
  /**
   * Get the type string of a slot, or `undefined` if not found.
   * @param {string} id
   * @returns {string | undefined}
   */
  get_slot_type(id) {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      const ptr0 = passStringToWasm0(id, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
      const len0 = WASM_VECTOR_LEN;
      wasm.dotlottieplayerwasm_get_slot_type(retptr, this.__wbg_ptr, ptr0, len0);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      let v2;
      if (r0 !== 0) {
        v2 = getStringFromWasm0(r0, r1).slice();
        wasm.__wbindgen_export_1(r0, r1 * 1, 1);
      }
      return v2;
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
  /**
   * Get all slots as a JSON object string.
   * @returns {string}
   */
  get_slots_str() {
    let deferred1_0;
    let deferred1_1;
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      wasm.dotlottieplayerwasm_get_slots_str(retptr, this.__wbg_ptr);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      deferred1_0 = r0;
      deferred1_1 = r1;
      return getStringFromWasm0(r0, r1);
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
      wasm.__wbindgen_export_1(deferred1_0, deferred1_1, 1);
    }
  }
  /**
   * Returns the current affine transform as a flat `Float32Array`.
   * @returns {Float32Array}
   */
  get_transform() {
    const ret = wasm.dotlottieplayerwasm_get_transform(this.__wbg_ptr);
    return takeObject(ret);
  }
  /**
   * @returns {number}
   */
  segment_start() {
    const ret = wasm.dotlottieplayerwasm_segment_start(this.__wbg_ptr);
    return ret;
  }
  /**
   * Set multiple slots at once from a JSON string.
   * @param {string} json
   * @returns {boolean}
   */
  set_slots_str(json) {
    const ptr0 = passStringToWasm0(json, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_set_slots_str(this.__wbg_ptr, ptr0, len0);
    return ret !== 0;
  }
  /**
   * @param {string} id
   * @param {string} text
   * @returns {boolean}
   */
  set_text_slot(id, text) {
    const ptr0 = passStringToWasm0(id, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(text, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_set_text_slot(this.__wbg_ptr, ptr0, len0, ptr1, len1);
    return ret !== 0;
  }
  /**
   * @param {Float32Array} data
   * @returns {boolean}
   */
  set_transform(data) {
    const ptr0 = passArrayF32ToWasm0(data, wasm.__wbindgen_export_2);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_set_transform(this.__wbg_ptr, ptr0, len0);
    return ret !== 0;
  }
  /**
   * Returns all state machine inputs as a JS array of strings.
   * @returns {any}
   */
  sm_get_inputs() {
    const ret = wasm.dotlottieplayerwasm_sm_get_inputs(this.__wbg_ptr);
    return takeObject(ret);
  }
  /**
   * Poll the next state machine event.  Returns `null` if the queue is empty,
   * otherwise a JS object with a `type` field and optional payload.
   * @returns {any}
   */
  sm_poll_event() {
    const ret = wasm.dotlottieplayerwasm_sm_poll_event(this.__wbg_ptr);
    return takeObject(ret);
  }
  /**
   * @param {number} x
   * @param {number} y
   */
  sm_post_click(x, y) {
    wasm.dotlottieplayerwasm_sm_post_click(this.__wbg_ptr, x, y);
  }
  /**
   * `[width, height]` of the animation in its native coordinate space.
   * @returns {Float32Array}
   */
  animation_size() {
    const ret = wasm.dotlottieplayerwasm_animation_size(this.__wbg_ptr);
    return takeObject(ret);
  }
  /**
   * Name of the currently active marker, or `undefined` if none.
   * @returns {string | undefined}
   */
  current_marker() {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      wasm.dotlottieplayerwasm_current_marker(retptr, this.__wbg_ptr);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      let v1;
      if (r0 !== 0) {
        v1 = getStringFromWasm0(r0, r1).slice();
        wasm.__wbindgen_export_1(r0, r1 * 1, 1);
      }
      return v1;
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
  /**
   * @returns {number}
   */
  layout_align_x() {
    const ret = wasm.dotlottieplayerwasm_layout_align_x(this.__wbg_ptr);
    return ret;
  }
  /**
   * @returns {number}
   */
  layout_align_y() {
    const ret = wasm.dotlottieplayerwasm_layout_align_y(this.__wbg_ptr);
    return ret;
  }
  /**
   * Load a Lottie JSON animation.
   *
   * `setup_target` must have been called first.
   * @param {string} data
   * @returns {boolean}
   */
  load_animation(data) {
    const ptr0 = passStringToWasm0(data, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_load_animation(this.__wbg_ptr, ptr0, len0);
    return ret !== 0;
  }
  /**
   * @returns {boolean}
   */
  loop_animation() {
    const ret = wasm.dotlottieplayerwasm_loop_animation(this.__wbg_ptr);
    return ret !== 0;
  }
  /**
   * Set background colour. Pass `(0, 0, 0, 0)` to clear.
   * @param {number} r
   * @param {number} g
   * @param {number} b
   * @param {number} a
   * @returns {boolean}
   */
  set_background(r, g, b, a) {
    const ret = wasm.dotlottieplayerwasm_set_background(this.__wbg_ptr, r, g, b, a);
    return ret !== 0;
  }
  /**
   * Set a color slot (`r`, `g`, `b` in [0, 1]).
   * @param {string} id
   * @param {number} r
   * @param {number} g
   * @param {number} b
   * @returns {boolean}
   */
  set_color_slot(id, r, g, b) {
    const ptr0 = passStringToWasm0(id, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_set_color_slot(this.__wbg_ptr, ptr0, len0, r, g, b);
    return ret !== 0;
  }
  /**
   * Set an image slot from a source string (a `data:` URI, an `http(s)://`
   * URL, or a file in the package `i/` folder referenced by name).
   * @param {string} id
   * @param {string} src
   * @returns {boolean}
   */
  set_image_slot(id, src) {
    const ptr0 = passStringToWasm0(id, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(src, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_set_image_slot(this.__wbg_ptr, ptr0, len0, ptr1, len1);
    return ret !== 0;
  }
  /**
   * @param {number} n
   */
  set_loop_count(n) {
    wasm.dotlottieplayerwasm_set_loop_count(this.__wbg_ptr, n);
  }
  /**
   * @param {string} data
   * @returns {boolean}
   */
  set_theme_data(data) {
    const ptr0 = passStringToWasm0(data, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_set_theme_data(this.__wbg_ptr, ptr0, len0);
    return ret !== 0;
  }
  /**
   * @param {string} key
   */
  sm_reset_input(key) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    wasm.dotlottieplayerwasm_sm_reset_input(this.__wbg_ptr, ptr0, len0);
  }
  /**
   * Returns the animation manifest as a JSON string, or empty string if unavailable.
   * @returns {string}
   */
  manifest_string() {
    let deferred1_0;
    let deferred1_1;
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      wasm.dotlottieplayerwasm_manifest_string(retptr, this.__wbg_ptr);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      deferred1_0 = r0;
      deferred1_1 = r1;
      return getStringFromWasm0(r0, r1);
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
      wasm.__wbindgen_export_1(deferred1_0, deferred1_1, 1);
    }
  }
  /**
   * @param {string} id
   * @param {number} value
   * @returns {boolean}
   */
  set_scalar_slot(id, value) {
    const ptr0 = passStringToWasm0(id, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_set_scalar_slot(this.__wbg_ptr, ptr0, len0, value);
    return ret !== 0;
  }
  /**
   * @param {string} id
   * @param {number} x
   * @param {number} y
   * @returns {boolean}
   */
  set_vector_slot(id, x, y) {
    const ptr0 = passStringToWasm0(id, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_set_vector_slot(this.__wbg_ptr, ptr0, len0, x, y);
    return ret !== 0;
  }
  /**
   * Set up (or resize) the software rendering target.
   * @param {number} width
   * @param {number} height
   * @returns {boolean}
   */
  setup_sw_target(width, height) {
    const ret = wasm.dotlottieplayerwasm_setup_sw_target(this.__wbg_ptr, width, height);
    return ret !== 0;
  }
  /**
   * Zero-copy `Uint8Array` view into WASM linear memory.
   *
   * **Use the returned array immediately.**  Do not store the reference across
   * any call that may reallocate the buffer (e.g. `resize` / `load_animation`
   * with different dimensions).
   * @returns {Uint8Array}
   */
  get_pixel_buffer() {
    const ret = wasm.dotlottieplayerwasm_get_pixel_buffer(this.__wbg_ptr);
    return takeObject(ret);
  }
  /**
   * Set the global audio volume multiplier (clamped to [0.0, 1.0]).
   * @param {number} volume
   */
  set_audio_volume(volume) {
    wasm.dotlottieplayerwasm_set_audio_volume(this.__wbg_ptr, volume);
  }
  /**
   * Get the name of the current state.
   * @returns {string}
   */
  sm_current_state() {
    let deferred1_0;
    let deferred1_1;
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      wasm.dotlottieplayerwasm_sm_current_state(retptr, this.__wbg_ptr);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      deferred1_0 = r0;
      deferred1_1 = r1;
      return getStringFromWasm0(r0, r1);
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
      wasm.__wbindgen_export_1(deferred1_0, deferred1_1, 1);
    }
  }
  /**
   * Returns the ID of the currently active state machine, or `undefined`.
   * @returns {string | undefined}
   */
  state_machine_id() {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      wasm.dotlottieplayerwasm_state_machine_id(retptr, this.__wbg_ptr);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      let v1;
      if (r0 !== 0) {
        v1 = getStringFromWasm0(r0, r1).slice();
        wasm.__wbindgen_export_1(r0, r1 * 1, 1);
      }
      return v1;
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
  /**
   * Returns the raw JSON definition of a state machine by ID, or `undefined`.
   * @param {string} id
   * @returns {string | undefined}
   */
  get_state_machine(id) {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      const ptr0 = passStringToWasm0(id, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
      const len0 = WASM_VECTOR_LEN;
      wasm.dotlottieplayerwasm_get_state_machine(retptr, this.__wbg_ptr, ptr0, len0);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      let v2;
      if (r0 !== 0) {
        v2 = getStringFromWasm0(r0, r1).slice();
        wasm.__wbindgen_export_1(r0, r1 * 1, 1);
      }
      return v2;
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
  /**
   * @param {string} id
   * @param {number} x
   * @param {number} y
   * @returns {boolean}
   */
  set_position_slot(id, x, y) {
    const ptr0 = passStringToWasm0(id, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_set_position_slot(this.__wbg_ptr, ptr0, len0, x, y);
    return ret !== 0;
  }
  /**
   * @returns {number}
   */
  current_loop_count() {
    const ret = wasm.dotlottieplayerwasm_current_loop_count(this.__wbg_ptr);
    return ret >>> 0;
  }
  /**
   * Set a resolver for assets outside the dotLottie container (remote URLs,
   * external paths). Called synchronously with the asset `src` when ThorVG
   * first needs it; return a `Uint8Array` with the bytes, or `null`/`undefined`
   * to skip. Takes effect on the next load. Pass `null` to clear the resolver.
   * @param {Function | null} [resolver]
   */
  set_asset_resolver(resolver) {
    wasm.dotlottieplayerwasm_set_asset_resolver(this.__wbg_ptr, isLikeNone(resolver) ? 0 : addHeapObject(resolver));
  }
  /**
   * Returns the framework setup listeners as a JS array of strings.
   * @returns {any}
   */
  sm_framework_setup() {
    const ret = wasm.dotlottieplayerwasm_sm_framework_setup(this.__wbg_ptr);
    return takeObject(ret);
  }
  /**
   * @param {number} x
   * @param {number} y
   */
  sm_post_pointer_up(x, y) {
    wasm.dotlottieplayerwasm_sm_post_pointer_up(this.__wbg_ptr, x, y);
  }
  /**
   * Load a state machine from a JSON definition string.  Returns `true` on
   * success.  The engine is kept alive inside the player and interacted
   * with via the `sm_*` methods.
   * @param {string} definition
   * @returns {boolean}
   */
  state_machine_load(definition) {
    const ptr0 = passStringToWasm0(definition, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_state_machine_load(this.__wbg_ptr, ptr0, len0);
    return ret !== 0;
  }
  /**
   * Load a .lottie archive from raw bytes.
   *
   * `setup_target` must have been called first.
   * @param {Uint8Array} data
   * @returns {boolean}
   */
  load_dotlottie_data(data) {
    const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_export_2);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_load_dotlottie_data(this.__wbg_ptr, ptr0, len0);
    return ret !== 0;
  }
  /**
   * @param {string} key
   * @returns {string | undefined}
   */
  sm_get_string_input(key) {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      const ptr0 = passStringToWasm0(key, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
      const len0 = WASM_VECTOR_LEN;
      wasm.dotlottieplayerwasm_sm_get_string_input(retptr, this.__wbg_ptr, ptr0, len0);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      let v2;
      if (r0 !== 0) {
        v2 = getStringFromWasm0(r0, r1).slice();
        wasm.__wbindgen_export_1(r0, r1 * 1, 1);
      }
      return v2;
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
  /**
   * @param {string} key
   * @param {string} value
   * @returns {boolean}
   */
  sm_set_string_input(key, value) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(value, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_sm_set_string_input(this.__wbg_ptr, ptr0, len0, ptr1, len1);
    return ret !== 0;
  }
  /**
   * Set a bezier path slot. Arrays are flat `[x0, y0, x1, y1, ...]`;
   * tangents are relative to their vertex and default to zero when omitted.
   * @param {string} id
   * @param {Float32Array} vertices
   * @param {boolean} closed
   * @param {Float32Array | null} [in_tangents]
   * @param {Float32Array | null} [out_tangents]
   * @returns {boolean}
   */
  set_bezier_path_slot(id, vertices, closed, in_tangents, out_tangents) {
    const ptr0 = passStringToWasm0(id, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passArrayF32ToWasm0(vertices, wasm.__wbindgen_export_2);
    const len1 = WASM_VECTOR_LEN;
    var ptr2 = isLikeNone(in_tangents) ? 0 : passArrayF32ToWasm0(in_tangents, wasm.__wbindgen_export_2);
    var len2 = WASM_VECTOR_LEN;
    var ptr3 = isLikeNone(out_tangents) ? 0 : passArrayF32ToWasm0(out_tangents, wasm.__wbindgen_export_2);
    var len3 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_set_bezier_path_slot(this.__wbg_ptr, ptr0, len0, ptr1, len1, closed, ptr2, len2, ptr3, len3);
    return ret !== 0;
  }
  /**
   * @param {string} key
   * @returns {boolean | undefined}
   */
  sm_get_boolean_input(key) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_sm_get_boolean_input(this.__wbg_ptr, ptr0, len0);
    return ret === 16777215 ? void 0 : ret !== 0;
  }
  /**
   * @param {string} key
   * @returns {number | undefined}
   */
  sm_get_numeric_input(key) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_sm_get_numeric_input(this.__wbg_ptr, ptr0, len0);
    return ret === 4294967297 ? void 0 : ret;
  }
  /**
   * @param {number} x
   * @param {number} y
   */
  sm_post_pointer_down(x, y) {
    wasm.dotlottieplayerwasm_sm_post_pointer_down(this.__wbg_ptr, x, y);
  }
  /**
   * @param {number} x
   * @param {number} y
   */
  sm_post_pointer_exit(x, y) {
    wasm.dotlottieplayerwasm_sm_post_pointer_exit(this.__wbg_ptr, x, y);
  }
  /**
   * @param {number} x
   * @param {number} y
   */
  sm_post_pointer_move(x, y) {
    wasm.dotlottieplayerwasm_sm_post_pointer_move(this.__wbg_ptr, x, y);
  }
  /**
   * @param {string} key
   * @param {boolean} value
   * @returns {boolean}
   */
  sm_set_boolean_input(key, value) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_sm_set_boolean_input(this.__wbg_ptr, ptr0, len0, value);
    return ret !== 0;
  }
  /**
   * @param {string} key
   * @param {number} value
   * @returns {boolean}
   */
  sm_set_numeric_input(key, value) {
    const ptr0 = passStringToWasm0(key, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_sm_set_numeric_input(this.__wbg_ptr, ptr0, len0, value);
    return ret !== 0;
  }
  /**
   * Unload the active state machine.
   */
  state_machine_unload() {
    wasm.dotlottieplayerwasm_state_machine_unload(this.__wbg_ptr);
  }
  /**
   * @param {number} x
   * @param {number} y
   */
  sm_post_pointer_enter(x, y) {
    wasm.dotlottieplayerwasm_sm_post_pointer_enter(this.__wbg_ptr, x, y);
  }
  /**
   * Load an animation from an already-loaded .lottie archive by its ID.
   *
   * `setup_target` must have been called first.
   * @param {string} id
   * @returns {boolean}
   */
  load_animation_from_id(id) {
    const ptr0 = passStringToWasm0(id, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_load_animation_from_id(this.__wbg_ptr, ptr0, len0);
    return ret !== 0;
  }
  /**
   * Poll the next state machine internal event.  Returns `null` if the
   * queue is empty, otherwise a JS object `{ type: "Message", message }`.
   * @returns {any}
   */
  sm_poll_internal_event() {
    const ret = wasm.dotlottieplayerwasm_sm_poll_internal_event(this.__wbg_ptr);
    return takeObject(ret);
  }
  /**
   * @returns {boolean}
   */
  use_frame_interpolation() {
    const ret = wasm.dotlottieplayerwasm_use_frame_interpolation(this.__wbg_ptr);
    return ret !== 0;
  }
  reset_current_loop_count() {
    wasm.dotlottieplayerwasm_reset_current_loop_count(this.__wbg_ptr);
  }
  /**
   * Override the current state.
   * @param {string} state
   * @param {boolean} immediate
   * @returns {boolean}
   */
  sm_override_current_state(state, immediate) {
    const ptr0 = passStringToWasm0(state, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_sm_override_current_state(this.__wbg_ptr, ptr0, len0, immediate);
    return ret !== 0;
  }
  /**
   * Load a state machine from a .lottie archive by state-machine ID.
   * @param {string} id
   * @returns {boolean}
   */
  state_machine_load_from_id(id) {
    const ptr0 = passStringToWasm0(id, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_state_machine_load_from_id(this.__wbg_ptr, ptr0, len0);
    return ret !== 0;
  }
  /**
   * @param {boolean} v
   */
  set_use_frame_interpolation(v) {
    wasm.dotlottieplayerwasm_set_use_frame_interpolation(this.__wbg_ptr, v);
  }
  constructor() {
    const ret = wasm.dotlottieplayerwasm_new();
    this.__wbg_ptr = ret >>> 0;
    DotLottiePlayerWasmFinalization.register(this, this.__wbg_ptr, this);
    return this;
  }
  /**
   * @returns {Mode}
   */
  mode() {
    const ret = wasm.dotlottieplayerwasm_mode(this.__wbg_ptr);
    return ret;
  }
  /**
   * @returns {boolean}
   */
  play() {
    const ret = wasm.dotlottieplayerwasm_play(this.__wbg_ptr);
    return ret !== 0;
  }
  /**
   * @returns {boolean}
   */
  stop() {
    const ret = wasm.dotlottieplayerwasm_stop(this.__wbg_ptr);
    return ret !== 0;
  }
  /**
   * Advance the animation by `dt` milliseconds and render if the frame changed.
   * Call once per `requestAnimationFrame`, passing the frame delta in milliseconds.
   * @param {number} dt
   * @returns {boolean}
   */
  tick(dt) {
    const ret = wasm.dotlottieplayerwasm_tick(this.__wbg_ptr, dt);
    return ret !== 0;
  }
  /**
   * @returns {boolean}
   */
  pause() {
    const ret = wasm.dotlottieplayerwasm_pause(this.__wbg_ptr);
    return ret !== 0;
  }
  /**
   * @returns {number}
   */
  speed() {
    const ret = wasm.dotlottieplayerwasm_speed(this.__wbg_ptr);
    return ret;
  }
  /**
   * @returns {number}
   */
  width() {
    const ret = wasm.dotlottieplayerwasm_width(this.__wbg_ptr);
    return ret >>> 0;
  }
  /**
   * @returns {number}
   */
  height() {
    const ret = wasm.dotlottieplayerwasm_height(this.__wbg_ptr);
    return ret >>> 0;
  }
  /**
   * Render the current frame without advancing time.
   * @returns {boolean}
   */
  render() {
    const ret = wasm.dotlottieplayerwasm_render(this.__wbg_ptr);
    return ret !== 0;
  }
  /**
   * @returns {Status}
   */
  status() {
    const ret = wasm.dotlottieplayerwasm_status(this.__wbg_ptr);
    return ret;
  }
  /**
   * Returns an array of `{ name, start, end }` objects.
   * @returns {any}
   */
  markers() {
    const ret = wasm.dotlottieplayerwasm_markers(this.__wbg_ptr);
    return takeObject(ret);
  }
  /**
   * Fire a named event into the state machine.
   * @param {string} event
   * @returns {boolean}
   */
  sm_fire(event) {
    const ptr0 = passStringToWasm0(event, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_sm_fire(this.__wbg_ptr, ptr0, len0);
    return ret !== 0;
  }
  /**
   * Stop the state machine.
   * @returns {boolean}
   */
  sm_stop() {
    const ret = wasm.dotlottieplayerwasm_sm_stop(this.__wbg_ptr);
    return ret !== 0;
  }
  /**
   * Advance the state machine by `dt` milliseconds and render if the frame changed.
   * Returns `true` when a new frame was rendered, `false` otherwise.
   * @param {number} dt
   * @returns {boolean}
   */
  sm_tick(dt) {
    const ret = wasm.dotlottieplayerwasm_sm_tick(this.__wbg_ptr, dt);
    return ret !== 0;
  }
  /**
   * @returns {boolean}
   */
  autoplay() {
    const ret = wasm.dotlottieplayerwasm_autoplay(this.__wbg_ptr);
    return ret !== 0;
  }
  /**
   * @returns {number}
   */
  duration() {
    const ret = wasm.dotlottieplayerwasm_duration(this.__wbg_ptr);
    return ret;
  }
  /**
   * @param {boolean} v
   */
  set_loop(v) {
    wasm.dotlottieplayerwasm_set_loop(this.__wbg_ptr, v);
  }
  /**
   * @param {Mode} mode
   */
  set_mode(mode) {
    wasm.dotlottieplayerwasm_set_mode(this.__wbg_ptr, mode);
  }
  /**
   * Start the state machine with an open-URL policy.
   * @param {boolean} require_user_interaction
   * @param {any[]} whitelist
   * @returns {boolean}
   */
  sm_start(require_user_interaction, whitelist) {
    const ptr0 = passArrayJsValueToWasm0(whitelist, wasm.__wbindgen_export_2);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_sm_start(this.__wbg_ptr, require_user_interaction, ptr0, len0);
    return ret !== 0;
  }
  /**
   * @returns {string | undefined}
   */
  theme_id() {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      wasm.dotlottieplayerwasm_theme_id(retptr, this.__wbg_ptr);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      let v1;
      if (r0 !== 0) {
        v1 = getStringFromWasm0(r0, r1).slice();
        wasm.__wbindgen_export_1(r0, r1 * 1, 1);
      }
      return v1;
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
  /**
   * @param {string} name
   * @param {Uint8Array} data
   * @returns {boolean}
   */
  load_font(name, data) {
    const ptr0 = passStringToWasm0(name, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passArray8ToWasm0(data, wasm.__wbindgen_export_2);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_load_font(this.__wbg_ptr, ptr0, len0, ptr1, len1);
    return ret !== 0;
  }
  /**
   * @param {number} no
   * @returns {boolean}
   */
  set_frame(no) {
    const ret = wasm.dotlottieplayerwasm_set_frame(this.__wbg_ptr, no);
    return ret !== 0;
  }
  /**
   * @param {number} speed
   */
  set_speed(speed) {
    wasm.dotlottieplayerwasm_set_speed(this.__wbg_ptr, speed);
  }
  /**
   * @param {string} id
   * @returns {boolean}
   */
  set_theme(id) {
    const ptr0 = passStringToWasm0(id, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.dotlottieplayerwasm_set_theme(this.__wbg_ptr, ptr0, len0);
    return ret !== 0;
  }
  /**
   * Get the current status of the state machine as a string.
   * @returns {string}
   */
  sm_status() {
    let deferred1_0;
    let deferred1_1;
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      wasm.dotlottieplayerwasm_sm_status(retptr, this.__wbg_ptr);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      deferred1_0 = r0;
      deferred1_1 = r1;
      return getStringFromWasm0(r0, r1);
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
      wasm.__wbindgen_export_1(deferred1_0, deferred1_1, 1);
    }
  }
};
async function __wbg_load(module, imports) {
  if (typeof Response === "function" && module instanceof Response) {
    if (typeof WebAssembly.instantiateStreaming === "function") {
      try {
        return await WebAssembly.instantiateStreaming(module, imports);
      } catch (e) {
        if (module.headers.get("Content-Type") != "application/wasm") {
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);
        } else {
          throw e;
        }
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
}
function __wbg_get_imports() {
  const imports = {};
  imports.wbg = {};
  imports.wbg.__wbg_buffer_609cc3eee51ed158 = function(arg0) {
    const ret = getObject(arg0).buffer;
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_call_7cccdd69e0791ae2 = function() {
    return handleError(function(arg0, arg1, arg2) {
      const ret = getObject(arg0).call(getObject(arg1), getObject(arg2));
      return addHeapObject(ret);
    }, arguments);
  };
  imports.wbg.__wbg_error_7534b8e9a36f1ab4 = function(arg0, arg1) {
    let deferred0_0;
    let deferred0_1;
    try {
      deferred0_0 = arg0;
      deferred0_1 = arg1;
      console.error(getStringFromWasm0(arg0, arg1));
    } finally {
      wasm.__wbindgen_export_1(deferred0_0, deferred0_1, 1);
    }
  };
  imports.wbg.__wbg_length_a446193dc22c12f8 = function(arg0) {
    const ret = getObject(arg0).length;
    return ret;
  };
  imports.wbg.__wbg_new_405e22f390576ce2 = function() {
    const ret = new Object();
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_new_78feb108b6472713 = function() {
    const ret = new Array();
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_new_8a6f238a6ece86ea = function() {
    const ret = new Error();
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_new_a12002a7f91c75be = function(arg0) {
    const ret = new Uint8Array(getObject(arg0));
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_newwithbyteoffsetandlength_d97e637ebe145a9a = function(arg0, arg1, arg2) {
    const ret = new Uint8Array(getObject(arg0), arg1 >>> 0, arg2 >>> 0);
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_newwithlength_5a5efe313cfd59f1 = function(arg0) {
    const ret = new Float32Array(arg0 >>> 0);
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_push_737cfc8c1432c2c6 = function(arg0, arg1) {
    const ret = getObject(arg0).push(getObject(arg1));
    return ret;
  };
  imports.wbg.__wbg_set_65595bdd868b3009 = function(arg0, arg1, arg2) {
    getObject(arg0).set(getObject(arg1), arg2 >>> 0);
  };
  imports.wbg.__wbg_set_bb8cecf6a62b9f46 = function() {
    return handleError(function(arg0, arg1, arg2) {
      const ret = Reflect.set(getObject(arg0), getObject(arg1), getObject(arg2));
      return ret;
    }, arguments);
  };
  imports.wbg.__wbg_setindex_4e73afdcd9bb95cd = function(arg0, arg1, arg2) {
    getObject(arg0)[arg1 >>> 0] = arg2;
  };
  imports.wbg.__wbg_stack_0ed75d68575b0f3c = function(arg0, arg1) {
    const ret = getObject(arg1).stack;
    const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export_2, wasm.__wbindgen_export_3);
    const len1 = WASM_VECTOR_LEN;
    getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
    getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
  };
  imports.wbg.__wbindgen_is_null = function(arg0) {
    const ret = getObject(arg0) === null;
    return ret;
  };
  imports.wbg.__wbindgen_is_undefined = function(arg0) {
    const ret = getObject(arg0) === void 0;
    return ret;
  };
  imports.wbg.__wbindgen_memory = function() {
    const ret = wasm.memory;
    return addHeapObject(ret);
  };
  imports.wbg.__wbindgen_number_new = function(arg0) {
    const ret = arg0;
    return addHeapObject(ret);
  };
  imports.wbg.__wbindgen_object_drop_ref = function(arg0) {
    takeObject(arg0);
  };
  imports.wbg.__wbindgen_string_new = function(arg0, arg1) {
    const ret = getStringFromWasm0(arg0, arg1);
    return addHeapObject(ret);
  };
  imports.wbg.__wbindgen_throw = function(arg0, arg1) {
    throw new Error(getStringFromWasm0(arg0, arg1));
  };
  return imports;
}
function __wbg_init_memory(imports, memory) {
}
function __wbg_finalize_init(instance, module) {
  wasm = instance.exports;
  __wbg_init.__wbindgen_wasm_module = module;
  cachedDataViewMemory0 = null;
  cachedFloat32ArrayMemory0 = null;
  cachedUint8ArrayMemory0 = null;
  return wasm;
}
async function __wbg_init(module_or_path) {
  if (wasm !== void 0) return wasm;
  if (typeof module_or_path !== "undefined") {
    if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
      ({ module_or_path } = module_or_path);
    } else {
      console.warn("using deprecated parameters for the initialization function; pass a single object instead");
    }
  }
  if (typeof module_or_path === "undefined") {
    throw new Error("WASM module URL must be provided via DotLottieWasmLoader or setWasmUrl().");
  }
  const imports = __wbg_get_imports();
  if (typeof module_or_path === "string" || typeof Request === "function" && module_or_path instanceof Request || typeof URL === "function" && module_or_path instanceof URL) {
    module_or_path = fetch(module_or_path);
  }
  __wbg_init_memory(imports);
  const { instance, module } = await __wbg_load(await module_or_path, imports);
  return __wbg_finalize_init(instance, module);
}
var dotlottie_player_default = __wbg_init;

// src/event-manager.ts
var EventManager = class {
  constructor() {
    __publicField(this, "_eventListeners", /* @__PURE__ */ new Map());
  }
  addEventListener(type, listener) {
    let listeners = this._eventListeners.get(type);
    if (!listeners) {
      listeners = /* @__PURE__ */ new Set();
      this._eventListeners.set(type, listeners);
    }
    listeners.add(listener);
  }
  removeEventListener(type, listener) {
    const listeners = this._eventListeners.get(type);
    if (!listeners) return;
    if (listener) {
      listeners.delete(listener);
      if (listeners.size === 0) {
        this._eventListeners.delete(type);
      }
    } else {
      this._eventListeners.delete(type);
    }
  }
  dispatch(event) {
    const listeners = this._eventListeners.get(event.type);
    listeners?.forEach((listener) => listener(event));
  }
  removeAllEventListeners() {
    this._eventListeners.clear();
  }
};

// src/offscreen-observer.ts
var _OffscreenObserver = class _OffscreenObserver {
  static _initializeObserver() {
    if (_OffscreenObserver._observer) return;
    const intersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        const instance = _OffscreenObserver._observedCanvases.get(entry.target);
        if (instance) {
          if (entry.isIntersecting) {
            instance.unfreeze();
          } else {
            instance.freeze();
          }
        }
      });
    };
    _OffscreenObserver._observer = new IntersectionObserver(intersectionObserverCallback, {
      threshold: 0
    });
  }
  static observe(canvas, dotLottieInstance) {
    _OffscreenObserver._initializeObserver();
    if (_OffscreenObserver._observedCanvases.has(canvas)) return;
    _OffscreenObserver._observedCanvases.set(canvas, dotLottieInstance);
    _OffscreenObserver._observer?.observe(canvas);
  }
  static unobserve(canvas) {
    _OffscreenObserver._observer?.unobserve(canvas);
    _OffscreenObserver._observedCanvases.delete(canvas);
    if (_OffscreenObserver._observedCanvases.size === 0) {
      _OffscreenObserver._observer?.disconnect();
      _OffscreenObserver._observer = null;
    }
  }
};
__publicField(_OffscreenObserver, "_observer", null);
__publicField(_OffscreenObserver, "_observedCanvases", /* @__PURE__ */ new Map());
var OffscreenObserver = _OffscreenObserver;

// src/resize-observer.ts
var RESIZE_DEBOUNCE_TIME = 100;
var _CanvasResizeObserver = class _CanvasResizeObserver {
  static _initializeObserver() {
    if (_CanvasResizeObserver._observer) return;
    const resizeHandler = (entries) => {
      entries.forEach((entry) => {
        const element = _CanvasResizeObserver._observedCanvases.get(entry.target);
        if (!element) return;
        const [dotLottieInstance, timeout] = element;
        clearTimeout(timeout);
        const newTimeout = setTimeout(() => {
          dotLottieInstance.resize();
        }, RESIZE_DEBOUNCE_TIME);
        _CanvasResizeObserver._observedCanvases.set(entry.target, [dotLottieInstance, newTimeout]);
      });
    };
    _CanvasResizeObserver._observer = new ResizeObserver(resizeHandler);
  }
  static observe(canvas, dotLottieInstance) {
    _CanvasResizeObserver._initializeObserver();
    if (_CanvasResizeObserver._observedCanvases.has(canvas)) return;
    _CanvasResizeObserver._observedCanvases.set(canvas, [dotLottieInstance, 0]);
    _CanvasResizeObserver._observer?.observe(canvas);
  }
  static unobserve(canvas) {
    const element = _CanvasResizeObserver._observedCanvases.get(canvas);
    if (element) {
      const timeoutId = element[1];
      if (timeoutId) clearTimeout(timeoutId);
    }
    _CanvasResizeObserver._observer?.unobserve(canvas);
    _CanvasResizeObserver._observedCanvases.delete(canvas);
    if (!_CanvasResizeObserver._observedCanvases.size && _CanvasResizeObserver._observer) {
      _CanvasResizeObserver._observer.disconnect();
      _CanvasResizeObserver._observer = null;
    }
  }
};
__publicField(_CanvasResizeObserver, "_observer", null);
__publicField(_CanvasResizeObserver, "_observedCanvases", /* @__PURE__ */ new Map());
var CanvasResizeObserver = _CanvasResizeObserver;

// src/utils.ts
function isHexColor(color) {
  return /^#([\da-f]{6}|[\da-f]{8})$/iu.test(color);
}
function hexStringToRGBAFloats(colorHex) {
  if (!isHexColor(colorHex)) {
    return [0, 0, 0, 0];
  }
  let hex = colorHex.replace("#", "");
  hex = hex.length === 6 ? `${hex}ff` : hex;
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;
  const a = parseInt(hex.slice(6, 8), 16) / 255;
  return [r, g, b, a];
}
function isDotLottie(fileData) {
  if (fileData.byteLength < 4) {
    return false;
  }
  const fileSignature = new Uint8Array(fileData.slice(0, ZIP_SIGNATURE.byteLength));
  for (let i = 0; i < ZIP_SIGNATURE.length; i += 1) {
    if (ZIP_SIGNATURE[i] !== fileSignature[i]) {
      return false;
    }
  }
  return true;
}
function isLottieJSON(json) {
  return LOTTIE_JSON_MANDATORY_FIELDS.every((field) => Object.hasOwn(json, field));
}
function isLottie(fileData) {
  if (typeof fileData === "string") {
    return /^\s*\{/u.test(fileData) && /\}\s*$/u.test(fileData);
  }
  return isLottieJSON(fileData);
}
function getDefaultDPR() {
  const dpr = IS_BROWSER ? window.devicePixelRatio : 1;
  return 1 + (dpr - 1) * DEFAULT_DPR_FACTOR;
}
function isElementInViewport(element) {
  if (typeof element.checkVisibility === "function" && !element.checkVisibility()) {
    return false;
  }
  const rect = element.getBoundingClientRect();
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  const viewportWidth = window.innerWidth || document.documentElement.clientWidth;
  return !(rect.bottom < 0 || rect.top > viewportHeight || rect.right < 0 || rect.left > viewportWidth);
}
function getPointerPosition(event) {
  const canvas = event.target;
  if (canvas instanceof HTMLCanvasElement) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0 || canvas.width === 0 || canvas.height === 0) {
      return null;
    }
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;
    if (!Number.isFinite(x) || !Number.isFinite(y) || Number.isNaN(x) || Number.isNaN(y)) {
      return null;
    }
    return { x, y };
  }
  return null;
}
function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error ?? new Error("Failed to read image slot source"));
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(blob);
  });
}
async function resolveImageSlotSrc(src) {
  if (!/^https?:\/\//i.test(src)) {
    return src;
  }
  const response = await fetch(src);
  if (!response.ok) {
    throw new Error(`Failed to fetch image slot source from URL: ${src}. ${response.status}: ${response.statusText}`);
  }
  return blobToDataUrl(await response.blob());
}
function handleOpenUrl(message) {
  const content = message.replace("OpenUrl: ", "");
  const targetSeparatorIndex = content.indexOf(" | Target: ");
  let urlToOpen;
  let target;
  if (targetSeparatorIndex === -1) {
    urlToOpen = content;
    target = "_blank";
  } else {
    urlToOpen = content.substring(0, targetSeparatorIndex);
    target = content.substring(targetSeparatorIndex + " | Target: ".length);
  }
  window.open(urlToOpen, target);
}

// src/wasm-loader.ts
function createWasmLoader(initFn, primaryUrl, backupUrl) {
  let initPromise = null;
  let wasmUrl = primaryUrl;
  let fallbackUrl = backupUrl;
  async function initFromUrl(url) {
    await initFn({ module_or_path: url });
  }
  async function initFromBytes(url) {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`fetch ${url} responded with ${response.status} ${response.statusText}`);
    }
    const buffer = await response.arrayBuffer();
    await initFn({ module_or_path: buffer });
  }
  async function attempt(load, url) {
    try {
      await load(url);
      return null;
    } catch (err) {
      return err;
    }
  }
  return {
    load() {
      if (!initPromise) {
        const primary = wasmUrl;
        let thisAttempt = null;
        thisAttempt = (async () => {
          const primaryError = await attempt(initFromUrl, primary);
          if (!primaryError) return;
          console.warn(`Primary WASM load failed from ${primary}: ${primaryError.message}`);
          let backupError = null;
          if (fallbackUrl !== null) {
            console.warn(`Attempting to load WASM from backup URL: ${fallbackUrl}`);
            backupError = await attempt(initFromUrl, fallbackUrl);
            if (!backupError) return;
            console.warn(`Backup WASM load failed from ${fallbackUrl}: ${backupError.message}`);
          }
          console.warn("Retrying WASM load with buffered instantiation");
          let bufferedError = await attempt(initFromBytes, primary);
          if (!bufferedError) return;
          console.warn(`Buffered WASM load from ${primary} failed: ${bufferedError.message}`);
          if (fallbackUrl !== null) {
            bufferedError = await attempt(initFromBytes, fallbackUrl);
            if (!bufferedError) return;
          }
          console.error(`Primary WASM URL failed: ${primaryError.message}`);
          if (backupError) {
            console.error(`Backup WASM URL failed: ${backupError.message}`);
          }
          console.error(`Buffered fallback failed: ${bufferedError.message}`);
          if (initPromise === thisAttempt) {
            initPromise = null;
          }
          throw new Error("WASM loading failed from all sources.");
        })();
        initPromise = thisAttempt;
      }
      return initPromise;
    },
    setWasmUrl(url) {
      if (typeof url !== "string" || url.trim() === "") {
        throw new TypeError("setWasmUrl() expects a non-empty URL string");
      }
      fallbackUrl = null;
      if (url === wasmUrl) return;
      wasmUrl = url;
      initPromise = null;
    }
  };
}

// src/dotlottie.ts
var dotLottieWasmLoaderSingleton = null;
function dotLottieWasmLoader() {
  dotLottieWasmLoaderSingleton ?? (dotLottieWasmLoaderSingleton = createWasmLoader(
    dotlottie_player_default,
    `https://cdn.jsdelivr.net/npm/${PACKAGE_NAME}@${PACKAGE_VERSION}/dist/dotlottie-player.wasm`,
    `https://unpkg.com/${PACKAGE_NAME}@${PACKAGE_VERSION}/dist/dotlottie-player.wasm`
  ));
  return dotLottieWasmLoaderSingleton;
}
var modeToCore = (mode) => {
  switch (mode) {
    case "reverse":
      return Mode.Reverse;
    case "bounce":
      return Mode.Bounce;
    case "reverse-bounce":
      return Mode.ReverseBounce;
    default:
      return Mode.Forward;
  }
};
var coreToMode = (mode) => {
  switch (mode) {
    case Mode.Reverse:
      return "reverse";
    case Mode.Bounce:
      return "bounce";
    case Mode.ReverseBounce:
      return "reverse-bounce";
    default:
      return "forward";
  }
};
var fitToString = (fit) => {
  switch (fit) {
    case "contain":
      return "contain";
    case "cover":
      return "cover";
    case "fill":
      return "fill";
    case "fit-height":
      return "fit-height";
    case "fit-width":
      return "fit-width";
    case "none":
      return "none";
    default:
      return "contain";
  }
};
var DotLottie = class {
  /**
   * Creates a new DotLottie player instance for rendering Lottie animations.
   * Initializes the WASM module, event system, and loads animation if src or data is provided in config.
   * @param config - Configuration object specifying animation source, playback settings, and rendering options
   */
  constructor(config) {
    __publicField(this, "_canvas", null);
    __publicField(this, "_pendingLoad", null);
    __publicField(this, "_srcFetchAbort", null);
    __publicField(this, "_context", null);
    __publicField(this, "_eventManager");
    __publicField(this, "_animationFrameId", null);
    __publicField(this, "_frameManager");
    __publicField(this, "_boundAnimationLoop");
    __publicField(this, "_dotLottieCore", null);
    __publicField(this, "_stateMachineId", "");
    __publicField(this, "_themeId", "");
    __publicField(this, "_animationId", "");
    __publicField(this, "_stateMachineConfig", null);
    __publicField(this, "_isStateMachineRunning", false);
    __publicField(this, "_renderConfig", {});
    __publicField(this, "_isFrozen", false);
    __publicField(this, "_backgroundColor", null);
    __publicField(this, "_volume", 1);
    __publicField(this, "_lastFrameTime", null);
    // Bound event listeners for state machine
    __publicField(this, "_boundOnClick", null);
    __publicField(this, "_boundOnPointerUp", null);
    __publicField(this, "_boundOnPointerDown", null);
    __publicField(this, "_boundOnPointerMove", null);
    __publicField(this, "_boundOnPointerEnter", null);
    __publicField(this, "_boundOnPointerLeave", null);
    __publicField(this, "_bufferMismatchCount", 0);
    __publicField(this, "_lastExpectedBufferSize", 0);
    __publicField(this, "_cachedImageData", null);
    __publicField(this, "_cachedImageDataBuffer", null);
    __publicField(this, "_cachedImageDataByteOffset", 0);
    __publicField(this, "_marker", "");
    __publicField(this, "_segment", null);
    this._canvas = config.canvas ?? null;
    this._eventManager = new EventManager();
    this._frameManager = new AnimationFrameManager();
    this._boundAnimationLoop = this._animationLoop.bind(this);
    this._renderConfig = {
      ...config.renderConfig,
      devicePixelRatio: config.renderConfig?.devicePixelRatio || getDefaultDPR(),
      // freezeOnOffscreen is true by default to prevent unnecessary rendering when the canvas is offscreen
      freezeOnOffscreen: config.renderConfig?.freezeOnOffscreen ?? true
    };
    if (config.volume !== void 0) this.setVolume(config.volume);
    let srcPrefetch = null;
    if (config.src && !config.data) {
      this._srcFetchAbort = new AbortController();
      srcPrefetch = this._fetchData(config.src, this._srcFetchAbort.signal);
      srcPrefetch.catch(() => {
      });
    }
    this._initWasm().then(() => {
      this._dotLottieCore = this._createCore();
      this._dotLottieCore.set_autoplay(config.autoplay ?? false);
      this._dotLottieCore.set_loop(config.loop ?? false);
      this._dotLottieCore.set_loop_count(config.loopCount ?? 0);
      this._dotLottieCore.set_mode(modeToCore(config.mode ?? "forward"));
      this._dotLottieCore.set_speed(config.speed ?? 1);
      this._dotLottieCore.set_use_frame_interpolation(config.useFrameInterpolation ?? true);
      if (config.segment && config.segment.length === 2) {
        this._segment = [config.segment[0], config.segment[1]];
        this._dotLottieCore.set_segment(this._segment[0], this._segment[1]);
      }
      this._marker = config.marker ?? "";
      if (this._marker) {
        this._dotLottieCore.set_marker(this._marker);
      }
      this._dotLottieCore.set_layout(
        config.layout?.fit ?? "contain",
        config.layout?.align?.[0] ?? 0.5,
        config.layout?.align?.[1] ?? 0.5
      );
      this._applyAssetResolver(config.assetResolver ?? null);
      this._stateMachineId = config.stateMachineId ?? "";
      this._themeId = config.themeId ?? "";
      this._animationId = config.animationId ?? "";
      this._stateMachineConfig = config.stateMachineConfig ?? null;
      this._onCoreCreated();
      this._eventManager.dispatch({ type: "ready" });
      if (config.data) {
        if (this._canvas) {
          this._loadFromData(config.data);
        } else {
          this._pendingLoad = { data: config.data };
        }
      } else if (config.src) {
        if (this._canvas) {
          this._loadFromSrc(config.src, srcPrefetch);
        } else {
          this._pendingLoad = { src: config.src, dataPromise: srcPrefetch };
        }
      }
      if (config.backgroundColor) {
        this.setBackgroundColor(config.backgroundColor);
      }
    }).catch((error) => {
      this._srcFetchAbort?.abort();
      console.error("[dotlottie-web] Initialization failed:", error);
      this._eventManager.dispatch({
        type: "loadError",
        error: new Error(`Failed to load wasm module: ${error}`)
      });
    });
  }
  // ── Override hooks for subclasses ─────────────────────────────────────
  async _initWasm() {
    return dotLottieWasmLoader().load();
  }
  _createCore() {
    return new DotLottiePlayerWasm();
  }
  _onCoreCreated() {
  }
  _setupTarget(width, height) {
    if (!this._dotLottieCore) return false;
    return this._dotLottieCore.setup_sw_target(width, height);
  }
  // ── Event draining ─────────────────────────────────────────────────────
  _drainPlayerEvents({ skipFrame = false } = {}) {
    if (!this._dotLottieCore) return;
    for (; ; ) {
      const event = this._dotLottieCore.poll_event();
      if (event == null) break;
      switch (event.type) {
        case "Load":
          this._dotLottieCore.set_audio_volume(this._volume);
          setTimeout(() => this._eventManager.dispatch({ type: "load" }), 0);
          break;
        case "LoadError":
          setTimeout(() => this._eventManager.dispatch({ type: "loadError", error: new Error("failed to load") }), 0);
          break;
        case "Play":
          queueMicrotask(() => this._eventManager.dispatch({ type: "play" }));
          break;
        case "Pause":
          queueMicrotask(() => this._eventManager.dispatch({ type: "pause" }));
          break;
        case "Stop":
          queueMicrotask(() => this._eventManager.dispatch({ type: "stop" }));
          break;
        case "Frame": {
          const currentFrame = event.frameNo ?? 0;
          if (!skipFrame) {
            queueMicrotask(() => this._eventManager.dispatch({ type: "frame", currentFrame }));
          }
          break;
        }
        case "Render": {
          const currentFrame = event.frameNo ?? 0;
          if (!skipFrame) {
            queueMicrotask(() => this._eventManager.dispatch({ type: "render", currentFrame }));
          }
          break;
        }
        case "Loop": {
          const loopCount = event.loopCount ?? 0;
          queueMicrotask(() => this._eventManager.dispatch({ type: "loop", loopCount }));
          break;
        }
        case "Complete":
          queueMicrotask(() => this._eventManager.dispatch({ type: "complete" }));
          break;
        default:
          break;
      }
    }
  }
  _discardPlayerEvents() {
    while (this._dotLottieCore?.poll_event() != null) {
    }
  }
  _drainSmEvents() {
    if (!this._dotLottieCore) return;
    for (; ; ) {
      const event = this._dotLottieCore.sm_poll_event();
      if (event == null) break;
      switch (event.type) {
        case "Start":
          queueMicrotask(() => {
            this._isStateMachineRunning = true;
            this._eventManager.dispatch({ type: "stateMachineStart" });
            this._startAnimationLoop();
          });
          break;
        case "Stop":
          queueMicrotask(() => {
            this._isStateMachineRunning = false;
            this._eventManager.dispatch({ type: "stateMachineStop" });
            if (this._dotLottieCore?.status() !== Status.Playing) {
              this._stopAnimationLoop();
            }
          });
          break;
        case "CustomEvent":
          this._eventManager.dispatch({ type: "stateMachineCustomEvent", eventName: event.message ?? "" });
          break;
        case "BooleanInputChange":
          this._eventManager.dispatch({
            type: "stateMachineBooleanInputValueChange",
            inputName: event.name ?? "",
            newValue: event.newValue,
            oldValue: event.oldValue
          });
          break;
        case "NumericInputChange":
          this._eventManager.dispatch({
            type: "stateMachineNumericInputValueChange",
            inputName: event.name ?? "",
            newValue: event.newValue,
            oldValue: event.oldValue
          });
          break;
        case "StringInputChange":
          this._eventManager.dispatch({
            type: "stateMachineStringInputValueChange",
            inputName: event.name ?? "",
            newValue: event.newValue,
            oldValue: event.oldValue
          });
          break;
        case "InputFired":
          this._eventManager.dispatch({ type: "stateMachineInputFired", inputName: event.name ?? "" });
          break;
        case "Transition":
          this._eventManager.dispatch({
            type: "stateMachineTransition",
            fromState: event.previousState ?? "",
            toState: event.newState ?? ""
          });
          break;
        case "StateEntered":
          this._eventManager.dispatch({ type: "stateMachineStateEntered", state: event.state ?? "" });
          break;
        case "StateExit":
          this._eventManager.dispatch({ type: "stateMachineStateExit", state: event.state ?? "" });
          break;
        case "Error":
          this._eventManager.dispatch({ type: "stateMachineError", error: event.message ?? "" });
          break;
        default:
          break;
      }
    }
    for (; ; ) {
      const internalEvt = this._dotLottieCore.sm_poll_internal_event();
      if (internalEvt == null) break;
      if (internalEvt.type === "Message") {
        const message = internalEvt.message ?? "";
        if (IS_BROWSER && message.startsWith("OpenUrl: ")) {
          handleOpenUrl(message);
        } else {
          this._eventManager.dispatch({ type: "stateMachineInternalMessage", message });
        }
      }
    }
  }
  // ── Private methods ────────────────────────────────────────────────────
  _dispatchError(message) {
    console.error(message);
    this._eventManager.dispatch({ type: "loadError", error: new Error(message) });
  }
  async _fetchData(src, signal = null) {
    const response = await fetch(src, { signal });
    if (!response.ok) {
      throw new Error(`Failed to fetch animation data from URL: ${src}. ${response.status}: ${response.statusText}`);
    }
    const data = await response.arrayBuffer();
    if (isDotLottie(data)) {
      return data;
    }
    return new TextDecoder().decode(data);
  }
  _loadFromData(data) {
    if (this._dotLottieCore === null) return;
    if (!this._canvas) {
      console.warn("[dotlottie-web] Cannot load animation without canvas. Call setCanvas() first.");
      return;
    }
    this._syncCanvasSize();
    this._setupTarget(this._canvas.width, this._canvas.height);
    let loaded = false;
    if (typeof data === "string") {
      loaded = this._dotLottieCore.load_animation(data);
      if (!loaded && !isLottie(data)) {
        this._discardPlayerEvents();
        this._dispatchError(
          "Invalid Lottie JSON string: The provided string does not conform to the Lottie JSON format."
        );
        return;
      }
    } else if (data instanceof ArrayBuffer) {
      if (!isDotLottie(data)) {
        this._dispatchError(
          "Invalid dotLottie ArrayBuffer: The provided ArrayBuffer does not conform to the dotLottie format."
        );
        return;
      }
      loaded = this._dotLottieCore.load_dotlottie_data(new Uint8Array(data));
      if (loaded && this._animationId && this._dotLottieCore.animation_id() !== this._animationId) {
        this._discardPlayerEvents();
        loaded = this._dotLottieCore.load_animation_from_id(this._animationId);
      }
    } else if (typeof data === "object") {
      if (!isLottie(data)) {
        this._dispatchError(
          "Invalid Lottie JSON object: The provided object does not conform to the Lottie JSON format."
        );
        return;
      }
      loaded = this._dotLottieCore.load_animation(JSON.stringify(data));
    } else {
      this._dispatchError(
        `Unsupported data type for animation data. Expected:
          - string (Lottie JSON),
          - ArrayBuffer (dotLottie),
          - object (Lottie JSON).
          Received: ${typeof data}`
      );
      return;
    }
    if (loaded) {
      if (this._renderConfig.quality !== void 0) {
        this._dotLottieCore.set_quality(this._renderConfig.quality);
      }
      if (this._themeId) {
        this._dotLottieCore.set_theme(this._themeId);
      }
      this._drainPlayerEvents({ skipFrame: !!this._marker || !!this._segment });
      if (this._marker) {
        this._dotLottieCore.set_marker(this._marker);
      }
      if (this._segment) {
        this._dotLottieCore.set_segment(this._segment[0], this._segment[1]);
        const mode = coreToMode(this._dotLottieCore.mode());
        const startFrame = mode === "reverse" || mode === "reverse-bounce" ? this._segment[1] : this._segment[0];
        this._dotLottieCore.set_frame(startFrame);
      }
      setTimeout(() => {
        this._eventManager.dispatch({
          type: "frame",
          currentFrame: this.currentFrame
        });
      }, 0);
      this._dotLottieCore.render();
      this._drainPlayerEvents();
      this._draw();
      if (this._stateMachineId) {
        const smLoaded = this.stateMachineLoad(this._stateMachineId);
        if (smLoaded) {
          const smStarted = this.stateMachineStart();
          if (smStarted) {
            this._startAnimationLoop();
          }
        }
      } else if (this._dotLottieCore.status() === Status.Playing) {
        this._startAnimationLoop();
      }
      if (IS_BROWSER && this._canvas instanceof HTMLCanvasElement) {
        if (this._renderConfig.freezeOnOffscreen) {
          OffscreenObserver.observe(this._canvas, this);
          if (!isElementInViewport(this._canvas)) {
            this.freeze();
          }
        }
        if (this._renderConfig.autoResize) {
          CanvasResizeObserver.observe(this._canvas, this);
        }
      }
    } else {
      this._drainPlayerEvents();
    }
  }
  _loadFromSrc(src, prefetched) {
    (prefetched ?? this._fetchData(src)).then((data) => this._loadFromData(data)).catch((error) => this._dispatchError(`Failed to load animation data from URL: ${src}. ${error}`));
  }
  /**
   * Gets the raw pixel buffer containing the rendered animation frame.
   * Returns RGBA pixel data as a Uint8Array for advanced image processing or custom rendering.
   */
  get buffer() {
    if (!this._dotLottieCore) return null;
    return this._dotLottieCore.get_pixel_buffer();
  }
  /**
   * Gets the ID of the currently active animation from a multi-animation dotLottie file.
   * Returns undefined if no specific animation is active or for single-animation files.
   */
  get activeAnimationId() {
    return this._dotLottieCore?.animation_id() ?? void 0;
  }
  /**
   * Gets the ID of the currently active theme applied to the animation.
   * Returns undefined if no theme is active. Themes modify colors and visual properties.
   */
  get activeThemeId() {
    return this._dotLottieCore?.theme_id() ?? void 0;
  }
  /**
   * Gets the current layout configuration for positioning and scaling the animation.
   * Includes fit mode (contain, cover, fill, etc.) and alignment [x, y] values (0-1 range).
   */
  get layout() {
    if (!this._dotLottieCore) return void 0;
    return {
      align: [this._dotLottieCore.layout_align_x(), this._dotLottieCore.layout_align_y()],
      fit: fitToString(this._dotLottieCore.layout_fit())
    };
  }
  /**
   * Gets the currently active marker name if a marker-based segment is set.
   * Returns undefined if no marker is active. Use setMarker() to activate a named segment.
   */
  get marker() {
    return this._dotLottieCore?.current_marker() ?? "";
  }
  /**
   * Gets the animation manifest containing metadata about animations, themes, and states.
   * Returns null if no manifest is available or if the loaded animation doesn't include one.
   */
  get manifest() {
    try {
      const manifest = this._dotLottieCore?.manifest_string();
      if (this._dotLottieCore === null || !manifest) return null;
      const manifestJson = JSON.parse(manifest);
      if (Object.keys(manifestJson).length === 0) return null;
      return manifestJson;
    } catch (_err) {
      return null;
    }
  }
  /**
   * Gets the current rendering configuration.
   * Includes settings like devicePixelRatio, autoResize, and freezeOnOffscreen.
   */
  get renderConfig() {
    return this._renderConfig;
  }
  /**
   * Gets the currently active playback segment as [startFrame, endFrame].
   * Returns the effective segment from the WASM core. When no custom segment is set,
   * returns [0, totalFrames - 1] (full animation range). Returns undefined only when the core is not loaded.
   */
  get segment() {
    if (!this._dotLottieCore) return void 0;
    return [this._dotLottieCore.segment_start(), this._dotLottieCore.segment_end()];
  }
  /**
   * Gets the current loop configuration.
   * Returns true if the animation is set to loop continuously.
   */
  get loop() {
    return this._dotLottieCore?.loop_animation() ?? false;
  }
  /**
   * Gets the current playback mode.
   * Determines playback direction: 'forward', 'reverse', 'bounce' (forward then reverse), or 'reverse-bounce'.
   */
  get mode() {
    if (!this._dotLottieCore) return "forward";
    return coreToMode(this._dotLottieCore.mode());
  }
  /**
   * Indicates whether rendering is currently frozen.
   * True when freeze() has been called and the rendering loop is paused to save resources.
   */
  get isFrozen() {
    return this._isFrozen;
  }
  /**
   * Indicates whether a state machine is currently active and running.
   * True after stateMachineStart() is called and until stateMachineStop() is called.
   */
  get isStateMachineRunning() {
    return this._isStateMachineRunning;
  }
  /**
   * Gets the current background color.
   * Returns the background color as a string (e.g., '#FFFFFF' or 'transparent').
   */
  get backgroundColor() {
    return this._backgroundColor ?? "";
  }
  /**
   * Gets the autoplay configuration.
   * Returns true if the animation is configured to start playing automatically when loaded.
   */
  get autoplay() {
    return this._dotLottieCore?.autoplay() ?? false;
  }
  /**
   * Gets the frame interpolation setting.
   * Returns true if frame interpolation is enabled for smoother animation playback.
   */
  get useFrameInterpolation() {
    return this._dotLottieCore?.use_frame_interpolation() ?? false;
  }
  /**
   * Gets the current playback speed.
   * Returns the speed multiplier (1 = normal speed, 2 = double speed, 0.5 = half speed).
   */
  get speed() {
    return this._dotLottieCore?.speed() ?? 0;
  }
  /**
   * Gets the audio volume, from 0 (muted) to 1 (full).
   */
  get volume() {
    return this._volume;
  }
  /**
   * Indicates whether the WASM module and core player have been initialized.
   * Check this before performing operations that require the player to be ready.
   */
  get isReady() {
    return this._dotLottieCore !== null;
  }
  /**
   * Indicates whether an animation has been successfully loaded and is ready for playback.
   * Check this before calling play() or other playback methods to ensure the animation is ready.
   */
  get isLoaded() {
    return (this._dotLottieCore?.status() ?? Status.Idle) !== Status.Idle;
  }
  /**
   * Indicates whether the animation is currently playing.
   * True when animation is actively playing, false when paused, stopped, or not started.
   */
  get isPlaying() {
    return this._dotLottieCore?.status() === Status.Playing;
  }
  /**
   * Indicates whether the animation is currently paused.
   * True when pause() has been called and animation is not playing or stopped.
   */
  get isPaused() {
    return this._dotLottieCore?.status() === Status.Paused;
  }
  /**
   * Indicates whether the animation is currently stopped.
   * True when stop() has been called or animation hasn't started yet.
   */
  get isStopped() {
    return this._dotLottieCore?.status() === Status.Stopped;
  }
  /**
   * Gets the current frame number of the animation.
   * Useful for tracking playback position or implementing custom frame displays. Rounded to 2 decimal places.
   */
  get currentFrame() {
    if (!this._dotLottieCore) return 0;
    return Math.round(this._dotLottieCore.current_frame() * 100) / 100;
  }
  /**
   * Gets the number of times the animation has completed a loop during the current playback.
   * Increments each time the animation completes one full cycle.
   */
  get loopCount() {
    return this._dotLottieCore?.current_loop_count() ?? 0;
  }
  /**
   * Gets the total number of frames in the animation.
   * Use with currentFrame to calculate playback progress as a percentage.
   */
  get totalFrames() {
    return this._dotLottieCore?.total_frames() ?? 0;
  }
  /**
   * Gets the total duration of the animation in seconds.
   * Represents the time to play from the first frame to the last at normal speed (speed = 1).
   */
  get duration() {
    return (this._dotLottieCore?.duration() ?? 0) / 1e3;
  }
  /**
   * Gets the canvas element used for rendering the animation.
   * Returns the HTMLCanvasElement, OffscreenCanvas, or RenderSurface set during initialization.
   */
  get canvas() {
    return this._canvas;
  }
  /**
   * Dynamically loads a new animation, replacing the current one if any.
   * Stops current playback, cleans up resources, and loads from the provided src or data.
   * @param config - Configuration for the new animation (all Config properties except canvas)
   */
  load(config) {
    if (this._dotLottieCore === null) return;
    this._stopAnimationLoop();
    this._cleanupCanvas();
    this._isFrozen = false;
    this._dotLottieCore.set_autoplay(config.autoplay ?? false);
    this._dotLottieCore.set_loop(config.loop ?? false);
    this._dotLottieCore.set_loop_count(config.loopCount ?? 0);
    this._dotLottieCore.set_mode(modeToCore(config.mode ?? "forward"));
    this._dotLottieCore.set_speed(config.speed ?? 1);
    this._dotLottieCore.set_use_frame_interpolation(config.useFrameInterpolation ?? true);
    if (config.segment && config.segment.length === 2) {
      this._segment = [config.segment[0], config.segment[1]];
      this._dotLottieCore.set_segment(this._segment[0], this._segment[1]);
    } else {
      this._segment = null;
      this._dotLottieCore.clear_segment();
    }
    this._marker = config.marker ?? "";
    if (this._marker) {
      this._dotLottieCore.set_marker(this._marker);
    } else {
      this._dotLottieCore.clear_marker();
    }
    this._themeId = config.themeId ?? "";
    this._animationId = config.animationId ?? "";
    this._dotLottieCore.set_layout(
      config.layout?.fit ?? "contain",
      config.layout?.align?.[0] ?? 0.5,
      config.layout?.align?.[1] ?? 0.5
    );
    this._applyAssetResolver(config.assetResolver ?? null);
    if (config.data) {
      if (this._canvas) {
        this._loadFromData(config.data);
      } else {
        this._pendingLoad = { data: config.data };
      }
    } else if (config.src) {
      if (this._canvas) {
        this._loadFromSrc(config.src);
      } else {
        this._pendingLoad = { src: config.src };
      }
    }
    if (config.backgroundColor) {
      this.setBackgroundColor(config.backgroundColor);
    }
  }
  _draw() {
    if (this._dotLottieCore === null || this._canvas === null) return;
    if (!this._context && "getContext" in this._canvas && typeof this._canvas.getContext === "function" && (!IS_BROWSER || typeof HTMLCanvasElement !== "undefined" && this._canvas instanceof HTMLCanvasElement || typeof OffscreenCanvas !== "undefined" && this._canvas instanceof OffscreenCanvas)) {
      this._context = this._canvas.getContext("2d");
    }
    if (!this._context) return;
    const buffer = this._dotLottieCore.get_pixel_buffer();
    const width = this._canvas.width;
    const height = this._canvas.height;
    const expectedLength = width * height * BYTES_PER_PIXEL;
    if (buffer.byteLength !== expectedLength) {
      if (this._lastExpectedBufferSize === expectedLength) {
        this._bufferMismatchCount += 1;
      } else {
        this._bufferMismatchCount = 1;
        this._lastExpectedBufferSize = expectedLength;
      }
      if (this._bufferMismatchCount === 10) {
        console.warn(
          `[dotlottie-web] Persistent buffer size mismatch detected. Expected ${expectedLength} bytes for canvas ${width}x${height}, but got ${buffer.byteLength} bytes. This may indicate a WASM memory allocation issue or invalid canvas dimensions.`
        );
      }
      return;
    }
    this._bufferMismatchCount = 0;
    this._lastExpectedBufferSize = expectedLength;
    const cached = this._cachedImageData;
    const cacheValid = cached !== null && cached.width === width && cached.height === height && cached.data.byteLength === expectedLength && this._cachedImageDataBuffer === buffer.buffer && this._cachedImageDataByteOffset === buffer.byteOffset;
    if (!cacheValid) {
      if (typeof ImageData === "undefined") {
        this._cachedImageData = this._context.createImageData(width, height);
      } else {
        const clampedBuffer = new Uint8ClampedArray(buffer.buffer, buffer.byteOffset, buffer.byteLength);
        this._cachedImageData = new ImageData(clampedBuffer, width, height);
      }
      this._cachedImageDataBuffer = buffer.buffer;
      this._cachedImageDataByteOffset = buffer.byteOffset;
    }
    if (typeof ImageData === "undefined") {
      const clampedBuffer = new Uint8ClampedArray(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      this._cachedImageData.data.set(clampedBuffer);
    }
    this._context.putImageData(this._cachedImageData, 0, 0);
  }
  _cleanupCanvas() {
    if (this._canvas && IS_BROWSER && this._canvas instanceof HTMLCanvasElement) {
      OffscreenObserver.unobserve(this._canvas);
      CanvasResizeObserver.unobserve(this._canvas);
      this._cleanupStateMachineListeners();
    }
  }
  _initializeCanvas() {
    this._setupRendererOnCanvas();
    if (this._canvas && IS_BROWSER && this._canvas instanceof HTMLCanvasElement && this.isLoaded) {
      if (this._renderConfig.freezeOnOffscreen) {
        OffscreenObserver.observe(this._canvas, this);
        if (!isElementInViewport(this._canvas)) {
          this.freeze();
        }
      }
      if (this._renderConfig.autoResize) {
        CanvasResizeObserver.observe(this._canvas, this);
      }
      if (this._isStateMachineRunning) {
        this._setupStateMachineListeners();
      }
    }
    if (this._canvas && this._dotLottieCore && this.isLoaded) {
      const resized = this._setupTarget(this._canvas.width, this._canvas.height);
      if (resized) {
        this._dotLottieCore.render();
        this._draw();
      }
    }
  }
  _setupRendererOnCanvas() {
    this._context = null;
  }
  _stopAnimationLoop() {
    if (this._animationFrameId !== null) {
      this._frameManager.cancelAnimationFrame(this._animationFrameId);
      this._animationFrameId = null;
    }
    this._lastFrameTime = null;
  }
  _startAnimationLoop() {
    if (this._animationFrameId === null && this._dotLottieCore && !this._isFrozen && (this._dotLottieCore.status() === Status.Playing || this._isStateMachineRunning)) {
      this._animationFrameId = this._frameManager.requestAnimationFrame(this._boundAnimationLoop);
    }
  }
  _animationLoop(time) {
    if (this._dotLottieCore === null) {
      this._stopAnimationLoop();
      return;
    }
    if (this._dotLottieCore.status() !== Status.Playing && !this._isStateMachineRunning) {
      this._stopAnimationLoop();
      return;
    }
    try {
      const dt = this._lastFrameTime !== null ? time - this._lastFrameTime : 0;
      this._lastFrameTime = time;
      const advanced = this._isStateMachineRunning ? this._dotLottieCore.sm_tick(dt) : this._dotLottieCore.tick(dt);
      if (this._isStateMachineRunning) {
        this._drainSmEvents();
      } else {
        this._drainPlayerEvents();
      }
      if (advanced) {
        this._draw();
      }
      this._animationFrameId = this._frameManager.requestAnimationFrame(this._boundAnimationLoop);
    } catch (error) {
      console.error("Error in animation frame:", error);
      this._eventManager.dispatch({ type: "renderError", error });
      if (error instanceof WebAssembly.RuntimeError) {
        this.destroy();
      }
    }
  }
  /**
   * Starts or resumes animation playback from the current frame.
   * Unfreezes rendering if frozen and starts the animation loop. Updates isPlaying state to true.
   */
  play() {
    if (this._dotLottieCore === null || !this.isLoaded) return;
    this._stopAnimationLoop();
    const playing = this._dotLottieCore.play();
    this._drainPlayerEvents();
    if (playing || this._dotLottieCore.status() === Status.Playing) {
      this._isFrozen = false;
      this._startAnimationLoop();
    }
    if (this._canvas && IS_BROWSER && this._canvas instanceof HTMLCanvasElement && this._renderConfig.freezeOnOffscreen && !isElementInViewport(this._canvas)) {
      this.freeze();
    }
  }
  /**
   * Pauses animation playback at the current frame.
   * Stops the animation loop while preserving the current frame position. Updates isPaused state to true.
   */
  pause() {
    if (this._dotLottieCore === null) return;
    this._dotLottieCore.pause();
    this._drainPlayerEvents();
    this._stopAnimationLoop();
  }
  /**
   * Stops animation playback and resets to the start frame.
   * Halts the animation loop and returns to the beginning. Updates isStopped state to true.
   */
  stop() {
    if (this._dotLottieCore === null) return;
    const ok = this._dotLottieCore.stop();
    this._drainPlayerEvents();
    this._stopAnimationLoop();
    if (ok) {
      this._eventManager.dispatch({ type: "frame", currentFrame: this.currentFrame });
      this._dotLottieCore.render();
      this._draw();
    }
  }
  /**
   * Seeks to a specific frame in the animation and renders it.
   * Useful for implementing custom scrubbing controls or precise frame positioning.
   * @param frame - The target frame number to seek to
   */
  setFrame(frame) {
    if (this._dotLottieCore === null) return;
    const frameUpdated = this._dotLottieCore.set_frame(frame);
    if (frameUpdated) {
      const rendered = this._dotLottieCore.render();
      this._drainPlayerEvents();
      if (rendered) {
        this._draw();
      }
    }
  }
  /**
   * Changes the animation playback speed.
   * Values above 1 speed up playback, below 1 slow it down.
   * @param speed - Playback speed multiplier (e.g., 2 for 2x speed, 0.5 for half speed)
   */
  setSpeed(speed) {
    if (this._dotLottieCore === null) return;
    this._dotLottieCore.set_speed(speed);
  }
  /**
   * Sets the audio volume for animations with sound. Kept across loads.
   * @param volume - From 0 (muted) to 1 (full); values outside are clamped
   */
  setVolume(volume) {
    if (Number.isNaN(volume)) return;
    this._volume = Math.min(Math.max(volume, 0), 1);
    this._dotLottieCore?.set_audio_volume(this._volume);
  }
  /**
   * Changes the background color of the canvas or animation.
   * For HTMLCanvasElement, sets the CSS background. For other surfaces, renders behind the animation.
   * @param color - CSS color string (e.g., '#FFFFFF', 'rgba(0,0,0,0.5)', 'transparent')
   */
  setBackgroundColor(color) {
    if (this._dotLottieCore === null) return;
    if (IS_BROWSER && this._canvas instanceof HTMLCanvasElement) {
      this._canvas.style.backgroundColor = color;
    } else {
      const [r, g, b, a] = hexStringToRGBAFloats(color);
      this._dotLottieCore.set_background(r, g, b, a);
    }
    this._backgroundColor = color;
  }
  /**
   * Enables or disables continuous looping of the animation.
   * When enabled with loopCount set to 0, animation repeats indefinitely.
   * @param loop - True to enable looping, false to play once
   */
  setLoop(loop) {
    if (this._dotLottieCore === null) return;
    this._dotLottieCore.set_loop(loop);
  }
  /**
   * Sets the number of additional times to replay the animation after the first play.
   * Requires loop to be true. A value of 0 means infinite replays; a positive value n means
   * the animation plays a total of n + 1 times (initial play + n replays).
   * @param loopCount - Number of additional replays (0 = infinite, 1 = plays twice, 2 = plays three times, etc.)
   */
  setLoopCount(loopCount) {
    if (this._dotLottieCore === null) return;
    this._dotLottieCore.set_loop_count(loopCount);
  }
  /**
   * Enables or disables frame interpolation for smoother playback.
   * When enabled, interpolates between frames. When disabled, shows exact frame-by-frame animation.
   * @param useFrameInterpolation - True for smooth interpolation, false for exact frames
   */
  setUseFrameInterpolation(useFrameInterpolation) {
    if (this._dotLottieCore === null) return;
    this._dotLottieCore.set_use_frame_interpolation(useFrameInterpolation);
  }
  /**
   * Hands the resolver to the core, wrapped so a throw is logged and leaves the asset unresolved.
   * @param resolver - The resolver, or null to clear it
   */
  _applyAssetResolver(resolver) {
    if (this._dotLottieCore === null) return;
    if (resolver === null) {
      this._dotLottieCore.set_asset_resolver(null);
      return;
    }
    this._dotLottieCore.set_asset_resolver((src) => {
      try {
        return resolver(src) ?? null;
      } catch (error) {
        console.error(`[dotlottie-web] assetResolver threw for "${src}":`, error);
        return null;
      }
    });
  }
  /**
   * Subscribes to animation events like play, pause, frame, complete, etc.
   * Use this to react to animation state changes and playback progress.
   * @param type - Event type to listen for (e.g., 'play', 'frame', 'complete')
   * @param listener - Callback function invoked when the event occurs
   */
  addEventListener(type, listener) {
    this._eventManager.addEventListener(type, listener);
  }
  /**
   * Unsubscribes from animation events.
   * If no listener is provided, removes all listeners for the given event type.
   * @param type - Event type to stop listening for
   * @param listener - Specific callback to remove, or undefined to remove all
   */
  removeEventListener(type, listener) {
    this._eventManager.removeEventListener(type, listener);
  }
  /**
   * Cleans up and destroys the player instance, releasing all resources.
   * Stops playback, removes event listeners, and frees WASM memory. Call when the player is no longer needed.
   */
  destroy() {
    this._stopAnimationLoop();
    this._isStateMachineRunning = false;
    this._cleanupCanvas();
    this._srcFetchAbort?.abort();
    this._srcFetchAbort = null;
    this._pendingLoad = null;
    const core = this._dotLottieCore;
    this._dotLottieCore = null;
    this._context = null;
    if (core) {
      try {
        core.free();
      } catch (err) {
        console.warn("[dotlottie-web] Error freeing wasm core during destroy:", err);
      }
    }
    this._eventManager.dispatch({
      type: "destroy"
    });
    this._eventManager.removeAllEventListeners();
    this._cleanupStateMachineListeners();
  }
  /**
   * Pauses the rendering loop without changing playback state.
   * Useful for reducing CPU/GPU usage when the animation is offscreen or hidden. Dispatches 'freeze' event.
   */
  freeze() {
    if (this._animationFrameId === null) return;
    this._stopAnimationLoop();
    this._isFrozen = true;
    this._eventManager.dispatch({ type: "freeze" });
  }
  /**
   * Resumes the rendering loop after being frozen.
   * Restarts frame rendering while maintaining the current playback state. Dispatches 'unfreeze' event.
   */
  unfreeze() {
    if (this._animationFrameId !== null) return;
    this._isFrozen = false;
    this._eventManager.dispatch({ type: "unfreeze" });
    this._startAnimationLoop();
  }
  /**
   * Recalculates and updates canvas dimensions based on current size.
   * Call this when the canvas container size changes to maintain proper rendering. Usually handled by autoResize.
   */
  _syncCanvasSize() {
    if (!(IS_BROWSER && this._canvas instanceof HTMLCanvasElement)) return;
    const dpr = this._renderConfig.devicePixelRatio || window.devicePixelRatio || 1;
    const { height: clientHeight, width: clientWidth } = this._canvas.getBoundingClientRect();
    if (clientHeight !== 0 && clientWidth !== 0) {
      this._canvas.width = clientWidth * dpr;
      this._canvas.height = clientHeight * dpr;
    }
  }
  resize() {
    if (!this._dotLottieCore || !this.isLoaded || !this._canvas) return;
    this._syncCanvasSize();
    const resized = this._setupTarget(this._canvas.width, this._canvas.height);
    if (resized) {
      this._dotLottieCore.render();
      this._draw();
    }
  }
  /**
   * Changes the canvas element used for rendering.
   * Useful for moving the animation to a different canvas without recreating the player instance.
   * @param canvas - New HTMLCanvasElement, OffscreenCanvas, or RenderSurface to render to
   */
  setCanvas(canvas) {
    if (!canvas || this._canvas === canvas) return;
    if (this._canvas) {
      this._cleanupCanvas();
    }
    this._canvas = canvas;
    this._initializeCanvas();
    if (this._pendingLoad) {
      const pending = this._pendingLoad;
      this._pendingLoad = null;
      if (pending.data) {
        this._loadFromData(pending.data);
      } else if (pending.src) {
        this._loadFromSrc(pending.src, pending.dataPromise);
      }
    }
  }
  /**
   * Applies a 3x3 transformation matrix to the entire animation on the canvas.
   * Use this to translate, rotate, scale, or skew the animation rendering.
   * @param transform - 9-element array representing the transformation matrix in row-major order
   * @returns True if transformation was applied successfully, false otherwise
   */
  setTransform(transform) {
    if (!this._dotLottieCore) return false;
    const ok = this._dotLottieCore.set_transform(new Float32Array(transform));
    if (ok && this._dotLottieCore.render()) {
      this._draw();
    }
    return ok;
  }
  /**
   * Gets the 3x3 transformation matrix applied to the animation.
   * Returns a 9-element array representing affine transformations (translation, rotation, scale, skew).
   * @returns Transform array of 9 numbers, or undefined if not available
   */
  getTransform() {
    if (!this._dotLottieCore) return void 0;
    const arr = this._dotLottieCore.get_transform();
    return Array.from(arr);
  }
  /**
   * Sets a frame range to play instead of the full animation.
   * Useful for playing specific sections or creating animation sequences from subsections.
   * @param startFrame - Starting frame number (inclusive)
   * @param endFrame - Ending frame number (inclusive)
   */
  setSegment(startFrame, endFrame) {
    if (this._dotLottieCore === null) return;
    this._segment = [startFrame, endFrame];
    this._dotLottieCore.set_segment(startFrame, endFrame);
  }
  /**
   * Clears the user-defined segment, restoring playback to the full animation range [0, totalFrames - 1].
   */
  resetSegment() {
    if (this._dotLottieCore === null) return;
    this._segment = null;
    this._dotLottieCore.clear_segment();
  }
  /**
   * Changes the playback direction mode.
   * Controls whether animation plays forward, in reverse, or alternates (bounce).
   * @param mode - Playback mode: 'forward', 'reverse', 'bounce', or 'reverse-bounce'
   */
  setMode(mode) {
    if (this._dotLottieCore === null) return;
    this._dotLottieCore.set_mode(modeToCore(mode));
  }
  /**
   * Updates rendering configuration like autoResize, devicePixelRatio, and freezeOnOffscreen.
   * Dynamically changes how the canvas behaves without reloading the animation.
   * @param config - Partial RenderConfig with properties to update
   */
  setRenderConfig(config) {
    const { devicePixelRatio, freezeOnOffscreen, quality, ...restConfig } = config;
    this._renderConfig = {
      ...this._renderConfig,
      ...restConfig,
      // devicePixelRatio is a special case, it should be set to the default value if it's not provided
      devicePixelRatio: devicePixelRatio || getDefaultDPR(),
      freezeOnOffscreen: freezeOnOffscreen ?? true,
      ...quality !== void 0 && { quality }
    };
    if (quality !== void 0 && this._dotLottieCore) {
      this._dotLottieCore.set_quality(quality);
    }
    if (IS_BROWSER && this._canvas instanceof HTMLCanvasElement) {
      if (this._renderConfig.autoResize) {
        CanvasResizeObserver.observe(this._canvas, this);
      } else {
        CanvasResizeObserver.unobserve(this._canvas);
      }
      if (this._renderConfig.freezeOnOffscreen) {
        OffscreenObserver.observe(this._canvas, this);
        if (!isElementInViewport(this._canvas)) {
          this.freeze();
        }
      } else {
        OffscreenObserver.unobserve(this._canvas);
        if (this._isFrozen) {
          this.unfreeze();
        }
      }
    }
  }
  /**
   * Switches to a different animation within a multi-animation dotLottie file.
   * Use this to load a different animation by its ID without creating a new player instance.
   * @param animationId - ID of the animation to load (must exist in the manifest)
   */
  loadAnimation(animationId) {
    if (this._dotLottieCore === null || this._dotLottieCore.animation_id() === animationId || !this._canvas) return;
    this._syncCanvasSize();
    this._setupTarget(this._canvas.width, this._canvas.height);
    const loaded = this._dotLottieCore.load_animation_from_id(animationId);
    if (loaded) {
      if (this._renderConfig.quality !== void 0) {
        this._dotLottieCore.set_quality(this._renderConfig.quality);
      }
      this._drainPlayerEvents();
      this._dotLottieCore.render();
      this._draw();
    } else {
      this._dispatchError(`Failed to load animation with id: ${animationId}`);
    }
  }
  /**
   * Activates a named marker to play only that marked segment.
   * Markers define named sections within an animation. Use markers() to list available markers.
   * @param marker - Name of the marker to activate
   */
  setMarker(marker) {
    if (this._dotLottieCore === null) return;
    const validMarkers = this.markers();
    const exists = validMarkers.some((m) => m.name === marker);
    if (exists) {
      this._marker = marker;
      this._dotLottieCore.set_marker(marker);
    } else {
      this._marker = "";
      this._segment = null;
      this._dotLottieCore.clear_marker();
      this._dotLottieCore.clear_segment();
    }
  }
  /**
   * Gets all markers defined in the animation with their start and end frames.
   * Markers represent named sections that can be played using setMarker().
   * @returns Array of marker objects with name, start, and end properties
   */
  markers() {
    const markers = this._dotLottieCore?.markers();
    if (markers && Array.isArray(markers)) {
      return markers;
    }
    return [];
  }
  /**
   * Applies a theme to the animation, modifying colors and visual properties.
   * Themes are predefined in the dotLottie manifest. Returns true if theme was successfully loaded.
   * @param themeId - ID of the theme to apply (must exist in manifest)
   * @returns True if theme loaded successfully, false otherwise
   */
  setTheme(themeId) {
    if (this._dotLottieCore === null) return false;
    const themeLoaded = this._dotLottieCore.set_theme(themeId);
    if (themeLoaded) {
      this._dotLottieCore.render();
      this._draw();
    }
    return themeLoaded;
  }
  /**
   * Removes the currently applied theme and restores original animation colors.
   * Use this to revert to the default appearance after applying a theme.
   * @returns True if theme was reset successfully, false otherwise
   */
  resetTheme() {
    if (this._dotLottieCore === null) return false;
    const themeReset = this._dotLottieCore.reset_theme();
    if (themeReset) {
      this._dotLottieCore.render();
      this._draw();
    }
    return themeReset;
  }
  /**
   * Applies a custom theme from theme data instead of manifest theme ID.
   * Useful for dynamically generated or user-created themes not in the manifest.
   *
   * @param themeData - Theme data as a JSON string or a structured Theme object
   * @returns True if theme loaded successfully, false otherwise
   */
  setThemeData(themeData) {
    if (this._dotLottieCore === null) return false;
    const themeDataString = typeof themeData === "string" ? themeData : JSON.stringify(themeData);
    const themeLoaded = this._dotLottieCore.set_theme_data(themeDataString);
    if (themeLoaded) {
      this._dotLottieCore.render();
      this._draw();
    }
    return themeLoaded;
  }
  /**
   * Sets multiple slot values at once for parameterized animations.
   * Slots allow runtime customization of colors, text, images, or other properties.
   * @param slots - Object mapping slot IDs to their values
   */
  setSlots(slots) {
    if (this._dotLottieCore === null) return;
    if (this._dotLottieCore.set_slots_str(JSON.stringify(slots))) {
      this._dotLottieCore.render();
      this._draw();
    }
  }
  // #region Typed Slot APIs
  /**
   * Check if value is an array of keyframes (has objects with 't' and 's' properties)
   */
  _isKeyframeArray(value) {
    return Array.isArray(value) && value.length > 0 && typeof value[0] === "object" && value[0] !== null && "t" in value[0] && "s" in value[0];
  }
  /**
   * Get all slot IDs in the animation
   * @returns Array of slot ID strings
   */
  getSlotIds() {
    if (!this._dotLottieCore) return [];
    const ids = this._dotLottieCore.get_slot_ids();
    if (Array.isArray(ids)) {
      return ids;
    }
    return [];
  }
  /**
   * Get the type of a slot
   * @param slotId - The slot ID to query
   * @returns The slot type ('color', 'gradient', 'text', 'scalar', 'vector', 'position', 'image') or undefined
   */
  getSlotType(slotId) {
    if (!this._dotLottieCore) return void 0;
    const type = this._dotLottieCore.get_slot_type(slotId);
    if (!type) return void 0;
    return type;
  }
  /**
   * Get the current value of a slot
   * @param slotId - The slot ID to query
   * @returns The parsed slot value or undefined if not found
   */
  getSlot(slotId) {
    if (!this._dotLottieCore) return void 0;
    const slotStr = this._dotLottieCore.get_slot_str(slotId);
    if (!slotStr) return void 0;
    try {
      return JSON.parse(slotStr);
    } catch {
      return void 0;
    }
  }
  /**
   * Get all slots as an object with slot IDs as keys
   * @returns Object containing all slots, or empty object if not loaded
   */
  getSlots() {
    if (!this._dotLottieCore) return {};
    try {
      return JSON.parse(this._dotLottieCore.get_slots_str());
    } catch {
      return {};
    }
  }
  /**
   * Set a color slot value
   * @param slotId - The slot ID to set
   * @param value - Static color [r, g, b, a] or array of keyframes
   * @returns true if successful
   */
  setColorSlot(slotId, value) {
    if (this._dotLottieCore === null) return false;
    const isAnimated = this._isKeyframeArray(value);
    const slotJson = JSON.stringify({ a: isAnimated ? 1 : 0, k: value });
    const result = this._dotLottieCore.set_slot_str(slotId, slotJson);
    this._dotLottieCore.render();
    this._draw();
    return result;
  }
  /**
   * Set a scalar slot value (single number like rotation, opacity)
   * @param slotId - The slot ID to set
   * @param value - Static number or array of keyframes
   * @returns true if successful
   */
  setScalarSlot(slotId, value) {
    if (this._dotLottieCore === null) return false;
    const isAnimated = typeof value !== "number";
    const slotJson = JSON.stringify({ a: isAnimated ? 1 : 0, k: value });
    const result = this._dotLottieCore.set_slot_str(slotId, slotJson);
    this._dotLottieCore.render();
    this._draw();
    return result;
  }
  /**
   * Set a vector slot value (2D or 3D point for position, scale, etc.)
   * Handles both "vector" and "position" slot types
   * @param slotId - The slot ID to set
   * @param value - Static vector [x, y] or array of keyframes
   * @returns true if successful
   */
  setVectorSlot(slotId, value) {
    if (this._dotLottieCore === null) return false;
    const isAnimated = this._isKeyframeArray(value);
    const slotJson = JSON.stringify({ a: isAnimated ? 1 : 0, k: value });
    const result = this._dotLottieCore.set_slot_str(slotId, slotJson);
    this._dotLottieCore.render();
    this._draw();
    return result;
  }
  /**
   * Set a gradient slot value
   * @param slotId - The slot ID to set
   * @param value - Static gradient or array of keyframes
   * @param colorStopCount - Number of color stops
   * @returns true if successful
   */
  setGradientSlot(slotId, value, colorStopCount) {
    if (this._dotLottieCore === null) return false;
    const isAnimated = this._isKeyframeArray(value);
    const slotJson = JSON.stringify({ k: { a: isAnimated ? 1 : 0, k: value }, p: colorStopCount });
    const result = this._dotLottieCore.set_slot_str(slotId, slotJson);
    this._dotLottieCore.render();
    this._draw();
    return result;
  }
  /**
   * Set a bezier path slot value, replacing the geometry of a path (`ty: "sh"`) property
   * @param slotId - The slot ID to set
   * @param value - Static path or array of keyframes. Omitted tangents default to zero
   * @returns true if successful
   */
  setBezierPathSlot(slotId, value) {
    if (this._dotLottieCore === null) return false;
    const toLottiePath = (path) => {
      const zeroTangents = path.v.map(() => [0, 0]);
      return { i: path.i ?? zeroTangents, o: path.o ?? zeroTangents, v: path.v, c: path.c ?? false };
    };
    const slotJson = Array.isArray(value) ? JSON.stringify({ a: 1, k: value.map((keyframe) => ({ ...keyframe, s: [toLottiePath(keyframe.s)] })) }) : JSON.stringify({ a: 0, k: toLottiePath(value) });
    const result = this._dotLottieCore.set_slot_str(slotId, slotJson);
    this._dotLottieCore.render();
    this._draw();
    return result;
  }
  /**
   * Set a text slot value (always static - text documents don't support animation)
   * Supports partial updates - only provided properties will be changed, others inherit from existing value
   * @param slotId - The slot ID to set
   * @param value - Text document properties (partial allowed)
   * @returns true if successful
   */
  setTextSlot(slotId, value) {
    if (this._dotLottieCore === null) return false;
    const existingStr = this._dotLottieCore.get_slot_str(slotId);
    let mergedTextDoc = value;
    if (existingStr) {
      const existingValue = JSON.parse(existingStr);
      if (existingValue && "k" in existingValue && Array.isArray(existingValue.k)) {
        const keyframe0 = existingValue.k[0];
        if ("s" in keyframe0 && typeof keyframe0["s"] === "object") {
          mergedTextDoc = {
            ...keyframe0["s"],
            ...value
          };
        }
      }
    }
    const slotJson = JSON.stringify({
      a: 0,
      k: [{ t: 0, s: mergedTextDoc }]
    });
    const result = this._dotLottieCore.set_slot_str(slotId, slotJson);
    this._dotLottieCore.render();
    this._draw();
    return result;
  }
  /**
   * Set an image slot to a custom source.
   *
   * The WASM renderer can only decode embedded images, so `http(s)://` URLs are fetched
   * and inlined as a `data:` URI before being handed to the core. `data:` URIs and
   * package-relative file names are passed through unchanged.
   * @param slotId - The image slot ID to set
   * @param src - The image source: a `data:` URI, an `http(s)://` URL, or a package `i/` file name
   * @returns true if successful
   */
  async setImageSlot(slotId, src) {
    if (this._dotLottieCore === null) return false;
    const resolvedSrc = await resolveImageSlotSrc(src);
    if (this._dotLottieCore === null) return false;
    const result = this._dotLottieCore.set_image_slot(slotId, resolvedSrc);
    this._dotLottieCore.render();
    this._draw();
    return result;
  }
  /**
   * Reset a slot to its original value
   * @param slotId - The slot ID to reset
   * @returns true if successful
   */
  resetSlot(slotId) {
    if (this._dotLottieCore === null) return false;
    const result = this._dotLottieCore.reset_slot(slotId);
    this._dotLottieCore.render();
    this._draw();
    return result;
  }
  /**
   * Clear a slot's custom value
   * @param slotId - The slot ID to clear
   * @returns true if successful
   */
  clearSlot(slotId) {
    if (this._dotLottieCore === null) return false;
    const result = this._dotLottieCore.clear_slot(slotId);
    this._dotLottieCore.render();
    this._draw();
    return result;
  }
  /**
   * Reset all slots to their original values
   * @returns true if successful
   */
  resetSlots() {
    if (this._dotLottieCore === null) return false;
    const result = this._dotLottieCore.reset_slots();
    this._dotLottieCore.render();
    this._draw();
    return result;
  }
  /**
   * Clear all slot custom values
   * @returns true if successful
   */
  clearSlots() {
    if (this._dotLottieCore === null) return false;
    const result = this._dotLottieCore.clear_slots();
    this._dotLottieCore.render();
    this._draw();
    return result;
  }
  // #endregion
  /**
   * Updates the layout configuration for positioning and scaling the animation.
   * Changes how the animation fits and aligns within the canvas without requiring a reload.
   * @param layout - New layout configuration with fit mode and alignment values
   */
  setLayout(layout) {
    if (this._dotLottieCore === null) return;
    this._dotLottieCore.set_layout(layout.fit ?? "contain", layout.align?.[0] ?? 0.5, layout.align?.[1] ?? 0.5);
  }
  /**
   * Sets a custom viewport region for rendering a portion of the animation.
   * Defines a rectangular area to render, useful for implementing animation clipping or panning effects.
   * @param x - X coordinate of the viewport's top-left corner
   * @param y - Y coordinate of the viewport's top-left corner
   * @param width - Width of the viewport in pixels
   * @param height - Height of the viewport in pixels
   * @returns True if viewport was set successfully, false otherwise
   */
  setViewport(x, y, width, height) {
    if (this._dotLottieCore === null) return false;
    return this._dotLottieCore.set_viewport(x, y, width, height);
  }
  /**
   * Configures the URL for loading the WASM module.
   * Call this before creating any player instances or calling `preload()` to load the WASM
   * from a custom CDN or local path.
   *
   * Setting an explicit URL also disables the built-in jsdelivr/unpkg fallback: a failure
   * to load from your URL surfaces as an error instead of falling through to a CDN.
   * A load that is already in flight when this is called keeps the URLs it started with.
   * @param url - URL pointing to the dotlottie WASM file
   */
  static setWasmUrl(url) {
    dotLottieWasmLoader().setWasmUrl(url);
  }
  /**
   * Starts fetching and compiling the WASM module before any player is constructed.
   * Call this at app or route load to take the WASM download off the first animation's critical path.
   */
  static preload() {
    return dotLottieWasmLoader().load();
  }
  /**
   * @experimental
   * Register a custom font for use in animations
   * @param fontName - The name of the font to register
   * @param fontSource - Either a URL string to fetch the font, or ArrayBuffer/Uint8Array of font data
   * @returns Promise<boolean> - true if registration succeeded, false otherwise
   */
  static async registerFont(fontName, fontSource) {
    try {
      await dotLottieWasmLoader().load();
      let fontData;
      if (typeof fontSource === "string") {
        const response = await fetch(fontSource);
        if (!response.ok) {
          console.error(`Failed to fetch font from URL: ${fontSource}. Status: ${response.status}`);
          return false;
        }
        fontData = new Uint8Array(await response.arrayBuffer());
      } else if (fontSource instanceof Uint8Array) {
        fontData = fontSource;
      } else {
        fontData = new Uint8Array(fontSource);
      }
      const success = register_font(fontName, fontData);
      if (!success) {
        console.error(`Failed to register font "${fontName}". Font data may be invalid.`);
      }
      return success;
    } catch (error) {
      console.error(`Error registering font "${fontName}":`, error);
      return false;
    }
  }
  /**
   * Gets the original dimensions of the animation as defined in the source file.
   * Returns width and height in pixels representing the animation's intrinsic size.
   * @returns Object with width and height properties in pixels
   */
  animationSize() {
    const size = this._dotLottieCore?.animation_size();
    return {
      width: size?.[0] ?? 0,
      height: size?.[1] ?? 0
    };
  }
  // #region State Machine
  /**
   * @experimental
   * Loads a state machine by its ID from the dotLottie manifest.
   * State machines enable interactive, event-driven animation behaviors.
   * @param stateMachineId - The ID of the state machine to load (must exist in manifest)
   * @returns True if the state machine was loaded successfully, false otherwise
   */
  stateMachineLoad(stateMachineId) {
    if (!this._dotLottieCore) return false;
    return this._dotLottieCore.state_machine_load_from_id(stateMachineId);
  }
  /**
   * @experimental
   * Load a state machine from data string
   * @param stateMachineData - The state machine data as a string
   * @returns true if the state machine was loaded successfully
   */
  stateMachineLoadData(stateMachineData) {
    if (!this._dotLottieCore) return false;
    return this._dotLottieCore.state_machine_load(stateMachineData);
  }
  /**
   * @experimental
   * Set the state machine config
   * @param config - The state machine config
   */
  stateMachineSetConfig(config) {
    this._stateMachineConfig = config;
  }
  /**
   * @experimental
   * Start the state machine
   * @returns true if the state machine was started successfully
   */
  stateMachineStart() {
    if (this._dotLottieCore === null) return false;
    const started = this._dotLottieCore.sm_start(
      this._stateMachineConfig?.openUrlPolicy?.requireUserInteraction ?? true,
      this._stateMachineConfig?.openUrlPolicy?.whitelist ?? []
    );
    this._drainSmEvents();
    if (started) {
      this._isStateMachineRunning = true;
      this._setupStateMachineListeners();
      this._startAnimationLoop();
    }
    return started;
  }
  /**
   * @experimental
   * Stop the state machine
   * @returns true if the state machine was stopped successfully
   */
  stateMachineStop() {
    if (!this._dotLottieCore) return false;
    const stopped = this._dotLottieCore.sm_stop();
    this._drainSmEvents();
    if (stopped) {
      this._isStateMachineRunning = false;
      this._cleanupStateMachineListeners();
      if (this._dotLottieCore.status() !== Status.Playing) {
        this._stopAnimationLoop();
      }
    }
    return stopped;
  }
  /**
   * @experimental
   * Get the current status of the state machine
   * @returns The current status of the state machine as a string
   */
  stateMachineGetStatus() {
    return this._dotLottieCore?.sm_status() ?? "";
  }
  /**
   * @experimental
   * Get the current state of the state machine
   * @returns The current state of the state machine as a string
   */
  stateMachineGetCurrentState() {
    return this._dotLottieCore?.sm_current_state() ?? "";
  }
  /**
   * @experimental
   * Get the active state machine ID
   * @returns The active state machine ID as a string
   */
  stateMachineGetActiveId() {
    return this._dotLottieCore?.state_machine_id() ?? "";
  }
  /**
   * @experimental
   * Override the current state of the state machine
   * @param state - The state to override to
   * @param immediate - Whether to immediately transition to the state
   * @returns true if the state override was successful
   */
  stateMachineOverrideState(state, immediate = false) {
    return this._dotLottieCore?.sm_override_current_state(state, immediate) ?? false;
  }
  /**
   * @experimental
   * Set the seed used by the state machine's random number generator
   * @param seed - The seed value to use
   * @returns true if the seed was set successfully
   */
  stateMachineSetSeed(seed) {
    return this._dotLottieCore?.sm_set_seed(BigInt(Math.trunc(seed))) ?? false;
  }
  /**
   * @experimental
   * Get a specific state machine by ID
   * @param stateMachineId - The ID of the state machine to get
   * @returns The state machine data as a string
   */
  stateMachineGet(stateMachineId) {
    return this._dotLottieCore?.get_state_machine(stateMachineId) ?? "";
  }
  /**
   * @experimental
   * Get the list of state machine listeners
   * @returns Array of listener names
   */
  stateMachineGetListeners() {
    if (!this._dotLottieCore) return [];
    const listeners = this._dotLottieCore.sm_framework_setup();
    if (Array.isArray(listeners)) {
      return listeners;
    }
    return [];
  }
  /**
   * @experimental
   * Set a boolean input value for the state machine
   * @param name - The name of the boolean input
   * @param value - The boolean value to set
   */
  stateMachineSetBooleanInput(name, value) {
    return this._dotLottieCore?.sm_set_boolean_input(name, value) ?? false;
  }
  /**
   * @experimental
   * Set a numeric input value for the state machine
   * @param name - The name of the numeric input
   * @param value - The numeric value to set
   */
  stateMachineSetNumericInput(name, value) {
    return this._dotLottieCore?.sm_set_numeric_input(name, value) ?? false;
  }
  /**
   * @experimental
   * Set a string input value for the state machine
   * @param name - The name of the string input
   * @param value - The string value to set
   */
  stateMachineSetStringInput(name, value) {
    return this._dotLottieCore?.sm_set_string_input(name, value) ?? false;
  }
  /**
   * @experimental
   * Get a boolean input value from the state machine
   * @param name - The name of the boolean input
   * @returns The boolean value or undefined if not found
   */
  stateMachineGetBooleanInput(name) {
    return this._dotLottieCore?.sm_get_boolean_input(name) ?? void 0;
  }
  /**
   * @experimental
   * Get a numeric input value from the state machine
   * @param name - The name of the numeric input
   * @returns The numeric value or undefined if not found
   */
  stateMachineGetNumericInput(name) {
    return this._dotLottieCore?.sm_get_numeric_input(name) ?? void 0;
  }
  /**
   * @experimental
   * Get a string input value from the state machine
   * @param name - The name of the string input
   * @returns The string value or undefined if not found
   */
  stateMachineGetStringInput(name) {
    return this._dotLottieCore?.sm_get_string_input(name) ?? void 0;
  }
  /**
   * @experimental
   * Get all the inputs of the current state machine.
   * @returns An array of input keys followed by its type at n+1.
   */
  stateMachineGetInputs() {
    if (!this._dotLottieCore) return [];
    const inputs = this._dotLottieCore.sm_get_inputs();
    if (Array.isArray(inputs)) {
      return inputs;
    }
    return [];
  }
  /**
   * @experimental
   * Reset a state machine input to the initial value from its definition
   * @param name - The name of the input to reset
   */
  stateMachineResetInput(name) {
    this._dotLottieCore?.sm_reset_input(name);
  }
  /**
   * @experimental
   * Fire an event in the state machine
   * @param name - The name of the event to fire
   */
  stateMachineFireEvent(name) {
    this._dotLottieCore?.sm_fire(name);
  }
  /**
   * @experimental
   * Post a click event to the state machine
   * @param x - The x coordinate of the click
   * @param y - The y coordinate of the click
   */
  stateMachinePostClickEvent(x, y) {
    this._dotLottieCore?.sm_post_click(x, y);
  }
  /**
   * @experimental
   * Post a pointer up event to the state machine
   * @param x - The x coordinate of the pointer
   * @param y - The y coordinate of the pointer
   */
  stateMachinePostPointerUpEvent(x, y) {
    this._dotLottieCore?.sm_post_pointer_up(x, y);
  }
  /**
   * @experimental
   * Post a pointer down event to the state machine
   * @param x - The x coordinate of the pointer
   * @param y - The y coordinate of the pointer
   */
  stateMachinePostPointerDownEvent(x, y) {
    this._dotLottieCore?.sm_post_pointer_down(x, y);
  }
  /**
   * @experimental
   * Post a pointer move event to the state machine
   * @param x - The x coordinate of the pointer
   * @param y - The y coordinate of the pointer
   */
  stateMachinePostPointerMoveEvent(x, y) {
    this._dotLottieCore?.sm_post_pointer_move(x, y);
  }
  /**
   * @experimental
   * Post a pointer enter event to the state machine
   * @param x - The x coordinate of the pointer
   * @param y - The y coordinate of the pointer
   */
  stateMachinePostPointerEnterEvent(x, y) {
    this._dotLottieCore?.sm_post_pointer_enter(x, y);
  }
  /**
   * @experimental
   * Post a pointer exit event to the state machine
   * @param x - The x coordinate of the pointer
   * @param y - The y coordinate of the pointer
   */
  stateMachinePostPointerExitEvent(x, y) {
    this._dotLottieCore?.sm_post_pointer_exit(x, y);
  }
  _onClick(event) {
    const position = getPointerPosition(event);
    if (position) {
      this.stateMachinePostClickEvent(position.x, position.y);
    }
  }
  _onPointerUp(event) {
    const position = getPointerPosition(event);
    if (position) {
      this.stateMachinePostPointerUpEvent(position.x, position.y);
    }
  }
  _onPointerDown(event) {
    const position = getPointerPosition(event);
    if (position) {
      this.stateMachinePostPointerDownEvent(position.x, position.y);
    }
  }
  _onPointerMove(event) {
    const position = getPointerPosition(event);
    if (position) {
      this.stateMachinePostPointerMoveEvent(position.x, position.y);
    }
  }
  _onPointerEnter(event) {
    const position = getPointerPosition(event);
    if (position) {
      this.stateMachinePostPointerEnterEvent(position.x, position.y);
    }
  }
  _onPointerLeave(event) {
    const position = getPointerPosition(event);
    if (position) {
      this.stateMachinePostPointerExitEvent(position.x, position.y);
    }
  }
  _setupStateMachineListeners() {
    if (IS_BROWSER && this._canvas instanceof HTMLCanvasElement && this._dotLottieCore !== null && this.isLoaded) {
      const listeners = this.stateMachineGetListeners();
      this._cleanupStateMachineListeners();
      if (listeners.includes("Click")) {
        this._boundOnClick = this._onClick.bind(this);
        this._canvas.addEventListener("click", this._boundOnClick);
      }
      if (listeners.includes("PointerUp")) {
        this._boundOnPointerUp = this._onPointerUp.bind(this);
        this._canvas.addEventListener("pointerup", this._boundOnPointerUp);
      }
      if (listeners.includes("PointerDown")) {
        this._boundOnPointerDown = this._onPointerDown.bind(this);
        this._canvas.addEventListener("pointerdown", this._boundOnPointerDown);
      }
      if (listeners.includes("PointerMove")) {
        this._boundOnPointerMove = this._onPointerMove.bind(this);
        this._canvas.addEventListener("pointermove", this._boundOnPointerMove);
      }
      if (listeners.includes("PointerEnter")) {
        this._boundOnPointerEnter = this._onPointerEnter.bind(this);
        this._canvas.addEventListener("pointerenter", this._boundOnPointerEnter);
      }
      if (listeners.includes("PointerExit")) {
        this._boundOnPointerLeave = this._onPointerLeave.bind(this);
        this._canvas.addEventListener("pointerleave", this._boundOnPointerLeave);
      }
    }
  }
  _cleanupStateMachineListeners() {
    if (IS_BROWSER && this._canvas instanceof HTMLCanvasElement) {
      if (this._boundOnClick) {
        this._canvas.removeEventListener("click", this._boundOnClick);
        this._boundOnClick = null;
      }
      if (this._boundOnPointerUp) {
        this._canvas.removeEventListener("pointerup", this._boundOnPointerUp);
        this._boundOnPointerUp = null;
      }
      if (this._boundOnPointerDown) {
        this._canvas.removeEventListener("pointerdown", this._boundOnPointerDown);
        this._boundOnPointerDown = null;
      }
      if (this._boundOnPointerMove) {
        this._canvas.removeEventListener("pointermove", this._boundOnPointerMove);
        this._boundOnPointerMove = null;
      }
      if (this._boundOnPointerEnter) {
        this._canvas.removeEventListener("pointerenter", this._boundOnPointerEnter);
        this._boundOnPointerEnter = null;
      }
      if (this._boundOnPointerLeave) {
        this._canvas.removeEventListener("pointerleave", this._boundOnPointerLeave);
        this._boundOnPointerLeave = null;
      }
    }
  }
  // #endregion
};
export {
  DotLottie
};
