var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// node_modules/unenv/dist/runtime/_internal/utils.mjs
// @__NO_SIDE_EFFECTS__
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
__name(createNotImplementedError, "createNotImplementedError");
// @__NO_SIDE_EFFECTS__
function notImplemented(name) {
  const fn = /* @__PURE__ */ __name(() => {
    throw /* @__PURE__ */ createNotImplementedError(name);
  }, "fn");
  return Object.assign(fn, { __unenv__: true });
}
__name(notImplemented, "notImplemented");
// @__NO_SIDE_EFFECTS__
function notImplementedClass(name) {
  return class {
    __unenv__ = true;
    constructor() {
      throw new Error(`[unenv] ${name} is not implemented yet!`);
    }
  };
}
__name(notImplementedClass, "notImplementedClass");

// node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs
var _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
var _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
var nodeTiming = {
  name: "node",
  entryType: "node",
  startTime: 0,
  duration: 0,
  nodeStart: 0,
  v8Start: 0,
  bootstrapComplete: 0,
  environment: 0,
  loopStart: 0,
  loopExit: 0,
  idleTime: 0,
  uvMetricsInfo: {
    loopCount: 0,
    events: 0,
    eventsWaiting: 0
  },
  detail: void 0,
  toJSON() {
    return this;
  }
};
var PerformanceEntry = class {
  static {
    __name(this, "PerformanceEntry");
  }
  __unenv__ = true;
  detail;
  entryType = "event";
  name;
  startTime;
  constructor(name, options) {
    this.name = name;
    this.startTime = options?.startTime || _performanceNow();
    this.detail = options?.detail;
  }
  get duration() {
    return _performanceNow() - this.startTime;
  }
  toJSON() {
    return {
      name: this.name,
      entryType: this.entryType,
      startTime: this.startTime,
      duration: this.duration,
      detail: this.detail
    };
  }
};
var PerformanceMark = class PerformanceMark2 extends PerformanceEntry {
  static {
    __name(this, "PerformanceMark");
  }
  entryType = "mark";
  constructor() {
    super(...arguments);
  }
  get duration() {
    return 0;
  }
};
var PerformanceMeasure = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceMeasure");
  }
  entryType = "measure";
};
var PerformanceResourceTiming = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceResourceTiming");
  }
  entryType = "resource";
  serverTiming = [];
  connectEnd = 0;
  connectStart = 0;
  decodedBodySize = 0;
  domainLookupEnd = 0;
  domainLookupStart = 0;
  encodedBodySize = 0;
  fetchStart = 0;
  initiatorType = "";
  name = "";
  nextHopProtocol = "";
  redirectEnd = 0;
  redirectStart = 0;
  requestStart = 0;
  responseEnd = 0;
  responseStart = 0;
  secureConnectionStart = 0;
  startTime = 0;
  transferSize = 0;
  workerStart = 0;
  responseStatus = 0;
};
var PerformanceObserverEntryList = class {
  static {
    __name(this, "PerformanceObserverEntryList");
  }
  __unenv__ = true;
  getEntries() {
    return [];
  }
  getEntriesByName(_name, _type) {
    return [];
  }
  getEntriesByType(type) {
    return [];
  }
};
var Performance = class {
  static {
    __name(this, "Performance");
  }
  __unenv__ = true;
  timeOrigin = _timeOrigin;
  eventCounts = /* @__PURE__ */ new Map();
  _entries = [];
  _resourceTimingBufferSize = 0;
  navigation = void 0;
  timing = void 0;
  timerify(_fn, _options) {
    throw createNotImplementedError("Performance.timerify");
  }
  get nodeTiming() {
    return nodeTiming;
  }
  eventLoopUtilization() {
    return {};
  }
  markResourceTiming() {
    return new PerformanceResourceTiming("");
  }
  onresourcetimingbufferfull = null;
  now() {
    if (this.timeOrigin === _timeOrigin) {
      return _performanceNow();
    }
    return Date.now() - this.timeOrigin;
  }
  clearMarks(markName) {
    this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => e.entryType !== "mark");
  }
  clearMeasures(measureName) {
    this._entries = measureName ? this._entries.filter((e) => e.name !== measureName) : this._entries.filter((e) => e.entryType !== "measure");
  }
  clearResourceTimings() {
    this._entries = this._entries.filter((e) => e.entryType !== "resource" || e.entryType !== "navigation");
  }
  getEntries() {
    return this._entries;
  }
  getEntriesByName(name, type) {
    return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
  }
  getEntriesByType(type) {
    return this._entries.filter((e) => e.entryType === type);
  }
  mark(name, options) {
    const entry = new PerformanceMark(name, options);
    this._entries.push(entry);
    return entry;
  }
  measure(measureName, startOrMeasureOptions, endMark) {
    let start;
    let end;
    if (typeof startOrMeasureOptions === "string") {
      start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
      end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
    } else {
      start = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
      end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
    }
    const entry = new PerformanceMeasure(measureName, {
      startTime: start,
      detail: {
        start,
        end
      }
    });
    this._entries.push(entry);
    return entry;
  }
  setResourceTimingBufferSize(maxSize) {
    this._resourceTimingBufferSize = maxSize;
  }
  addEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.addEventListener");
  }
  removeEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.removeEventListener");
  }
  dispatchEvent(event) {
    throw createNotImplementedError("Performance.dispatchEvent");
  }
  toJSON() {
    return this;
  }
};
var PerformanceObserver = class {
  static {
    __name(this, "PerformanceObserver");
  }
  __unenv__ = true;
  static supportedEntryTypes = [];
  _callback = null;
  constructor(callback) {
    this._callback = callback;
  }
  takeRecords() {
    return [];
  }
  disconnect() {
    throw createNotImplementedError("PerformanceObserver.disconnect");
  }
  observe(options) {
    throw createNotImplementedError("PerformanceObserver.observe");
  }
  bind(fn) {
    return fn;
  }
  runInAsyncScope(fn, thisArg, ...args) {
    return fn.call(thisArg, ...args);
  }
  asyncId() {
    return 0;
  }
  triggerAsyncId() {
    return 0;
  }
  emitDestroy() {
    return this;
  }
};
var performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();

// node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs
if (!("__unenv__" in performance)) {
  const proto = Performance.prototype;
  for (const key of Object.getOwnPropertyNames(proto)) {
    if (key !== "constructor" && !(key in performance)) {
      const desc = Object.getOwnPropertyDescriptor(proto, key);
      if (desc) {
        Object.defineProperty(performance, key, desc);
      }
    }
  }
}
globalThis.performance = performance;
globalThis.Performance = Performance;
globalThis.PerformanceEntry = PerformanceEntry;
globalThis.PerformanceMark = PerformanceMark;
globalThis.PerformanceMeasure = PerformanceMeasure;
globalThis.PerformanceObserver = PerformanceObserver;
globalThis.PerformanceObserverEntryList = PerformanceObserverEntryList;
globalThis.PerformanceResourceTiming = PerformanceResourceTiming;

// node_modules/unenv/dist/runtime/node/console.mjs
import { Writable } from "node:stream";

// node_modules/unenv/dist/runtime/mock/noop.mjs
var noop_default = Object.assign(() => {
}, { __unenv__: true });

// node_modules/unenv/dist/runtime/node/console.mjs
var _console = globalThis.console;
var _ignoreErrors = true;
var _stderr = new Writable();
var _stdout = new Writable();
var log = _console?.log ?? noop_default;
var info = _console?.info ?? log;
var trace = _console?.trace ?? info;
var debug = _console?.debug ?? log;
var table = _console?.table ?? log;
var error = _console?.error ?? log;
var warn = _console?.warn ?? error;
var createTask = _console?.createTask ?? /* @__PURE__ */ notImplemented("console.createTask");
var clear = _console?.clear ?? noop_default;
var count = _console?.count ?? noop_default;
var countReset = _console?.countReset ?? noop_default;
var dir = _console?.dir ?? noop_default;
var dirxml = _console?.dirxml ?? noop_default;
var group = _console?.group ?? noop_default;
var groupEnd = _console?.groupEnd ?? noop_default;
var groupCollapsed = _console?.groupCollapsed ?? noop_default;
var profile = _console?.profile ?? noop_default;
var profileEnd = _console?.profileEnd ?? noop_default;
var time = _console?.time ?? noop_default;
var timeEnd = _console?.timeEnd ?? noop_default;
var timeLog = _console?.timeLog ?? noop_default;
var timeStamp = _console?.timeStamp ?? noop_default;
var Console = _console?.Console ?? /* @__PURE__ */ notImplementedClass("console.Console");
var _times = /* @__PURE__ */ new Map();
var _stdoutErrorHandler = noop_default;
var _stderrErrorHandler = noop_default;

// node_modules/@cloudflare/unenv-preset/dist/runtime/node/console.mjs
var workerdConsole = globalThis["console"];
var {
  assert,
  clear: clear2,
  // @ts-expect-error undocumented public API
  context,
  count: count2,
  countReset: countReset2,
  // @ts-expect-error undocumented public API
  createTask: createTask2,
  debug: debug2,
  dir: dir2,
  dirxml: dirxml2,
  error: error2,
  group: group2,
  groupCollapsed: groupCollapsed2,
  groupEnd: groupEnd2,
  info: info2,
  log: log2,
  profile: profile2,
  profileEnd: profileEnd2,
  table: table2,
  time: time2,
  timeEnd: timeEnd2,
  timeLog: timeLog2,
  timeStamp: timeStamp2,
  trace: trace2,
  warn: warn2
} = workerdConsole;
Object.assign(workerdConsole, {
  Console,
  _ignoreErrors,
  _stderr,
  _stderrErrorHandler,
  _stdout,
  _stdoutErrorHandler,
  _times
});
var console_default = workerdConsole;

// node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-console
globalThis.console = console_default;

// node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs
var hrtime = /* @__PURE__ */ Object.assign(/* @__PURE__ */ __name(function hrtime2(startTime) {
  const now = Date.now();
  const seconds = Math.trunc(now / 1e3);
  const nanos = now % 1e3 * 1e6;
  if (startTime) {
    let diffSeconds = seconds - startTime[0];
    let diffNanos = nanos - startTime[0];
    if (diffNanos < 0) {
      diffSeconds = diffSeconds - 1;
      diffNanos = 1e9 + diffNanos;
    }
    return [diffSeconds, diffNanos];
  }
  return [seconds, nanos];
}, "hrtime"), { bigint: /* @__PURE__ */ __name(function bigint() {
  return BigInt(Date.now() * 1e6);
}, "bigint") });

// node_modules/unenv/dist/runtime/node/internal/process/process.mjs
import { EventEmitter } from "node:events";

// node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs
var ReadStream = class {
  static {
    __name(this, "ReadStream");
  }
  fd;
  isRaw = false;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  setRawMode(mode) {
    this.isRaw = mode;
    return this;
  }
};

// node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs
var WriteStream = class {
  static {
    __name(this, "WriteStream");
  }
  fd;
  columns = 80;
  rows = 24;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  clearLine(dir3, callback) {
    callback && callback();
    return false;
  }
  clearScreenDown(callback) {
    callback && callback();
    return false;
  }
  cursorTo(x, y, callback) {
    callback && typeof callback === "function" && callback();
    return false;
  }
  moveCursor(dx, dy, callback) {
    callback && callback();
    return false;
  }
  getColorDepth(env2) {
    return 1;
  }
  hasColors(count3, env2) {
    return false;
  }
  getWindowSize() {
    return [this.columns, this.rows];
  }
  write(str, encoding, cb) {
    if (str instanceof Uint8Array) {
      str = new TextDecoder().decode(str);
    }
    try {
      console.log(str);
    } catch {
    }
    cb && typeof cb === "function" && cb();
    return false;
  }
};

// node_modules/unenv/dist/runtime/node/internal/process/node-version.mjs
var NODE_VERSION = "22.14.0";

// node_modules/unenv/dist/runtime/node/internal/process/process.mjs
var Process = class _Process extends EventEmitter {
  static {
    __name(this, "Process");
  }
  env;
  hrtime;
  nextTick;
  constructor(impl) {
    super();
    this.env = impl.env;
    this.hrtime = impl.hrtime;
    this.nextTick = impl.nextTick;
    for (const prop of [...Object.getOwnPropertyNames(_Process.prototype), ...Object.getOwnPropertyNames(EventEmitter.prototype)]) {
      const value = this[prop];
      if (typeof value === "function") {
        this[prop] = value.bind(this);
      }
    }
  }
  // --- event emitter ---
  emitWarning(warning, type, code) {
    console.warn(`${code ? `[${code}] ` : ""}${type ? `${type}: ` : ""}${warning}`);
  }
  emit(...args) {
    return super.emit(...args);
  }
  listeners(eventName) {
    return super.listeners(eventName);
  }
  // --- stdio (lazy initializers) ---
  #stdin;
  #stdout;
  #stderr;
  get stdin() {
    return this.#stdin ??= new ReadStream(0);
  }
  get stdout() {
    return this.#stdout ??= new WriteStream(1);
  }
  get stderr() {
    return this.#stderr ??= new WriteStream(2);
  }
  // --- cwd ---
  #cwd = "/";
  chdir(cwd2) {
    this.#cwd = cwd2;
  }
  cwd() {
    return this.#cwd;
  }
  // --- dummy props and getters ---
  arch = "";
  platform = "";
  argv = [];
  argv0 = "";
  execArgv = [];
  execPath = "";
  title = "";
  pid = 200;
  ppid = 100;
  get version() {
    return `v${NODE_VERSION}`;
  }
  get versions() {
    return { node: NODE_VERSION };
  }
  get allowedNodeEnvironmentFlags() {
    return /* @__PURE__ */ new Set();
  }
  get sourceMapsEnabled() {
    return false;
  }
  get debugPort() {
    return 0;
  }
  get throwDeprecation() {
    return false;
  }
  get traceDeprecation() {
    return false;
  }
  get features() {
    return {};
  }
  get release() {
    return {};
  }
  get connected() {
    return false;
  }
  get config() {
    return {};
  }
  get moduleLoadList() {
    return [];
  }
  constrainedMemory() {
    return 0;
  }
  availableMemory() {
    return 0;
  }
  uptime() {
    return 0;
  }
  resourceUsage() {
    return {};
  }
  // --- noop methods ---
  ref() {
  }
  unref() {
  }
  // --- unimplemented methods ---
  umask() {
    throw createNotImplementedError("process.umask");
  }
  getBuiltinModule() {
    return void 0;
  }
  getActiveResourcesInfo() {
    throw createNotImplementedError("process.getActiveResourcesInfo");
  }
  exit() {
    throw createNotImplementedError("process.exit");
  }
  reallyExit() {
    throw createNotImplementedError("process.reallyExit");
  }
  kill() {
    throw createNotImplementedError("process.kill");
  }
  abort() {
    throw createNotImplementedError("process.abort");
  }
  dlopen() {
    throw createNotImplementedError("process.dlopen");
  }
  setSourceMapsEnabled() {
    throw createNotImplementedError("process.setSourceMapsEnabled");
  }
  loadEnvFile() {
    throw createNotImplementedError("process.loadEnvFile");
  }
  disconnect() {
    throw createNotImplementedError("process.disconnect");
  }
  cpuUsage() {
    throw createNotImplementedError("process.cpuUsage");
  }
  setUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
  }
  hasUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
  }
  initgroups() {
    throw createNotImplementedError("process.initgroups");
  }
  openStdin() {
    throw createNotImplementedError("process.openStdin");
  }
  assert() {
    throw createNotImplementedError("process.assert");
  }
  binding() {
    throw createNotImplementedError("process.binding");
  }
  // --- attached interfaces ---
  permission = { has: /* @__PURE__ */ notImplemented("process.permission.has") };
  report = {
    directory: "",
    filename: "",
    signal: "SIGUSR2",
    compact: false,
    reportOnFatalError: false,
    reportOnSignal: false,
    reportOnUncaughtException: false,
    getReport: /* @__PURE__ */ notImplemented("process.report.getReport"),
    writeReport: /* @__PURE__ */ notImplemented("process.report.writeReport")
  };
  finalization = {
    register: /* @__PURE__ */ notImplemented("process.finalization.register"),
    unregister: /* @__PURE__ */ notImplemented("process.finalization.unregister"),
    registerBeforeExit: /* @__PURE__ */ notImplemented("process.finalization.registerBeforeExit")
  };
  memoryUsage = Object.assign(() => ({
    arrayBuffers: 0,
    rss: 0,
    external: 0,
    heapTotal: 0,
    heapUsed: 0
  }), { rss: /* @__PURE__ */ __name(() => 0, "rss") });
  // --- undefined props ---
  mainModule = void 0;
  domain = void 0;
  // optional
  send = void 0;
  exitCode = void 0;
  channel = void 0;
  getegid = void 0;
  geteuid = void 0;
  getgid = void 0;
  getgroups = void 0;
  getuid = void 0;
  setegid = void 0;
  seteuid = void 0;
  setgid = void 0;
  setgroups = void 0;
  setuid = void 0;
  // internals
  _events = void 0;
  _eventsCount = void 0;
  _exiting = void 0;
  _maxListeners = void 0;
  _debugEnd = void 0;
  _debugProcess = void 0;
  _fatalException = void 0;
  _getActiveHandles = void 0;
  _getActiveRequests = void 0;
  _kill = void 0;
  _preload_modules = void 0;
  _rawDebug = void 0;
  _startProfilerIdleNotifier = void 0;
  _stopProfilerIdleNotifier = void 0;
  _tickCallback = void 0;
  _disconnect = void 0;
  _handleQueue = void 0;
  _pendingMessage = void 0;
  _channel = void 0;
  _send = void 0;
  _linkedBinding = void 0;
};

// node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs
var globalProcess = globalThis["process"];
var getBuiltinModule = globalProcess.getBuiltinModule;
var workerdProcess = getBuiltinModule("node:process");
var unenvProcess = new Process({
  env: globalProcess.env,
  hrtime,
  // `nextTick` is available from workerd process v1
  nextTick: workerdProcess.nextTick
});
var { exit, features, platform } = workerdProcess;
var {
  _channel,
  _debugEnd,
  _debugProcess,
  _disconnect,
  _events,
  _eventsCount,
  _exiting,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _handleQueue,
  _kill,
  _linkedBinding,
  _maxListeners,
  _pendingMessage,
  _preload_modules,
  _rawDebug,
  _send,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  arch,
  argv,
  argv0,
  assert: assert2,
  availableMemory,
  binding,
  channel,
  chdir,
  config,
  connected,
  constrainedMemory,
  cpuUsage,
  cwd,
  debugPort,
  disconnect,
  dlopen,
  domain,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exitCode,
  finalization,
  getActiveResourcesInfo,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getMaxListeners,
  getuid,
  hasUncaughtExceptionCaptureCallback,
  hrtime: hrtime3,
  initgroups,
  kill,
  listenerCount,
  listeners,
  loadEnvFile,
  mainModule,
  memoryUsage,
  moduleLoadList,
  nextTick,
  off,
  on,
  once,
  openStdin,
  permission,
  pid,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  reallyExit,
  ref,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  send,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setMaxListeners,
  setSourceMapsEnabled,
  setuid,
  setUncaughtExceptionCaptureCallback,
  sourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  throwDeprecation,
  title,
  traceDeprecation,
  umask,
  unref,
  uptime,
  version,
  versions
} = unenvProcess;
var _process = {
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  hasUncaughtExceptionCaptureCallback,
  setUncaughtExceptionCaptureCallback,
  loadEnvFile,
  sourceMapsEnabled,
  arch,
  argv,
  argv0,
  chdir,
  config,
  connected,
  constrainedMemory,
  availableMemory,
  cpuUsage,
  cwd,
  debugPort,
  dlopen,
  disconnect,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exit,
  finalization,
  features,
  getBuiltinModule,
  getActiveResourcesInfo,
  getMaxListeners,
  hrtime: hrtime3,
  kill,
  listeners,
  listenerCount,
  memoryUsage,
  nextTick,
  on,
  off,
  once,
  pid,
  platform,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  setMaxListeners,
  setSourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  title,
  throwDeprecation,
  traceDeprecation,
  umask,
  uptime,
  version,
  versions,
  // @ts-expect-error old API
  domain,
  initgroups,
  moduleLoadList,
  reallyExit,
  openStdin,
  assert: assert2,
  binding,
  send,
  exitCode,
  channel,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getuid,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setuid,
  permission,
  mainModule,
  _events,
  _eventsCount,
  _exiting,
  _maxListeners,
  _debugEnd,
  _debugProcess,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _kill,
  _preload_modules,
  _rawDebug,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  _disconnect,
  _handleQueue,
  _pendingMessage,
  _channel,
  _send,
  _linkedBinding
};
var process_default = _process;

// node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process
globalThis.process = process_default;

// node_modules/hono/dist/compose.js
var compose = /* @__PURE__ */ __name((middleware, onError, onNotFound) => {
  return (context2, next) => {
    let index = -1;
    return dispatch(0);
    async function dispatch(i) {
      if (i <= index) {
        throw new Error("next() called multiple times");
      }
      index = i;
      let res;
      let isError = false;
      let handler;
      if (middleware[i]) {
        handler = middleware[i][0][0];
        context2.req.routeIndex = i;
      } else {
        handler = i === middleware.length && next || void 0;
      }
      if (handler) {
        try {
          res = await handler(context2, () => dispatch(i + 1));
        } catch (err) {
          if (err instanceof Error && onError) {
            context2.error = err;
            res = await onError(err, context2);
            isError = true;
          } else {
            throw err;
          }
        }
      } else {
        if (context2.finalized === false && onNotFound) {
          res = await onNotFound(context2);
        }
      }
      if (res && (context2.finalized === false || isError)) {
        context2.res = res;
      }
      return context2;
    }
    __name(dispatch, "dispatch");
  };
}, "compose");

// node_modules/hono/dist/request/constants.js
var GET_MATCH_RESULT = /* @__PURE__ */ Symbol();

// node_modules/hono/dist/utils/buffer.js
var bufferToFormData = /* @__PURE__ */ __name((arrayBuffer, contentType) => {
  const response = new Response(arrayBuffer, {
    headers: {
      // Normalize the media type (case-insensitive) while keeping parameters like the boundary
      "Content-Type": contentType.replace(/^[^;]+/, (mediaType) => mediaType.toLowerCase())
    }
  });
  return response.formData();
}, "bufferToFormData");

// node_modules/hono/dist/utils/body.js
var isRawRequest = /* @__PURE__ */ __name((request) => "headers" in request, "isRawRequest");
var parseBody = /* @__PURE__ */ __name(async (request, options = /* @__PURE__ */ Object.create(null)) => {
  const { all = false, dot = false } = options;
  const headers = isRawRequest(request) ? request.headers : request.raw.headers;
  const contentType = headers.get("Content-Type");
  const mediaType = contentType?.split(";")[0].trim().toLowerCase();
  if (mediaType === "multipart/form-data" || mediaType === "application/x-www-form-urlencoded") {
    return parseFormData(request, { all, dot });
  }
  return {};
}, "parseBody");
async function parseFormData(request, options) {
  const headers = isRawRequest(request) ? request.headers : request.raw.headers;
  const arrayBuffer = await request.arrayBuffer();
  const formDataPromise = bufferToFormData(arrayBuffer, headers.get("Content-Type") || "");
  if (!isRawRequest(request)) {
    request.bodyCache.formData = formDataPromise;
  }
  const formData = await formDataPromise;
  if (formData) {
    return convertFormDataToBodyData(formData, options);
  }
  return {};
}
__name(parseFormData, "parseFormData");
function convertFormDataToBodyData(formData, options) {
  const form2 = /* @__PURE__ */ Object.create(null);
  formData.forEach((value, key) => {
    const shouldParseAllValues = options.all || key.endsWith("[]");
    if (!shouldParseAllValues) {
      form2[key] = value;
    } else {
      handleParsingAllValues(form2, key, value);
    }
  });
  if (options.dot) {
    Object.entries(form2).forEach(([key, value]) => {
      const shouldParseDotValues = key.includes(".");
      if (shouldParseDotValues) {
        handleParsingNestedValues(form2, key, value);
        delete form2[key];
      }
    });
  }
  return form2;
}
__name(convertFormDataToBodyData, "convertFormDataToBodyData");
var handleParsingAllValues = /* @__PURE__ */ __name((form2, key, value) => {
  if (form2[key] !== void 0) {
    if (Array.isArray(form2[key])) {
      ;
      form2[key].push(value);
    } else {
      form2[key] = [form2[key], value];
    }
  } else {
    if (!key.endsWith("[]")) {
      form2[key] = value;
    } else {
      form2[key] = [value];
    }
  }
}, "handleParsingAllValues");
var handleParsingNestedValues = /* @__PURE__ */ __name((form2, key, value) => {
  if (/(?:^|\.)__proto__\./.test(key)) {
    return;
  }
  let nestedForm = form2;
  const keys = key.split(".");
  keys.forEach((key2, index) => {
    if (index === keys.length - 1) {
      nestedForm[key2] = value;
    } else {
      if (!nestedForm[key2] || typeof nestedForm[key2] !== "object" || Array.isArray(nestedForm[key2]) || nestedForm[key2] instanceof File) {
        nestedForm[key2] = /* @__PURE__ */ Object.create(null);
      }
      nestedForm = nestedForm[key2];
    }
  });
}, "handleParsingNestedValues");

// node_modules/hono/dist/utils/url.js
var splitPath = /* @__PURE__ */ __name((path) => {
  const paths = path.split("/");
  if (paths[0] === "") {
    paths.shift();
  }
  return paths;
}, "splitPath");
var splitRoutingPath = /* @__PURE__ */ __name((routePath) => {
  const { groups, path } = extractGroupsFromPath(routePath);
  const paths = splitPath(path);
  return replaceGroupMarks(paths, groups);
}, "splitRoutingPath");
var extractGroupsFromPath = /* @__PURE__ */ __name((path) => {
  const groups = [];
  path = path.replace(/\{[^}]+\}/g, (match2, index) => {
    const mark = `@${index}`;
    groups.push([mark, match2]);
    return mark;
  });
  return { groups, path };
}, "extractGroupsFromPath");
var replaceGroupMarks = /* @__PURE__ */ __name((paths, groups) => {
  for (let i = groups.length - 1; i >= 0; i--) {
    const [mark] = groups[i];
    for (let j = paths.length - 1; j >= 0; j--) {
      if (paths[j].includes(mark)) {
        paths[j] = paths[j].replace(mark, groups[i][1]);
        break;
      }
    }
  }
  return paths;
}, "replaceGroupMarks");
var patternCache = {};
var getPattern = /* @__PURE__ */ __name((label, next) => {
  if (label === "*") {
    return "*";
  }
  const match2 = label.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
  if (match2) {
    const cacheKey = `${label}#${next}`;
    if (!patternCache[cacheKey]) {
      if (match2[2]) {
        patternCache[cacheKey] = next && next[0] !== ":" && next[0] !== "*" ? [cacheKey, match2[1], new RegExp(`^${match2[2]}(?=/${next})`)] : [label, match2[1], new RegExp(`^${match2[2]}$`)];
      } else {
        patternCache[cacheKey] = [label, match2[1], true];
      }
    }
    return patternCache[cacheKey];
  }
  return null;
}, "getPattern");
var tryDecode = /* @__PURE__ */ __name((str, decoder) => {
  try {
    return decoder(str);
  } catch {
    return str.replace(/(?:%[0-9A-Fa-f]{2})+/g, (match2) => {
      try {
        return decoder(match2);
      } catch {
        return match2;
      }
    });
  }
}, "tryDecode");
var tryDecodeURI = /* @__PURE__ */ __name((str) => tryDecode(str, decodeURI), "tryDecodeURI");
var getPath = /* @__PURE__ */ __name((request) => {
  const url = request.url;
  const start = url.indexOf("/", url.indexOf(":") + 4);
  let i = start;
  for (; i < url.length; i++) {
    const charCode = url.charCodeAt(i);
    if (charCode === 37) {
      const queryIndex = url.indexOf("?", i);
      const hashIndex = url.indexOf("#", i);
      const end = queryIndex === -1 ? hashIndex === -1 ? void 0 : hashIndex : hashIndex === -1 ? queryIndex : Math.min(queryIndex, hashIndex);
      const path = url.slice(start, end);
      return tryDecodeURI(path.includes("%25") ? path.replace(/%25/g, "%2525") : path);
    } else if (charCode === 63 || charCode === 35) {
      break;
    }
  }
  return url.slice(start, i);
}, "getPath");
var getPathNoStrict = /* @__PURE__ */ __name((request) => {
  const result = getPath(request);
  return result.length > 1 && result.at(-1) === "/" ? result.slice(0, -1) : result;
}, "getPathNoStrict");
var mergePath = /* @__PURE__ */ __name((base, sub, ...rest) => {
  if (rest.length) {
    sub = mergePath(sub, ...rest);
  }
  return `${base?.[0] === "/" ? "" : "/"}${base}${sub === "/" ? "" : `${base?.at(-1) === "/" ? "" : "/"}${sub?.[0] === "/" ? sub.slice(1) : sub}`}`;
}, "mergePath");
var checkOptionalParameter = /* @__PURE__ */ __name((path) => {
  if (path.charCodeAt(path.length - 1) !== 63 || !path.includes(":")) {
    return null;
  }
  const segments = path.split("/");
  const results = [];
  let basePath = "";
  segments.forEach((segment) => {
    if (segment !== "" && !/\:/.test(segment)) {
      basePath += "/" + segment;
    } else if (/\:/.test(segment)) {
      if (/\?/.test(segment)) {
        if (results.length === 0 && basePath === "") {
          results.push("/");
        } else {
          results.push(basePath);
        }
        const optionalSegment = segment.replace("?", "");
        basePath += "/" + optionalSegment;
        results.push(basePath);
      } else {
        basePath += "/" + segment;
      }
    }
  });
  return results.filter((v, i, a) => a.indexOf(v) === i);
}, "checkOptionalParameter");
var _decodeURI = /* @__PURE__ */ __name((value) => {
  if (!/[%+]/.test(value)) {
    return value;
  }
  if (value.indexOf("+") !== -1) {
    value = value.replace(/\+/g, " ");
  }
  return value.indexOf("%") !== -1 ? tryDecode(value, decodeURIComponent_) : value;
}, "_decodeURI");
var _getQueryParam = /* @__PURE__ */ __name((url, key, multiple) => {
  let encoded;
  if (!multiple && key && !/[%+]/.test(key)) {
    let keyIndex2 = url.indexOf("?", 8);
    if (keyIndex2 === -1) {
      return void 0;
    }
    if (!url.startsWith(key, keyIndex2 + 1)) {
      keyIndex2 = url.indexOf(`&${key}`, keyIndex2 + 1);
    }
    while (keyIndex2 !== -1) {
      const trailingKeyCode = url.charCodeAt(keyIndex2 + key.length + 1);
      if (trailingKeyCode === 61) {
        const valueIndex = keyIndex2 + key.length + 2;
        const endIndex = url.indexOf("&", valueIndex);
        return _decodeURI(url.slice(valueIndex, endIndex === -1 ? void 0 : endIndex));
      } else if (trailingKeyCode == 38 || isNaN(trailingKeyCode)) {
        return "";
      }
      keyIndex2 = url.indexOf(`&${key}`, keyIndex2 + 1);
    }
    encoded = /[%+]/.test(url);
    if (!encoded) {
      return void 0;
    }
  }
  const results = {};
  encoded ??= /[%+]/.test(url);
  let keyIndex = url.indexOf("?", 8);
  while (keyIndex !== -1) {
    const nextKeyIndex = url.indexOf("&", keyIndex + 1);
    let valueIndex = url.indexOf("=", keyIndex);
    if (valueIndex > nextKeyIndex && nextKeyIndex !== -1) {
      valueIndex = -1;
    }
    let name = url.slice(
      keyIndex + 1,
      valueIndex === -1 ? nextKeyIndex === -1 ? void 0 : nextKeyIndex : valueIndex
    );
    if (encoded) {
      name = _decodeURI(name);
    }
    keyIndex = nextKeyIndex;
    if (name === "") {
      continue;
    }
    let value;
    if (valueIndex === -1) {
      value = "";
    } else {
      value = url.slice(valueIndex + 1, nextKeyIndex === -1 ? void 0 : nextKeyIndex);
      if (encoded) {
        value = _decodeURI(value);
      }
    }
    if (multiple) {
      if (!(results[name] && Array.isArray(results[name]))) {
        results[name] = [];
      }
      ;
      results[name].push(value);
    } else {
      results[name] ??= value;
    }
  }
  return key ? results[key] : results;
}, "_getQueryParam");
var getQueryParam = _getQueryParam;
var getQueryParams = /* @__PURE__ */ __name((url, key) => {
  return _getQueryParam(url, key, true);
}, "getQueryParams");
var decodeURIComponent_ = decodeURIComponent;

// node_modules/hono/dist/request.js
var tryDecodeURIComponent = /* @__PURE__ */ __name((str) => tryDecode(str, decodeURIComponent_), "tryDecodeURIComponent");
var HonoRequest = class {
  static {
    __name(this, "HonoRequest");
  }
  /**
   * `.raw` can get the raw Request object.
   *
   * @see {@link https://hono.dev/docs/api/request#raw}
   *
   * @example
   * ```ts
   * // For Cloudflare Workers
   * app.post('/', async (c) => {
   *   const metadata = c.req.raw.cf?.hostMetadata?
   *   ...
   * })
   * ```
   */
  raw;
  #validatedData;
  // Short name of validatedData
  #matchResult;
  routeIndex = 0;
  /**
   * `.path` can get the pathname of the request.
   *
   * @see {@link https://hono.dev/docs/api/request#path}
   *
   * @example
   * ```ts
   * app.get('/about/me', (c) => {
   *   const pathname = c.req.path // `/about/me`
   * })
   * ```
   */
  path;
  bodyCache = {};
  constructor(request, path = "/", matchResult = [[]]) {
    this.raw = request;
    this.path = path;
    this.#matchResult = matchResult;
    this.#validatedData = {};
  }
  param(key) {
    return key ? this.#getDecodedParam(key) : this.#getAllDecodedParams();
  }
  #getDecodedParam(key) {
    const paramKey = this.#matchResult[0][this.routeIndex][1][key];
    const param = this.#getParamValue(paramKey);
    return param && /\%/.test(param) ? tryDecodeURIComponent(param) : param;
  }
  #getAllDecodedParams() {
    const decoded = {};
    const keys = Object.keys(this.#matchResult[0][this.routeIndex][1]);
    for (const key of keys) {
      const value = this.#getParamValue(this.#matchResult[0][this.routeIndex][1][key]);
      if (value !== void 0) {
        decoded[key] = /\%/.test(value) ? tryDecodeURIComponent(value) : value;
      }
    }
    return decoded;
  }
  #getParamValue(paramKey) {
    return this.#matchResult[1] ? this.#matchResult[1][paramKey] : paramKey;
  }
  query(key) {
    return getQueryParam(this.url, key);
  }
  queries(key) {
    return getQueryParams(this.url, key);
  }
  header(name) {
    if (name) {
      return this.raw.headers.get(name) ?? void 0;
    }
    const headerData = {};
    this.raw.headers.forEach((value, key) => {
      headerData[key] = value;
    });
    return headerData;
  }
  async parseBody(options) {
    return parseBody(this, options);
  }
  #cachedBody = /* @__PURE__ */ __name((key) => {
    const { bodyCache, raw: raw2 } = this;
    const cachedBody = bodyCache[key];
    if (cachedBody) {
      return cachedBody;
    }
    const anyCachedKey = Object.keys(bodyCache)[0];
    if (anyCachedKey) {
      return bodyCache[anyCachedKey].then((body) => {
        if (anyCachedKey === "json") {
          body = JSON.stringify(body);
        }
        return new Response(body)[key]();
      });
    }
    return bodyCache[key] = raw2[key]();
  }, "#cachedBody");
  /**
   * `.json()` can parse Request body of type `application/json`
   *
   * @see {@link https://hono.dev/docs/api/request#json}
   *
   * @example
   * ```ts
   * app.post('/entry', async (c) => {
   *   const body = await c.req.json()
   * })
   * ```
   */
  json() {
    return this.#cachedBody("text").then((text) => JSON.parse(text));
  }
  /**
   * `.text()` can parse Request body of type `text/plain`
   *
   * @see {@link https://hono.dev/docs/api/request#text}
   *
   * @example
   * ```ts
   * app.post('/entry', async (c) => {
   *   const body = await c.req.text()
   * })
   * ```
   */
  text() {
    return this.#cachedBody("text");
  }
  /**
   * `.arrayBuffer()` parse Request body as an `ArrayBuffer`
   *
   * @see {@link https://hono.dev/docs/api/request#arraybuffer}
   *
   * @example
   * ```ts
   * app.post('/entry', async (c) => {
   *   const body = await c.req.arrayBuffer()
   * })
   * ```
   */
  arrayBuffer() {
    return this.#cachedBody("arrayBuffer");
  }
  /**
   * `.bytes()` parses the request body as a `Uint8Array`.
   *
   * @see {@link https://hono.dev/docs/api/request#bytes}
   *
   * @example
   * ```ts
   * app.post('/entry', async (c) => {
   *   const body = await c.req.bytes()
   * })
   * ```
   */
  bytes() {
    return this.#cachedBody("arrayBuffer").then((buffer) => new Uint8Array(buffer));
  }
  /**
   * Parses the request body as a `Blob`.
   * @example
   * ```ts
   * app.post('/entry', async (c) => {
   *   const body = await c.req.blob();
   * });
   * ```
   * @see https://hono.dev/docs/api/request#blob
   */
  blob() {
    return this.#cachedBody("blob");
  }
  /**
   * Parses the request body as `FormData`.
   * @example
   * ```ts
   * app.post('/entry', async (c) => {
   *   const body = await c.req.formData();
   * });
   * ```
   * @see https://hono.dev/docs/api/request#formdata
   */
  formData() {
    return this.#cachedBody("formData");
  }
  /**
   * Adds validated data to the request.
   *
   * @param target - The target of the validation.
   * @param data - The validated data to add.
   */
  addValidatedData(target, data) {
    this.#validatedData[target] = data;
  }
  valid(target) {
    return this.#validatedData[target];
  }
  /**
   * `.url()` can get the request url strings.
   *
   * @see {@link https://hono.dev/docs/api/request#url}
   *
   * @example
   * ```ts
   * app.get('/about/me', (c) => {
   *   const url = c.req.url // `http://localhost:8787/about/me`
   *   ...
   * })
   * ```
   */
  get url() {
    return this.raw.url;
  }
  /**
   * `.method()` can get the method name of the request.
   *
   * @see {@link https://hono.dev/docs/api/request#method}
   *
   * @example
   * ```ts
   * app.get('/about/me', (c) => {
   *   const method = c.req.method // `GET`
   * })
   * ```
   */
  get method() {
    return this.raw.method;
  }
  get [GET_MATCH_RESULT]() {
    return this.#matchResult;
  }
  /**
   * `.matchedRoutes()` can return a matched route in the handler
   *
   * @deprecated
   *
   * Use matchedRoutes helper defined in "hono/route" instead.
   *
   * @see {@link https://hono.dev/docs/api/request#matchedroutes}
   *
   * @example
   * ```ts
   * app.use('*', async function logger(c, next) {
   *   await next()
   *   c.req.matchedRoutes.forEach(({ handler, method, path }, i) => {
   *     const name = handler.name || (handler.length < 2 ? '[handler]' : '[middleware]')
   *     console.log(
   *       method,
   *       ' ',
   *       path,
   *       ' '.repeat(Math.max(10 - path.length, 0)),
   *       name,
   *       i === c.req.routeIndex ? '<- respond from here' : ''
   *     )
   *   })
   * })
   * ```
   */
  get matchedRoutes() {
    return this.#matchResult[0].map(([[, route]]) => route);
  }
  /**
   * `routePath()` can retrieve the path registered within the handler
   *
   * @deprecated
   *
   * Use routePath helper defined in "hono/route" instead.
   *
   * @see {@link https://hono.dev/docs/api/request#routepath}
   *
   * @example
   * ```ts
   * app.get('/posts/:id', (c) => {
   *   return c.json({ path: c.req.routePath })
   * })
   * ```
   */
  get routePath() {
    return this.#matchResult[0].map(([[, route]]) => route)[this.routeIndex].path;
  }
};

// node_modules/hono/dist/utils/html.js
var HtmlEscapedCallbackPhase = {
  Stringify: 1,
  BeforeStream: 2,
  Stream: 3
};
var raw = /* @__PURE__ */ __name((value, callbacks) => {
  const escapedString = new String(value);
  escapedString.isEscaped = true;
  escapedString.callbacks = callbacks;
  return escapedString;
}, "raw");
var escapeRe = /[&<>'"]/;
var stringBufferToString = /* @__PURE__ */ __name(async (buffer, callbacks) => {
  let str = "";
  callbacks ||= [];
  const resolvedBuffer = await Promise.all(buffer);
  for (let i = resolvedBuffer.length - 1; ; i--) {
    str += resolvedBuffer[i];
    i--;
    if (i < 0) {
      break;
    }
    let r = resolvedBuffer[i];
    if (typeof r === "object") {
      callbacks.push(...r.callbacks || []);
    }
    const isEscaped = r.isEscaped;
    r = await (typeof r === "object" ? r.toString() : r);
    if (typeof r === "object") {
      callbacks.push(...r.callbacks || []);
    }
    if (r.isEscaped ?? isEscaped) {
      str += r;
    } else {
      const buf = [str];
      escapeToBuffer(r, buf);
      str = buf[0];
    }
  }
  return raw(str, callbacks);
}, "stringBufferToString");
var escapeToBuffer = /* @__PURE__ */ __name((str, buffer) => {
  const match2 = str.search(escapeRe);
  if (match2 === -1) {
    buffer[0] += str;
    return;
  }
  let escape;
  let index;
  let lastIndex = 0;
  for (index = match2; index < str.length; index++) {
    switch (str.charCodeAt(index)) {
      case 34:
        escape = "&quot;";
        break;
      case 39:
        escape = "&#39;";
        break;
      case 38:
        escape = "&amp;";
        break;
      case 60:
        escape = "&lt;";
        break;
      case 62:
        escape = "&gt;";
        break;
      default:
        continue;
    }
    buffer[0] += str.substring(lastIndex, index) + escape;
    lastIndex = index + 1;
  }
  buffer[0] += str.substring(lastIndex, index);
}, "escapeToBuffer");
var resolveCallbackSync = /* @__PURE__ */ __name((str) => {
  const callbacks = str.callbacks;
  if (!callbacks?.length) {
    return str;
  }
  const buffer = [str];
  const context2 = {};
  callbacks.forEach((c) => c({ phase: HtmlEscapedCallbackPhase.Stringify, buffer, context: context2 }));
  return buffer[0];
}, "resolveCallbackSync");
var resolveCallback = /* @__PURE__ */ __name(async (str, phase, preserveCallbacks, context2, buffer) => {
  if (typeof str === "object" && !(str instanceof String)) {
    if (!(str instanceof Promise)) {
      str = str.toString();
    }
    if (str instanceof Promise) {
      str = await str;
    }
  }
  const callbacks = str.callbacks;
  if (!callbacks?.length) {
    return Promise.resolve(str);
  }
  if (buffer) {
    buffer[0] += str;
  } else {
    buffer = [str];
  }
  const resStr = Promise.all(callbacks.map((c) => c({ phase, buffer, context: context2 }))).then(
    (res) => Promise.all(
      res.filter(Boolean).map((str2) => resolveCallback(str2, phase, false, context2, buffer))
    ).then(() => buffer[0])
  );
  if (preserveCallbacks) {
    return raw(await resStr, callbacks);
  } else {
    return resStr;
  }
}, "resolveCallback");

// node_modules/hono/dist/context.js
var TEXT_PLAIN = "text/plain; charset=UTF-8";
var setDefaultContentType = /* @__PURE__ */ __name((contentType, headers) => {
  return {
    "Content-Type": contentType,
    ...headers
  };
}, "setDefaultContentType");
var createResponseInstance = /* @__PURE__ */ __name((body, init) => new Response(body, init), "createResponseInstance");
var Context = class {
  static {
    __name(this, "Context");
  }
  #rawRequest;
  #req;
  /**
   * `.env` can get bindings (environment variables, secrets, KV namespaces, D1 database, R2 bucket etc.) in Cloudflare Workers.
   *
   * @see {@link https://hono.dev/docs/api/context#env}
   *
   * @example
   * ```ts
   * // Environment object for Cloudflare Workers
   * app.get('*', async c => {
   *   const counter = c.env.COUNTER
   * })
   * ```
   */
  env = {};
  #var;
  finalized = false;
  /**
   * `.error` can get the error object from the middleware if the Handler throws an error.
   *
   * @see {@link https://hono.dev/docs/api/context#error}
   *
   * @example
   * ```ts
   * app.use('*', async (c, next) => {
   *   await next()
   *   if (c.error) {
   *     // do something...
   *   }
   * })
   * ```
   */
  error;
  #status;
  #executionCtx;
  #res;
  #layout;
  #renderer;
  #notFoundHandler;
  #preparedHeaders;
  #matchResult;
  #path;
  /**
   * Creates an instance of the Context class.
   *
   * @param req - The Request object.
   * @param options - Optional configuration options for the context.
   */
  constructor(req, options) {
    this.#rawRequest = req;
    if (options) {
      this.#executionCtx = options.executionCtx;
      this.env = options.env;
      this.#notFoundHandler = options.notFoundHandler;
      this.#path = options.path;
      this.#matchResult = options.matchResult;
    }
  }
  /**
   * `.req` is the instance of {@link HonoRequest}.
   */
  get req() {
    this.#req ??= new HonoRequest(this.#rawRequest, this.#path, this.#matchResult);
    return this.#req;
  }
  /**
   * @see {@link https://hono.dev/docs/api/context#event}
   * The FetchEvent associated with the current request.
   *
   * @throws Will throw an error if the context does not have a FetchEvent.
   */
  get event() {
    if (this.#executionCtx && "respondWith" in this.#executionCtx) {
      return this.#executionCtx;
    } else {
      throw Error("This context has no FetchEvent");
    }
  }
  /**
   * @see {@link https://hono.dev/docs/api/context#executionctx}
   * The ExecutionContext associated with the current request.
   *
   * @throws Will throw an error if the context does not have an ExecutionContext.
   */
  get executionCtx() {
    if (this.#executionCtx) {
      return this.#executionCtx;
    } else {
      throw Error("This context has no ExecutionContext");
    }
  }
  /**
   * @see {@link https://hono.dev/docs/api/context#res}
   * The Response object for the current request.
   */
  get res() {
    return this.#res ||= createResponseInstance(null, {
      headers: this.#preparedHeaders ??= new Headers()
    });
  }
  /**
   * Sets the Response object for the current request.
   *
   * @param _res - The Response object to set.
   */
  set res(_res) {
    if (this.#res && _res) {
      _res = createResponseInstance(_res.body, _res);
      for (const [k, v] of this.#res.headers.entries()) {
        if (k === "content-type") {
          continue;
        }
        if (k === "set-cookie") {
          const cookies = this.#res.headers.getSetCookie();
          _res.headers.delete("set-cookie");
          for (const cookie of cookies) {
            _res.headers.append("set-cookie", cookie);
          }
        } else {
          _res.headers.set(k, v);
        }
      }
    }
    this.#res = _res;
    this.finalized = true;
  }
  /**
   * `.render()` can create a response within a layout.
   *
   * @see {@link https://hono.dev/docs/api/context#render-setrenderer}
   *
   * @example
   * ```ts
   * app.get('/', (c) => {
   *   return c.render('Hello!')
   * })
   * ```
   */
  render = /* @__PURE__ */ __name((...args) => {
    this.#renderer ??= (content) => this.html(content);
    return this.#renderer(...args);
  }, "render");
  /**
   * Sets the layout for the response.
   *
   * @param layout - The layout to set.
   * @returns The layout function.
   */
  setLayout = /* @__PURE__ */ __name((layout) => this.#layout = layout, "setLayout");
  /**
   * Gets the current layout for the response.
   *
   * @returns The current layout function.
   */
  getLayout = /* @__PURE__ */ __name(() => this.#layout, "getLayout");
  /**
   * `.setRenderer()` can set the layout in the custom middleware.
   *
   * @see {@link https://hono.dev/docs/api/context#render-setrenderer}
   *
   * @example
   * ```tsx
   * app.use('*', async (c, next) => {
   *   c.setRenderer((content) => {
   *     return c.html(
   *       <html>
   *         <body>
   *           <p>{content}</p>
   *         </body>
   *       </html>
   *     )
   *   })
   *   await next()
   * })
   * ```
   */
  setRenderer = /* @__PURE__ */ __name((renderer) => {
    this.#renderer = renderer;
  }, "setRenderer");
  /**
   * `.header()` can set headers.
   *
   * @see {@link https://hono.dev/docs/api/context#header}
   *
   * @example
   * ```ts
   * app.get('/welcome', (c) => {
   *   // Set headers
   *   c.header('X-Message', 'Hello!')
   *   c.header('Content-Type', 'text/plain')
   *
   *   return c.body('Thank you for coming')
   * })
   * ```
   */
  header = /* @__PURE__ */ __name((name, value, options) => {
    if (this.finalized) {
      this.#res = createResponseInstance(this.#res.body, this.#res);
    }
    const headers = this.#res ? this.#res.headers : this.#preparedHeaders ??= new Headers();
    if (value === void 0) {
      headers.delete(name);
    } else if (options?.append) {
      headers.append(name, value);
    } else {
      headers.set(name, value);
    }
  }, "header");
  status = /* @__PURE__ */ __name((status) => {
    this.#status = status;
  }, "status");
  /**
   * `.set()` can set the value specified by the key.
   *
   * @see {@link https://hono.dev/docs/api/context#set-get}
   *
   * @example
   * ```ts
   * app.use('*', async (c, next) => {
   *   c.set('message', 'Hono is hot!!')
   *   await next()
   * })
   * ```
   */
  set = /* @__PURE__ */ __name((key, value) => {
    this.#var ??= /* @__PURE__ */ new Map();
    this.#var.set(key, value);
  }, "set");
  /**
   * `.get()` can use the value specified by the key.
   *
   * @see {@link https://hono.dev/docs/api/context#set-get}
   *
   * @example
   * ```ts
   * app.get('/', (c) => {
   *   const message = c.get('message')
   *   return c.text(`The message is "${message}"`)
   * })
   * ```
   */
  get = /* @__PURE__ */ __name((key) => {
    return this.#var ? this.#var.get(key) : void 0;
  }, "get");
  /**
   * `.var` can access the value of a variable.
   *
   * @see {@link https://hono.dev/docs/api/context#var}
   *
   * @example
   * ```ts
   * const result = c.var.client.oneMethod()
   * ```
   */
  // c.var.propName is a read-only
  get var() {
    if (!this.#var) {
      return {};
    }
    return Object.fromEntries(this.#var);
  }
  #newResponse(data, arg, headers) {
    const responseHeaders = this.#res ? new Headers(this.#res.headers) : this.#preparedHeaders ?? new Headers();
    if (typeof arg === "object" && "headers" in arg) {
      const argHeaders = arg.headers instanceof Headers ? arg.headers : new Headers(arg.headers);
      for (const [key, value] of argHeaders) {
        if (key.toLowerCase() === "set-cookie") {
          responseHeaders.append(key, value);
        } else {
          responseHeaders.set(key, value);
        }
      }
    }
    if (headers) {
      for (const [k, v] of Object.entries(headers)) {
        if (typeof v === "string") {
          responseHeaders.set(k, v);
        } else {
          responseHeaders.delete(k);
          for (const v2 of v) {
            responseHeaders.append(k, v2);
          }
        }
      }
    }
    const status = typeof arg === "number" ? arg : arg?.status ?? this.#status;
    return createResponseInstance(data, { status, headers: responseHeaders });
  }
  newResponse = /* @__PURE__ */ __name((...args) => this.#newResponse(...args), "newResponse");
  /**
   * `.body()` can return the HTTP response.
   * You can set headers with `.header()` and set HTTP status code with `.status`.
   * This can also be set in `.text()`, `.json()` and so on.
   *
   * @see {@link https://hono.dev/docs/api/context#body}
   *
   * @example
   * ```ts
   * app.get('/welcome', (c) => {
   *   // Set headers
   *   c.header('X-Message', 'Hello!')
   *   c.header('Content-Type', 'text/plain')
   *   // Set HTTP status code
   *   c.status(201)
   *
   *   // Return the response body
   *   return c.body('Thank you for coming')
   * })
   * ```
   */
  body = /* @__PURE__ */ __name((data, arg, headers) => this.#newResponse(data, arg, headers), "body");
  /**
   * `.text()` can render text as `Content-Type:text/plain`.
   *
   * @see {@link https://hono.dev/docs/api/context#text}
   *
   * @example
   * ```ts
   * app.get('/say', (c) => {
   *   return c.text('Hello!')
   * })
   * ```
   */
  text = /* @__PURE__ */ __name((text, arg, headers) => {
    return !this.#preparedHeaders && !this.#status && !arg && !headers && !this.finalized ? new Response(text) : this.#newResponse(
      text,
      arg,
      setDefaultContentType(TEXT_PLAIN, headers)
    );
  }, "text");
  /**
   * `.json()` can render JSON as `Content-Type:application/json`.
   *
   * @see {@link https://hono.dev/docs/api/context#json}
   *
   * @example
   * ```ts
   * app.get('/api', (c) => {
   *   return c.json({ message: 'Hello!' })
   * })
   * ```
   */
  json = /* @__PURE__ */ __name((object, arg, headers) => {
    return this.#newResponse(
      JSON.stringify(object),
      arg,
      setDefaultContentType("application/json", headers)
    );
  }, "json");
  html = /* @__PURE__ */ __name((html2, arg, headers) => {
    const res = /* @__PURE__ */ __name((html22) => this.#newResponse(html22, arg, setDefaultContentType("text/html; charset=UTF-8", headers)), "res");
    return typeof html2 === "object" ? resolveCallback(html2, HtmlEscapedCallbackPhase.Stringify, false, {}).then(res) : res(html2);
  }, "html");
  /**
   * `.redirect()` can Redirect, default status code is 302.
   *
   * @see {@link https://hono.dev/docs/api/context#redirect}
   *
   * @example
   * ```ts
   * app.get('/redirect', (c) => {
   *   return c.redirect('/')
   * })
   * app.get('/redirect-permanently', (c) => {
   *   return c.redirect('/', 301)
   * })
   * ```
   */
  redirect = /* @__PURE__ */ __name((location, status) => {
    const locationString = String(location);
    this.header(
      "Location",
      // Multibyes should be encoded
      // eslint-disable-next-line no-control-regex
      !/[^\x00-\xFF]/.test(locationString) ? locationString : encodeURI(locationString)
    );
    return this.newResponse(null, status ?? 302);
  }, "redirect");
  /**
   * `.notFound()` can return the Not Found Response.
   *
   * @see {@link https://hono.dev/docs/api/context#notfound}
   *
   * @example
   * ```ts
   * app.get('/notfound', (c) => {
   *   return c.notFound()
   * })
   * ```
   */
  notFound = /* @__PURE__ */ __name(() => {
    this.#notFoundHandler ??= () => createResponseInstance();
    return this.#notFoundHandler(this);
  }, "notFound");
};

// node_modules/hono/dist/router.js
var METHOD_NAME_ALL = "ALL";
var METHOD_NAME_ALL_LOWERCASE = "all";
var METHODS = ["get", "post", "put", "delete", "options", "patch"];
var MESSAGE_MATCHER_IS_ALREADY_BUILT = "Can not add a route since the matcher is already built.";
var UnsupportedPathError = class extends Error {
  static {
    __name(this, "UnsupportedPathError");
  }
};

// node_modules/hono/dist/utils/constants.js
var COMPOSED_HANDLER = "__COMPOSED_HANDLER";

// node_modules/hono/dist/hono-base.js
var notFoundHandler = /* @__PURE__ */ __name((c) => {
  return c.text("404 Not Found", 404);
}, "notFoundHandler");
var errorHandler = /* @__PURE__ */ __name((err, c) => {
  if ("getResponse" in err) {
    const res = err.getResponse();
    return c.newResponse(res.body, res);
  }
  console.error(err);
  return c.text("Internal Server Error", 500);
}, "errorHandler");
var Hono = class _Hono {
  static {
    __name(this, "_Hono");
  }
  get;
  post;
  put;
  delete;
  options;
  patch;
  all;
  on;
  use;
  /*
    This class is like an abstract class and does not have a router.
    To use it, inherit the class and implement router in the constructor.
  */
  router;
  getPath;
  // Cannot use `#` because it requires visibility at JavaScript runtime.
  _basePath = "/";
  #path = "/";
  routes = [];
  constructor(options = {}) {
    const allMethods = [...METHODS, METHOD_NAME_ALL_LOWERCASE];
    allMethods.forEach((method) => {
      this[method] = (args1, ...args) => {
        if (typeof args1 === "string") {
          this.#path = args1;
        } else {
          this.#addRoute(method, this.#path, args1);
        }
        args.forEach((handler) => {
          this.#addRoute(method, this.#path, handler);
        });
        return this;
      };
    });
    this.on = (method, path, ...handlers) => {
      for (const p of [path].flat()) {
        this.#path = p;
        for (const m of [method].flat()) {
          handlers.map((handler) => {
            this.#addRoute(m.toUpperCase(), this.#path, handler);
          });
        }
      }
      return this;
    };
    this.use = (arg1, ...handlers) => {
      if (typeof arg1 === "string") {
        this.#path = arg1;
      } else {
        this.#path = "*";
        handlers.unshift(arg1);
      }
      handlers.forEach((handler) => {
        this.#addRoute(METHOD_NAME_ALL, this.#path, handler);
      });
      return this;
    };
    const { strict, ...optionsWithoutStrict } = options;
    Object.assign(this, optionsWithoutStrict);
    this.getPath = strict ?? true ? options.getPath ?? getPath : getPathNoStrict;
  }
  #clone() {
    const clone = new _Hono({
      router: this.router,
      getPath: this.getPath
    });
    clone.errorHandler = this.errorHandler;
    clone.#notFoundHandler = this.#notFoundHandler;
    clone.routes = this.routes;
    return clone;
  }
  #notFoundHandler = notFoundHandler;
  // Cannot use `#` because it requires visibility at JavaScript runtime.
  errorHandler = errorHandler;
  /**
   * `.route()` allows grouping other Hono instance in routes.
   *
   * @see {@link https://hono.dev/docs/api/routing#grouping}
   *
   * @param {string} path - base Path
   * @param {Hono} app - other Hono instance
   * @returns {Hono} routed Hono instance
   *
   * @example
   * ```ts
   * const app = new Hono()
   * const app2 = new Hono()
   *
   * app2.get("/user", (c) => c.text("user"))
   * app.route("/api", app2) // GET /api/user
   * ```
   */
  route(path, app2) {
    const subApp = this.basePath(path);
    app2.routes.map((r) => {
      let handler;
      if (app2.errorHandler === errorHandler) {
        handler = r.handler;
      } else {
        handler = /* @__PURE__ */ __name(async (c, next) => (await compose([], app2.errorHandler)(c, () => r.handler(c, next))).res, "handler");
        handler[COMPOSED_HANDLER] = r.handler;
      }
      subApp.#addRoute(r.method, r.path, handler, r.basePath);
    });
    return this;
  }
  /**
   * `.basePath()` allows base paths to be specified.
   *
   * @see {@link https://hono.dev/docs/api/routing#base-path}
   *
   * @param {string} path - base Path
   * @returns {Hono} changed Hono instance
   *
   * @example
   * ```ts
   * const api = new Hono().basePath('/api')
   * ```
   */
  basePath(path) {
    const subApp = this.#clone();
    subApp._basePath = mergePath(this._basePath, path);
    return subApp;
  }
  /**
   * `.onError()` handles an error and returns a customized Response.
   *
   * @see {@link https://hono.dev/docs/api/hono#error-handling}
   *
   * @param {ErrorHandler} handler - request Handler for error
   * @returns {Hono} changed Hono instance
   *
   * @example
   * ```ts
   * app.onError((err, c) => {
   *   console.error(`${err}`)
   *   return c.text('Custom Error Message', 500)
   * })
   * ```
   */
  onError = /* @__PURE__ */ __name((handler) => {
    this.errorHandler = handler;
    return this;
  }, "onError");
  /**
   * `.notFound()` allows you to customize a Not Found Response.
   *
   * @see {@link https://hono.dev/docs/api/hono#not-found}
   *
   * @param {NotFoundHandler} handler - request handler for not-found
   * @returns {Hono} changed Hono instance
   *
   * @example
   * ```ts
   * app.notFound((c) => {
   *   return c.text('Custom 404 Message', 404)
   * })
   * ```
   */
  notFound = /* @__PURE__ */ __name((handler) => {
    this.#notFoundHandler = handler;
    return this;
  }, "notFound");
  /**
   * `.mount()` allows you to mount applications built with other frameworks into your Hono application.
   *
   * @see {@link https://hono.dev/docs/api/hono#mount}
   *
   * @param {string} path - base Path
   * @param {Function} applicationHandler - other Request Handler
   * @param {MountOptions} [options] - options of `.mount()`
   * @returns {Hono} mounted Hono instance
   *
   * @example
   * ```ts
   * import { Router as IttyRouter } from 'itty-router'
   * import { Hono } from 'hono'
   * // Create itty-router application
   * const ittyRouter = IttyRouter()
   * // GET /itty-router/hello
   * ittyRouter.get('/hello', () => new Response('Hello from itty-router'))
   *
   * const app = new Hono()
   * app.mount('/itty-router', ittyRouter.handle)
   * ```
   *
   * @example
   * ```ts
   * const app = new Hono()
   * // Send the request to another application without modification.
   * app.mount('/app', anotherApp, {
   *   replaceRequest: (req) => req,
   * })
   * ```
   */
  mount(path, applicationHandler, options) {
    let replaceRequest;
    let optionHandler;
    if (options) {
      if (typeof options === "function") {
        optionHandler = options;
      } else {
        optionHandler = options.optionHandler;
        if (options.replaceRequest === false) {
          replaceRequest = /* @__PURE__ */ __name((request) => request, "replaceRequest");
        } else {
          replaceRequest = options.replaceRequest;
        }
      }
    }
    const getOptions = optionHandler ? (c) => {
      const options2 = optionHandler(c);
      return Array.isArray(options2) ? options2 : [options2];
    } : (c) => {
      let executionContext = void 0;
      try {
        executionContext = c.executionCtx;
      } catch {
      }
      return [c.env, executionContext];
    };
    replaceRequest ||= (() => {
      const mergedPath = mergePath(this._basePath, path);
      const pathPrefixLength = mergedPath === "/" ? 0 : mergedPath.length;
      return (request) => {
        const url = new URL(request.url);
        url.pathname = this.getPath(request).slice(pathPrefixLength) || "/";
        return new Request(url, request);
      };
    })();
    const handler = /* @__PURE__ */ __name(async (c, next) => {
      const res = await applicationHandler(replaceRequest(c.req.raw), ...getOptions(c));
      if (res) {
        return res;
      }
      await next();
    }, "handler");
    this.#addRoute(METHOD_NAME_ALL, mergePath(path, "*"), handler);
    return this;
  }
  #addRoute(method, path, handler, baseRoutePath) {
    method = method.toUpperCase();
    path = mergePath(this._basePath, path);
    const r = {
      basePath: baseRoutePath !== void 0 ? mergePath(this._basePath, baseRoutePath) : this._basePath,
      path,
      method,
      handler
    };
    this.router.add(method, path, [handler, r]);
    this.routes.push(r);
  }
  #handleError(err, c) {
    if (err instanceof Error) {
      return this.errorHandler(err, c);
    }
    throw err;
  }
  #dispatch(request, executionCtx, env2, method) {
    if (method === "HEAD") {
      return (async () => new Response(null, await this.#dispatch(request, executionCtx, env2, "GET")))();
    }
    const path = this.getPath(request, { env: env2 });
    const matchResult = this.router.match(method, path);
    const c = new Context(request, {
      path,
      matchResult,
      env: env2,
      executionCtx,
      notFoundHandler: this.#notFoundHandler
    });
    if (matchResult[0].length === 1) {
      let res;
      try {
        res = matchResult[0][0][0][0](c, async () => {
          c.res = await this.#notFoundHandler(c);
        });
      } catch (err) {
        return this.#handleError(err, c);
      }
      return res instanceof Promise ? res.then(
        (resolved) => resolved || (c.finalized ? c.res : this.#notFoundHandler(c))
      ).catch((err) => this.#handleError(err, c)) : res ?? this.#notFoundHandler(c);
    }
    const composed = compose(matchResult[0], this.errorHandler, this.#notFoundHandler);
    return (async () => {
      try {
        const context2 = await composed(c);
        if (!context2.finalized) {
          throw new Error(
            "Context is not finalized. Did you forget to return a Response object or `await next()`?"
          );
        }
        return context2.res;
      } catch (err) {
        return this.#handleError(err, c);
      }
    })();
  }
  /**
   * `.fetch()` will be entry point of your app.
   *
   * @see {@link https://hono.dev/docs/api/hono#fetch}
   *
   * @param {Request} request - request Object of request
   * @param {Env} Env - env Object
   * @param {ExecutionContext} - context of execution
   * @returns {Response | Promise<Response>} response of request
   *
   */
  fetch = /* @__PURE__ */ __name((request, ...rest) => {
    return this.#dispatch(request, rest[1], rest[0], request.method);
  }, "fetch");
  /**
   * `.request()` is a useful method for testing.
   * You can pass a URL or pathname to send a GET request.
   * app will return a Response object.
   * ```ts
   * test('GET /hello is ok', async () => {
   *   const res = await app.request('/hello')
   *   expect(res.status).toBe(200)
   * })
   * ```
   * @see https://hono.dev/docs/api/hono#request
   */
  request = /* @__PURE__ */ __name((input2, requestInit, Env, executionCtx) => {
    if (input2 instanceof Request) {
      return this.fetch(requestInit ? new Request(input2, requestInit) : input2, Env, executionCtx);
    }
    input2 = input2.toString();
    return this.fetch(
      new Request(
        /^https?:\/\//.test(input2) ? input2 : `http://localhost${mergePath("/", input2)}`,
        requestInit
      ),
      Env,
      executionCtx
    );
  }, "request");
  /**
   * `.fire()` automatically adds a global fetch event listener.
   * This can be useful for environments that adhere to the Service Worker API, such as non-ES module Cloudflare Workers.
   * @deprecated
   * Use `fire` from `hono/service-worker` instead.
   * ```ts
   * import { Hono } from 'hono'
   * import { fire } from 'hono/service-worker'
   *
   * const app = new Hono()
   * // ...
   * fire(app)
   * ```
   * @see https://hono.dev/docs/api/hono#fire
   * @see https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API
   * @see https://developers.cloudflare.com/workers/reference/migrate-to-module-workers/
   */
  fire = /* @__PURE__ */ __name(() => {
    addEventListener("fetch", (event) => {
      event.respondWith(this.#dispatch(event.request, event, void 0, event.request.method));
    });
  }, "fire");
};

// node_modules/hono/dist/router/reg-exp-router/matcher.js
var emptyParam = [];
function match(method, path) {
  const matchers = this.buildAllMatchers();
  const match2 = /* @__PURE__ */ __name(((method2, path2) => {
    const matcher = matchers[method2] || matchers[METHOD_NAME_ALL];
    const staticMatch = matcher[2][path2];
    if (staticMatch) {
      return staticMatch;
    }
    const match3 = path2.match(matcher[0]);
    if (!match3) {
      return [[], emptyParam];
    }
    const index = match3.indexOf("", 1);
    return [matcher[1][index], match3];
  }), "match2");
  this.match = match2;
  return match2(method, path);
}
__name(match, "match");

// node_modules/hono/dist/router/reg-exp-router/node.js
var LABEL_REG_EXP_STR = "[^/]+";
var ONLY_WILDCARD_REG_EXP_STR = ".*";
var TAIL_WILDCARD_REG_EXP_STR = "(?:|/.*)";
var PATH_ERROR = /* @__PURE__ */ Symbol();
var regExpMetaChars = new Set(".\\+*[^]$()");
function compareKey(a, b) {
  if (a.length === 1) {
    return b.length === 1 ? a < b ? -1 : 1 : -1;
  }
  if (b.length === 1) {
    return 1;
  }
  if (a === ONLY_WILDCARD_REG_EXP_STR || a === TAIL_WILDCARD_REG_EXP_STR) {
    return 1;
  } else if (b === ONLY_WILDCARD_REG_EXP_STR || b === TAIL_WILDCARD_REG_EXP_STR) {
    return -1;
  }
  if (a === LABEL_REG_EXP_STR) {
    return 1;
  } else if (b === LABEL_REG_EXP_STR) {
    return -1;
  }
  return a.length === b.length ? a < b ? -1 : 1 : b.length - a.length;
}
__name(compareKey, "compareKey");
var Node = class _Node {
  static {
    __name(this, "_Node");
  }
  #index;
  #varIndex;
  #children = /* @__PURE__ */ Object.create(null);
  insert(tokens, index, paramMap, context2, pathErrorCheckOnly) {
    if (tokens.length === 0) {
      if (this.#index !== void 0) {
        throw PATH_ERROR;
      }
      if (pathErrorCheckOnly) {
        return;
      }
      this.#index = index;
      return;
    }
    const [token, ...restTokens] = tokens;
    const pattern = token === "*" ? restTokens.length === 0 ? ["", "", ONLY_WILDCARD_REG_EXP_STR] : ["", "", LABEL_REG_EXP_STR] : token === "/*" ? ["", "", TAIL_WILDCARD_REG_EXP_STR] : token.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
    let node;
    if (pattern) {
      const name = pattern[1];
      let regexpStr = pattern[2] || LABEL_REG_EXP_STR;
      if (name && pattern[2]) {
        if (regexpStr === ".*") {
          throw PATH_ERROR;
        }
        regexpStr = regexpStr.replace(/^\((?!\?:)(?=[^)]+\)$)/, "(?:");
        if (/\((?!\?:)/.test(regexpStr)) {
          throw PATH_ERROR;
        }
      }
      node = this.#children[regexpStr];
      if (!node) {
        if (Object.keys(this.#children).some(
          (k) => k !== ONLY_WILDCARD_REG_EXP_STR && k !== TAIL_WILDCARD_REG_EXP_STR
        )) {
          throw PATH_ERROR;
        }
        if (pathErrorCheckOnly) {
          return;
        }
        node = this.#children[regexpStr] = new _Node();
        if (name !== "") {
          node.#varIndex = context2.varIndex++;
        }
      }
      if (!pathErrorCheckOnly && name !== "") {
        paramMap.push([name, node.#varIndex]);
      }
    } else {
      node = this.#children[token];
      if (!node) {
        if (Object.keys(this.#children).some(
          (k) => k.length > 1 && k !== ONLY_WILDCARD_REG_EXP_STR && k !== TAIL_WILDCARD_REG_EXP_STR
        )) {
          throw PATH_ERROR;
        }
        if (pathErrorCheckOnly) {
          return;
        }
        node = this.#children[token] = new _Node();
      }
    }
    node.insert(restTokens, index, paramMap, context2, pathErrorCheckOnly);
  }
  buildRegExpStr() {
    const childKeys = Object.keys(this.#children).sort(compareKey);
    const strList = childKeys.map((k) => {
      const c = this.#children[k];
      return (typeof c.#varIndex === "number" ? `(${k})@${c.#varIndex}` : regExpMetaChars.has(k) ? `\\${k}` : k) + c.buildRegExpStr();
    });
    if (typeof this.#index === "number") {
      strList.unshift(`#${this.#index}`);
    }
    if (strList.length === 0) {
      return "";
    }
    if (strList.length === 1) {
      return strList[0];
    }
    return "(?:" + strList.join("|") + ")";
  }
};

// node_modules/hono/dist/router/reg-exp-router/trie.js
var Trie = class {
  static {
    __name(this, "Trie");
  }
  #context = { varIndex: 0 };
  #root = new Node();
  insert(path, index, pathErrorCheckOnly) {
    const paramAssoc = [];
    const groups = [];
    for (let i = 0; ; ) {
      let replaced = false;
      path = path.replace(/\{[^}]+\}/g, (m) => {
        const mark = `@\\${i}`;
        groups[i] = [mark, m];
        i++;
        replaced = true;
        return mark;
      });
      if (!replaced) {
        break;
      }
    }
    const tokens = path.match(/(?::[^\/]+)|(?:\/\*$)|./g) || [];
    for (let i = groups.length - 1; i >= 0; i--) {
      const [mark] = groups[i];
      for (let j = tokens.length - 1; j >= 0; j--) {
        if (tokens[j].indexOf(mark) !== -1) {
          tokens[j] = tokens[j].replace(mark, groups[i][1]);
          break;
        }
      }
    }
    this.#root.insert(tokens, index, paramAssoc, this.#context, pathErrorCheckOnly);
    return paramAssoc;
  }
  buildRegExp() {
    let regexp = this.#root.buildRegExpStr();
    if (regexp === "") {
      return [/^$/, [], []];
    }
    let captureIndex = 0;
    const indexReplacementMap = [];
    const paramReplacementMap = [];
    regexp = regexp.replace(/#(\d+)|@(\d+)|\.\*\$/g, (_, handlerIndex, paramIndex) => {
      if (handlerIndex !== void 0) {
        indexReplacementMap[++captureIndex] = Number(handlerIndex);
        return "$()";
      }
      if (paramIndex !== void 0) {
        paramReplacementMap[Number(paramIndex)] = ++captureIndex;
        return "";
      }
      return "";
    });
    return [new RegExp(`^${regexp}`), indexReplacementMap, paramReplacementMap];
  }
};

// node_modules/hono/dist/router/reg-exp-router/router.js
var nullMatcher = [/^$/, [], /* @__PURE__ */ Object.create(null)];
var wildcardRegExpCache = /* @__PURE__ */ Object.create(null);
function buildWildcardRegExp(path) {
  return wildcardRegExpCache[path] ??= new RegExp(
    path === "*" ? "" : `^${path.replace(
      /\/\*$|([.\\+*[^\]$()])/g,
      (_, metaChar) => metaChar ? `\\${metaChar}` : "(?:|/.*)"
    )}$`
  );
}
__name(buildWildcardRegExp, "buildWildcardRegExp");
function clearWildcardRegExpCache() {
  wildcardRegExpCache = /* @__PURE__ */ Object.create(null);
}
__name(clearWildcardRegExpCache, "clearWildcardRegExpCache");
function buildMatcherFromPreprocessedRoutes(routes) {
  const trie = new Trie();
  const handlerData = [];
  if (routes.length === 0) {
    return nullMatcher;
  }
  const routesWithStaticPathFlag = routes.map(
    (route) => [!/\*|\/:/.test(route[0]), ...route]
  ).sort(
    ([isStaticA, pathA], [isStaticB, pathB]) => isStaticA ? 1 : isStaticB ? -1 : pathA.length - pathB.length
  );
  const staticMap = /* @__PURE__ */ Object.create(null);
  for (let i = 0, j = -1, len = routesWithStaticPathFlag.length; i < len; i++) {
    const [pathErrorCheckOnly, path, handlers] = routesWithStaticPathFlag[i];
    if (pathErrorCheckOnly) {
      staticMap[path] = [handlers.map(([h]) => [h, /* @__PURE__ */ Object.create(null)]), emptyParam];
    } else {
      j++;
    }
    let paramAssoc;
    try {
      paramAssoc = trie.insert(path, j, pathErrorCheckOnly);
    } catch (e) {
      throw e === PATH_ERROR ? new UnsupportedPathError(path) : e;
    }
    if (pathErrorCheckOnly) {
      continue;
    }
    handlerData[j] = handlers.map(([h, paramCount]) => {
      const paramIndexMap = /* @__PURE__ */ Object.create(null);
      paramCount -= 1;
      for (; paramCount >= 0; paramCount--) {
        const [key, value] = paramAssoc[paramCount];
        paramIndexMap[key] = value;
      }
      return [h, paramIndexMap];
    });
  }
  const [regexp, indexReplacementMap, paramReplacementMap] = trie.buildRegExp();
  for (let i = 0, len = handlerData.length; i < len; i++) {
    for (let j = 0, len2 = handlerData[i].length; j < len2; j++) {
      const map = handlerData[i][j]?.[1];
      if (!map) {
        continue;
      }
      const keys = Object.keys(map);
      for (let k = 0, len3 = keys.length; k < len3; k++) {
        map[keys[k]] = paramReplacementMap[map[keys[k]]];
      }
    }
  }
  const handlerMap = [];
  for (const i in indexReplacementMap) {
    handlerMap[i] = handlerData[indexReplacementMap[i]];
  }
  return [regexp, handlerMap, staticMap];
}
__name(buildMatcherFromPreprocessedRoutes, "buildMatcherFromPreprocessedRoutes");
function findMiddleware(middleware, path) {
  if (!middleware) {
    return void 0;
  }
  for (const k of Object.keys(middleware).sort((a, b) => b.length - a.length)) {
    if (buildWildcardRegExp(k).test(path)) {
      return [...middleware[k]];
    }
  }
  return void 0;
}
__name(findMiddleware, "findMiddleware");
var RegExpRouter = class {
  static {
    __name(this, "RegExpRouter");
  }
  name = "RegExpRouter";
  #middleware;
  #routes;
  constructor() {
    this.#middleware = { [METHOD_NAME_ALL]: /* @__PURE__ */ Object.create(null) };
    this.#routes = { [METHOD_NAME_ALL]: /* @__PURE__ */ Object.create(null) };
  }
  add(method, path, handler) {
    const middleware = this.#middleware;
    const routes = this.#routes;
    if (!middleware || !routes) {
      throw new Error(MESSAGE_MATCHER_IS_ALREADY_BUILT);
    }
    if (!middleware[method]) {
      ;
      [middleware, routes].forEach((handlerMap) => {
        handlerMap[method] = /* @__PURE__ */ Object.create(null);
        Object.keys(handlerMap[METHOD_NAME_ALL]).forEach((p) => {
          handlerMap[method][p] = [...handlerMap[METHOD_NAME_ALL][p]];
        });
      });
    }
    if (path === "/*") {
      path = "*";
    }
    const paramCount = (path.match(/\/:/g) || []).length;
    if (/\*$/.test(path)) {
      const re = buildWildcardRegExp(path);
      if (method === METHOD_NAME_ALL) {
        Object.keys(middleware).forEach((m) => {
          middleware[m][path] ||= findMiddleware(middleware[m], path) || findMiddleware(middleware[METHOD_NAME_ALL], path) || [];
        });
      } else {
        middleware[method][path] ||= findMiddleware(middleware[method], path) || findMiddleware(middleware[METHOD_NAME_ALL], path) || [];
      }
      Object.keys(middleware).forEach((m) => {
        if (method === METHOD_NAME_ALL || method === m) {
          Object.keys(middleware[m]).forEach((p) => {
            re.test(p) && middleware[m][p].push([handler, paramCount]);
          });
        }
      });
      Object.keys(routes).forEach((m) => {
        if (method === METHOD_NAME_ALL || method === m) {
          Object.keys(routes[m]).forEach(
            (p) => re.test(p) && routes[m][p].push([handler, paramCount])
          );
        }
      });
      return;
    }
    const paths = checkOptionalParameter(path) || [path];
    for (let i = 0, len = paths.length; i < len; i++) {
      const path2 = paths[i];
      Object.keys(routes).forEach((m) => {
        if (method === METHOD_NAME_ALL || method === m) {
          routes[m][path2] ||= [
            ...findMiddleware(middleware[m], path2) || findMiddleware(middleware[METHOD_NAME_ALL], path2) || []
          ];
          routes[m][path2].push([handler, paramCount - len + i + 1]);
        }
      });
    }
  }
  match = match;
  buildAllMatchers() {
    const matchers = /* @__PURE__ */ Object.create(null);
    Object.keys(this.#routes).concat(Object.keys(this.#middleware)).forEach((method) => {
      matchers[method] ||= this.#buildMatcher(method);
    });
    this.#middleware = this.#routes = void 0;
    clearWildcardRegExpCache();
    return matchers;
  }
  #buildMatcher(method) {
    const routes = [];
    let hasOwnRoute = method === METHOD_NAME_ALL;
    [this.#middleware, this.#routes].forEach((r) => {
      const ownRoute = r[method] ? Object.keys(r[method]).map((path) => [path, r[method][path]]) : [];
      if (ownRoute.length !== 0) {
        hasOwnRoute ||= true;
        routes.push(...ownRoute);
      } else if (method !== METHOD_NAME_ALL) {
        routes.push(
          ...Object.keys(r[METHOD_NAME_ALL]).map((path) => [path, r[METHOD_NAME_ALL][path]])
        );
      }
    });
    if (!hasOwnRoute) {
      return null;
    } else {
      return buildMatcherFromPreprocessedRoutes(routes);
    }
  }
};

// node_modules/hono/dist/router/smart-router/router.js
var SmartRouter = class {
  static {
    __name(this, "SmartRouter");
  }
  name = "SmartRouter";
  #routers = [];
  #routes = [];
  constructor(init) {
    this.#routers = init.routers;
  }
  add(method, path, handler) {
    if (!this.#routes) {
      throw new Error(MESSAGE_MATCHER_IS_ALREADY_BUILT);
    }
    this.#routes.push([method, path, handler]);
  }
  match(method, path) {
    if (!this.#routes) {
      throw new Error("Fatal error");
    }
    const routers = this.#routers;
    const routes = this.#routes;
    const len = routers.length;
    let i = 0;
    let res;
    for (; i < len; i++) {
      const router = routers[i];
      try {
        for (let i2 = 0, len2 = routes.length; i2 < len2; i2++) {
          router.add(...routes[i2]);
        }
        res = router.match(method, path);
      } catch (e) {
        if (e instanceof UnsupportedPathError) {
          continue;
        }
        throw e;
      }
      this.match = router.match.bind(router);
      this.#routers = [router];
      this.#routes = void 0;
      break;
    }
    if (i === len) {
      throw new Error("Fatal error");
    }
    this.name = `SmartRouter + ${this.activeRouter.name}`;
    return res;
  }
  get activeRouter() {
    if (this.#routes || this.#routers.length !== 1) {
      throw new Error("No active router has been determined yet.");
    }
    return this.#routers[0];
  }
};

// node_modules/hono/dist/router/trie-router/node.js
var emptyParams = /* @__PURE__ */ Object.create(null);
var hasChildren = /* @__PURE__ */ __name((children) => {
  for (const _ in children) {
    return true;
  }
  return false;
}, "hasChildren");
var Node2 = class _Node2 {
  static {
    __name(this, "_Node");
  }
  #methods;
  #children;
  #patterns;
  #order = 0;
  #params = emptyParams;
  constructor(method, handler, children) {
    this.#children = children || /* @__PURE__ */ Object.create(null);
    this.#methods = [];
    if (method && handler) {
      const m = /* @__PURE__ */ Object.create(null);
      m[method] = { handler, possibleKeys: [], score: 0 };
      this.#methods = [m];
    }
    this.#patterns = [];
  }
  insert(method, path, handler) {
    this.#order = ++this.#order;
    let curNode = this;
    const parts = splitRoutingPath(path);
    const possibleKeys = [];
    for (let i = 0, len = parts.length; i < len; i++) {
      const p = parts[i];
      const nextP = parts[i + 1];
      const pattern = getPattern(p, nextP);
      const key = Array.isArray(pattern) ? pattern[0] : p;
      if (key in curNode.#children) {
        curNode = curNode.#children[key];
        if (pattern) {
          possibleKeys.push(pattern[1]);
        }
        continue;
      }
      curNode.#children[key] = new _Node2();
      if (pattern) {
        curNode.#patterns.push(pattern);
        possibleKeys.push(pattern[1]);
      }
      curNode = curNode.#children[key];
    }
    curNode.#methods.push({
      [method]: {
        handler,
        possibleKeys: possibleKeys.filter((v, i, a) => a.indexOf(v) === i),
        score: this.#order
      }
    });
    return curNode;
  }
  #pushHandlerSets(handlerSets, node, method, nodeParams, params) {
    for (let i = 0, len = node.#methods.length; i < len; i++) {
      const m = node.#methods[i];
      const handlerSet = m[method] || m[METHOD_NAME_ALL];
      const processedSet = {};
      if (handlerSet !== void 0) {
        handlerSet.params = /* @__PURE__ */ Object.create(null);
        handlerSets.push(handlerSet);
        if (nodeParams !== emptyParams || params && params !== emptyParams) {
          for (let i2 = 0, len2 = handlerSet.possibleKeys.length; i2 < len2; i2++) {
            const key = handlerSet.possibleKeys[i2];
            const processed = processedSet[handlerSet.score];
            handlerSet.params[key] = params?.[key] && !processed ? params[key] : nodeParams[key] ?? params?.[key];
            processedSet[handlerSet.score] = true;
          }
        }
      }
    }
  }
  search(method, path) {
    const handlerSets = [];
    this.#params = emptyParams;
    const curNode = this;
    let curNodes = [curNode];
    const parts = splitPath(path);
    const curNodesQueue = [];
    const len = parts.length;
    let partOffsets = null;
    for (let i = 0; i < len; i++) {
      const part = parts[i];
      const isLast = i === len - 1;
      const tempNodes = [];
      for (let j = 0, len2 = curNodes.length; j < len2; j++) {
        const node = curNodes[j];
        const nextNode = node.#children[part];
        if (nextNode) {
          nextNode.#params = node.#params;
          if (isLast) {
            if (nextNode.#children["*"]) {
              this.#pushHandlerSets(handlerSets, nextNode.#children["*"], method, node.#params);
            }
            this.#pushHandlerSets(handlerSets, nextNode, method, node.#params);
          } else {
            tempNodes.push(nextNode);
          }
        }
        for (let k = 0, len3 = node.#patterns.length; k < len3; k++) {
          const pattern = node.#patterns[k];
          const params = node.#params === emptyParams ? {} : { ...node.#params };
          if (pattern === "*") {
            const astNode = node.#children["*"];
            if (astNode) {
              this.#pushHandlerSets(handlerSets, astNode, method, node.#params);
              astNode.#params = params;
              tempNodes.push(astNode);
            }
            continue;
          }
          const [key, name, matcher] = pattern;
          if (!part && !(matcher instanceof RegExp)) {
            continue;
          }
          const child = node.#children[key];
          if (matcher instanceof RegExp) {
            if (partOffsets === null) {
              partOffsets = new Array(len);
              let offset = path[0] === "/" ? 1 : 0;
              for (let p = 0; p < len; p++) {
                partOffsets[p] = offset;
                offset += parts[p].length + 1;
              }
            }
            const restPathString = path.substring(partOffsets[i]);
            const m = matcher.exec(restPathString);
            if (m) {
              params[name] = m[0];
              this.#pushHandlerSets(handlerSets, child, method, node.#params, params);
              if (hasChildren(child.#children)) {
                child.#params = params;
                const componentCount = m[0].match(/\//)?.length ?? 0;
                const targetCurNodes = curNodesQueue[componentCount] ||= [];
                targetCurNodes.push(child);
              }
              continue;
            }
          }
          if (matcher === true || matcher.test(part)) {
            params[name] = part;
            if (isLast) {
              this.#pushHandlerSets(handlerSets, child, method, params, node.#params);
              if (child.#children["*"]) {
                this.#pushHandlerSets(
                  handlerSets,
                  child.#children["*"],
                  method,
                  params,
                  node.#params
                );
              }
            } else {
              child.#params = params;
              tempNodes.push(child);
            }
          }
        }
      }
      const shifted = curNodesQueue.shift();
      curNodes = shifted ? tempNodes.concat(shifted) : tempNodes;
    }
    if (handlerSets.length > 1) {
      handlerSets.sort((a, b) => {
        return a.score - b.score;
      });
    }
    return [handlerSets.map(({ handler, params }) => [handler, params])];
  }
};

// node_modules/hono/dist/router/trie-router/router.js
var TrieRouter = class {
  static {
    __name(this, "TrieRouter");
  }
  name = "TrieRouter";
  #node;
  constructor() {
    this.#node = new Node2();
  }
  add(method, path, handler) {
    const results = checkOptionalParameter(path);
    if (results) {
      for (let i = 0, len = results.length; i < len; i++) {
        this.#node.insert(method, results[i], handler);
      }
      return;
    }
    this.#node.insert(method, path, handler);
  }
  match(method, path) {
    return this.#node.search(method, path);
  }
};

// node_modules/hono/dist/hono.js
var Hono2 = class extends Hono {
  static {
    __name(this, "Hono");
  }
  /**
   * Creates an instance of the Hono class.
   *
   * @param options - Optional configuration options for the Hono instance.
   */
  constructor(options = {}) {
    super(options);
    this.router = options.router ?? new SmartRouter({
      routers: [new RegExpRouter(), new TrieRouter()]
    });
  }
};

// node_modules/hono/dist/utils/cookie.js
var algorithm = { name: "HMAC", hash: "SHA-256" };
var getCryptoKey = /* @__PURE__ */ __name(async (secret) => {
  const secretBuf = typeof secret === "string" ? new TextEncoder().encode(secret) : secret;
  return await crypto.subtle.importKey("raw", secretBuf, algorithm, false, ["sign", "verify"]);
}, "getCryptoKey");
var makeSignature = /* @__PURE__ */ __name(async (value, secret) => {
  const key = await getCryptoKey(secret);
  const signature = await crypto.subtle.sign(algorithm.name, key, new TextEncoder().encode(value));
  return btoa(String.fromCharCode(...new Uint8Array(signature)));
}, "makeSignature");
var verifySignature = /* @__PURE__ */ __name(async (base64Signature, value, secret) => {
  try {
    const signatureBinStr = atob(base64Signature);
    const signature = new Uint8Array(signatureBinStr.length);
    for (let i = 0, len = signatureBinStr.length; i < len; i++) {
      signature[i] = signatureBinStr.charCodeAt(i);
    }
    return await crypto.subtle.verify(algorithm, secret, signature, new TextEncoder().encode(value));
  } catch {
    return false;
  }
}, "verifySignature");
var validCookieNameRegEx = /^[\w!#$%&'*.^`|~+-]+$/;
var validCookieValueRegEx = /^[ !#-:<-[\]-~]*$/;
var trimCookieWhitespace = /* @__PURE__ */ __name((value) => {
  let start = 0;
  let end = value.length;
  while (start < end) {
    const charCode = value.charCodeAt(start);
    if (charCode !== 32 && charCode !== 9) {
      break;
    }
    start++;
  }
  while (end > start) {
    const charCode = value.charCodeAt(end - 1);
    if (charCode !== 32 && charCode !== 9) {
      break;
    }
    end--;
  }
  return start === 0 && end === value.length ? value : value.slice(start, end);
}, "trimCookieWhitespace");
var parse = /* @__PURE__ */ __name((cookie, name) => {
  if (name && cookie.indexOf(name) === -1) {
    return {};
  }
  const pairs = cookie.split(";");
  const parsedCookie = /* @__PURE__ */ Object.create(null);
  for (const pairStr of pairs) {
    const valueStartPos = pairStr.indexOf("=");
    if (valueStartPos === -1) {
      continue;
    }
    const cookieName = trimCookieWhitespace(pairStr.substring(0, valueStartPos));
    if (name && name !== cookieName || !validCookieNameRegEx.test(cookieName) || cookieName in parsedCookie) {
      continue;
    }
    let cookieValue = trimCookieWhitespace(pairStr.substring(valueStartPos + 1));
    if (cookieValue.startsWith('"') && cookieValue.endsWith('"')) {
      cookieValue = cookieValue.slice(1, -1);
    }
    if (validCookieValueRegEx.test(cookieValue)) {
      parsedCookie[cookieName] = cookieValue.indexOf("%") !== -1 ? tryDecode(cookieValue, decodeURIComponent_) : cookieValue;
      if (name) {
        break;
      }
    }
  }
  return parsedCookie;
}, "parse");
var parseSigned = /* @__PURE__ */ __name(async (cookie, secret, name) => {
  const parsedCookie = /* @__PURE__ */ Object.create(null);
  const secretKey = await getCryptoKey(secret);
  for (const [key, value] of Object.entries(parse(cookie, name))) {
    const signatureStartPos = value.lastIndexOf(".");
    if (signatureStartPos < 1) {
      continue;
    }
    const signedValue = value.substring(0, signatureStartPos);
    const signature = value.substring(signatureStartPos + 1);
    if (signature.length !== 44 || !signature.endsWith("=")) {
      continue;
    }
    const isVerified = await verifySignature(signature, signedValue, secretKey);
    parsedCookie[key] = isVerified ? signedValue : false;
  }
  return parsedCookie;
}, "parseSigned");
var _serialize = /* @__PURE__ */ __name((name, value, opt = {}) => {
  if (!validCookieNameRegEx.test(name)) {
    throw new Error("Invalid cookie name");
  }
  let cookie = `${name}=${value}`;
  if (name.startsWith("__Secure-") && !opt.secure) {
    throw new Error("__Secure- Cookie must have Secure attributes");
  }
  if (name.startsWith("__Host-")) {
    if (!opt.secure) {
      throw new Error("__Host- Cookie must have Secure attributes");
    }
    if (opt.path !== "/") {
      throw new Error('__Host- Cookie must have Path attributes with "/"');
    }
    if (opt.domain) {
      throw new Error("__Host- Cookie must not have Domain attributes");
    }
  }
  for (const key of ["domain", "path", "sameSite", "priority"]) {
    if (opt[key] && /[;\r\n]/.test(opt[key])) {
      throw new Error(`${key} must not contain ";", "\\r", or "\\n"`);
    }
  }
  if (opt && typeof opt.maxAge === "number" && opt.maxAge >= 0) {
    if (opt.maxAge > 3456e4) {
      throw new Error(
        "Cookies Max-Age SHOULD NOT be greater than 400 days (34560000 seconds) in duration."
      );
    }
    cookie += `; Max-Age=${opt.maxAge | 0}`;
  }
  if (opt.domain && opt.prefix !== "host") {
    cookie += `; Domain=${opt.domain}`;
  }
  if (opt.path) {
    cookie += `; Path=${opt.path}`;
  }
  if (opt.expires) {
    if (opt.expires.getTime() - Date.now() > 3456e7) {
      throw new Error(
        "Cookies Expires SHOULD NOT be greater than 400 days (34560000 seconds) in the future."
      );
    }
    cookie += `; Expires=${opt.expires.toUTCString()}`;
  }
  if (opt.httpOnly) {
    cookie += "; HttpOnly";
  }
  if (opt.secure) {
    cookie += "; Secure";
  }
  if (opt.sameSite) {
    cookie += `; SameSite=${opt.sameSite.charAt(0).toUpperCase() + opt.sameSite.slice(1)}`;
  }
  if (opt.priority) {
    cookie += `; Priority=${opt.priority.charAt(0).toUpperCase() + opt.priority.slice(1)}`;
  }
  if (opt.partitioned) {
    if (!opt.secure) {
      throw new Error("Partitioned Cookie must have Secure attributes");
    }
    cookie += "; Partitioned";
  }
  return cookie;
}, "_serialize");
var serialize = /* @__PURE__ */ __name((name, value, opt) => {
  value = encodeURIComponent(value);
  return _serialize(name, value, opt);
}, "serialize");
var serializeSigned = /* @__PURE__ */ __name(async (name, value, secret, opt = {}) => {
  const signature = await makeSignature(value, secret);
  value = `${value}.${signature}`;
  value = encodeURIComponent(value);
  return _serialize(name, value, opt);
}, "serializeSigned");

// node_modules/hono/dist/helper/cookie/index.js
var getCookie = /* @__PURE__ */ __name((c, key, prefix) => {
  const cookie = c.req.raw.headers.get("Cookie");
  if (typeof key === "string") {
    if (!cookie) {
      return void 0;
    }
    let finalKey = key;
    if (prefix === "secure") {
      finalKey = "__Secure-" + key;
    } else if (prefix === "host") {
      finalKey = "__Host-" + key;
    }
    const obj2 = parse(cookie, finalKey);
    return obj2[finalKey];
  }
  if (!cookie) {
    return {};
  }
  const obj = parse(cookie);
  return obj;
}, "getCookie");
var getSignedCookie = /* @__PURE__ */ __name(async (c, secret, key, prefix) => {
  const cookie = c.req.raw.headers.get("Cookie");
  if (typeof key === "string") {
    if (!cookie) {
      return void 0;
    }
    let finalKey = key;
    if (prefix === "secure") {
      finalKey = "__Secure-" + key;
    } else if (prefix === "host") {
      finalKey = "__Host-" + key;
    }
    const obj2 = await parseSigned(cookie, secret, finalKey);
    return obj2[finalKey];
  }
  if (!cookie) {
    return {};
  }
  const obj = await parseSigned(cookie, secret);
  return obj;
}, "getSignedCookie");
var generateCookie = /* @__PURE__ */ __name((name, value, opt) => {
  let cookie;
  if (opt?.prefix === "secure") {
    cookie = serialize("__Secure-" + name, value, { path: "/", ...opt, secure: true });
  } else if (opt?.prefix === "host") {
    cookie = serialize("__Host-" + name, value, {
      ...opt,
      path: "/",
      secure: true,
      domain: void 0
    });
  } else {
    cookie = serialize(name, value, { path: "/", ...opt });
  }
  return cookie;
}, "generateCookie");
var setCookie = /* @__PURE__ */ __name((c, name, value, opt) => {
  const cookie = generateCookie(name, value, opt);
  c.header("Set-Cookie", cookie, { append: true });
}, "setCookie");
var generateSignedCookie = /* @__PURE__ */ __name(async (name, value, secret, opt) => {
  let cookie;
  if (opt?.prefix === "secure") {
    cookie = await serializeSigned("__Secure-" + name, value, secret, {
      path: "/",
      ...opt,
      secure: true
    });
  } else if (opt?.prefix === "host") {
    cookie = await serializeSigned("__Host-" + name, value, secret, {
      ...opt,
      path: "/",
      secure: true,
      domain: void 0
    });
  } else {
    cookie = await serializeSigned(name, value, secret, { path: "/", ...opt });
  }
  return cookie;
}, "generateSignedCookie");
var setSignedCookie = /* @__PURE__ */ __name(async (c, name, value, secret, opt) => {
  const cookie = await generateSignedCookie(name, value, secret, opt);
  c.header("set-cookie", cookie, { append: true });
}, "setSignedCookie");
var deleteCookie = /* @__PURE__ */ __name((c, name, opt) => {
  const deletedCookie = getCookie(c, name, opt?.prefix);
  setCookie(c, name, "", { ...opt, maxAge: 0 });
  return deletedCookie;
}, "deleteCookie");

// src/services.ts
var DEFAULT_SERVICES = [
  {
    id: "party",
    occasion: "Private parties",
    experienceTitle: "A party that sounds like you",
    experience: "Set the mood with a mix shaped around your guests and favorite genres. The set can move from arrival music to a full dance floor as the night picks up.",
    name: "Private Celebrations",
    tagline: "Birthdays, house parties, celebrations",
    priceCents: 30000,
    depositCents: 7500,
    features: ["Up to 4 hours", "Pro sound + lighting", "Open format", "MC on the mic"]
  },
  {
    id: "wedding",
    occasion: "Weddings",
    experienceTitle: "From the ceremony to the last dance",
    experience: "Plan the music for your ceremony, cocktail hour, and reception in one conversation. We’ll work through entrances, special dances, must-play songs, and the moments that need an announcement.",
    name: "The Wedding Collection",
    tagline: "Ceremony, cocktail hour, reception",
    priceCents: 90000,
    depositCents: 22500,
    features: ["Up to 8 hours", "Ceremony + reception", "Planning consultation", "Backup gear on site"]
  },
  {
    id: "club",
    occasion: "Nightlife & venues",
    experienceTitle: "A set built around the room",
    experience: "For clubs, lounges, and venue nights. Set the direction up front, then let DJ Chan read the room and adjust the pace live, with clean transitions across genres.",
    name: "The Venue Set",
    tagline: "Nightlife sets and residencies",
    priceCents: 45000,
    depositCents: 10000,
    features: ["Up to 3 hours", "Curated open format", "Crowd reading", "Clean transitions"]
  },
  {
    id: "corporate",
    occasion: "Corporate events & galas",
    experienceTitle: "Music that follows the program",
    experience: "Set the tone for arrivals, keep music at conversation level during dinner or networking, and shift the energy when the formal program wraps. We’ll plan the playlist around your run of show.",
    name: "Corporate & Gala",
    tagline: "Launches, galas, brand activations",
    priceCents: 75000,
    depositCents: 20000,
    features: ["Up to 6 hours", "Professional setup", "Custom playlist", "On time, every time"]
  },
{"id": "christmas", "name": "The Christmas Social", "occasion": "Christmas & holiday parties", "tagline": "Holiday dinners, office parties and festive celebrations", "experienceTitle": "A festive night, with your kind of music", "experience": "Bring people together with warm arrival music, seasonal favorites, and a dance-floor set shaped around your guests. Ideal for intimate Christmas parties, family celebrations, and end-of-year get-togethers.", "priceCents": 30000, "depositCents": 7500, "features": ["Up to 4 hours", "Professional sound + lighting", "Seasonal favorites + your playlist", "DJ & MC for key moments"]}
];
function getService(id, services = DEFAULT_SERVICES) {
  return services.find((s) => s.id === id);
}
__name(getService, "getService");
function money(cents, currency = "usd") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
    minimumFractionDigits: cents % 100 ? 2 : 0,
    maximumFractionDigits: 2
  }).format(cents / 100);
}
__name(money, "money");

// src/stripe.ts
async function createCheckoutSession(p) {
  const body = new URLSearchParams();
  body.set("mode", "payment");
  body.set("success_url", p.successUrl);
  body.set("cancel_url", p.cancelUrl);
  body.set("customer_email", p.customerEmail);
  body.set("client_reference_id", p.bookingId);
  body.set("metadata[booking_id]", p.bookingId);
  if(p.serviceAmountCents)body.set("metadata[service_amount_cents]",String(p.serviceAmountCents));
  body.set("line_items[0][quantity]", "1");
  body.set("line_items[0][price_data][currency]", p.currency);
  body.set("line_items[0][price_data][unit_amount]", String(p.amountCents));
  body.set("line_items[0][price_data][product_data][name]", p.productName);
  body.set("line_items[0][price_data][product_data][description]", p.description);
  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${p.secretKey}`,
      ...(p.idempotencyKey ? { "Idempotency-Key": p.idempotencyKey } : {}),
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: body.toString()
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Stripe error ${res.status}: ${text}`);
  }
  const json = await res.json();
  return { id: json.id, url: json.url };
}
__name(createCheckoutSession, "createCheckoutSession");
async function verifyStripeSignature(payload, sigHeader, secret, toleranceSeconds = 300) {
  const parts = Object.fromEntries(
    sigHeader.split(",").map((kv) => {
      const [k, v] = kv.split("=");
      return [k, v];
    })
  );
  const timestamp = parts["t"];
  const expectedSig = parts["v1"];
  if (!timestamp || !expectedSig) return false;
  const age = Math.abs(Date.now() / 1e3 - Number(timestamp));
  if (age > toleranceSeconds) return false;
  const signedPayload = `${timestamp}.${payload}`;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuf = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(signedPayload));
  const computed = [...new Uint8Array(sigBuf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return timingSafeEqual(computed, expectedSig);
}
__name(verifyStripeSignature, "verifyStripeSignature");
function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
}
__name(timingSafeEqual, "timingSafeEqual");

// node_modules/hono/dist/jsx/constants.js
var DOM_RENDERER = /* @__PURE__ */ Symbol("RENDERER");
var DOM_ERROR_HANDLER = /* @__PURE__ */ Symbol("ERROR_HANDLER");
var DOM_INTERNAL_TAG = /* @__PURE__ */ Symbol("INTERNAL");
var PERMALINK = /* @__PURE__ */ Symbol("PERMALINK");

// node_modules/hono/dist/jsx/dom/utils.js
var setInternalTagFlag = /* @__PURE__ */ __name((fn) => {
  ;
  fn[DOM_INTERNAL_TAG] = true;
  return fn;
}, "setInternalTagFlag");

// node_modules/hono/dist/jsx/dom/context.js
var createContextProviderFunction = /* @__PURE__ */ __name((values) => ({ value, children }) => {
  if (!children) {
    return void 0;
  }
  const props = {
    children: [
      {
        tag: setInternalTagFlag(() => {
          values.push(value);
        }),
        props: {}
      }
    ]
  };
  if (Array.isArray(children)) {
    props.children.push(...children.flat());
  } else {
    props.children.push(children);
  }
  props.children.push({
    tag: setInternalTagFlag(() => {
      values.pop();
    }),
    props: {}
  });
  const res = { tag: "", props, type: "" };
  res[DOM_ERROR_HANDLER] = (err) => {
    values.pop();
    throw err;
  };
  return res;
}, "createContextProviderFunction");

// node_modules/hono/dist/jsx/context.js
var globalContexts = [];
var alsProbed = false;
var asyncLocalStorage;
var fallbackStore;
var fallbackRendersInFlight = 0;
var warnedFallbackDefault = false;
var loadAsyncLocalStorage = /* @__PURE__ */ __name(() => {
  if (alsProbed) {
    return asyncLocalStorage;
  }
  alsProbed = true;
  const global = globalThis;
  let AsyncLocalStorage;
  for (const probe of [
    // Node.js >= 20.16, Deno, Bun, Cloudflare Workers (nodejs_compat). Property
    // access only, so bundlers don't statically resolve `node:async_hooks`.
    () => global.process?.getBuiltinModule?.("node:async_hooks")?.AsyncLocalStorage,
    // Node.js < 20.16 has no `process.getBuiltinModule`, but a CJS entrypoint
    // exposes the main module's `require` here.
    () => global.process?.mainModule?.require?.("node:async_hooks")?.AsyncLocalStorage
  ]) {
    try {
      AsyncLocalStorage = probe();
    } catch {
    }
    if (AsyncLocalStorage) {
      break;
    }
  }
  if (AsyncLocalStorage) {
    asyncLocalStorage = new AsyncLocalStorage();
  }
  return asyncLocalStorage;
}, "loadAsyncLocalStorage");
var getCurrentStore = /* @__PURE__ */ __name(() => {
  return loadAsyncLocalStorage()?.getStore() || fallbackStore;
}, "getCurrentStore");
var warnIfStorelessAccess = /* @__PURE__ */ __name(() => {
  if (fallbackRendersInFlight > 0 && !warnedFallbackDefault) {
    warnedFallbackDefault = true;
    console.warn(
      "hono/jsx: AsyncLocalStorage is unavailable in this runtime, so useContext() after an await in an async component falls back to the context default value during server-side rendering. To get provided values across await boundaries, use a runtime with AsyncLocalStorage (Node.js >= 20.16, Deno, Bun, or Cloudflare Workers with the nodejs_compat flag)."
    );
  }
}, "warnIfStorelessAccess");
var getContextValuesIn = /* @__PURE__ */ __name((store, context2) => {
  if (!store) {
    warnIfStorelessAccess();
    return context2.values;
  }
  let values = store.get(context2);
  if (!values) {
    values = [context2.values[0]];
    store.set(context2, values);
  }
  return values;
}, "getContextValuesIn");
var readContextValueIn = /* @__PURE__ */ __name((store, context2) => {
  if (!store) {
    warnIfStorelessAccess();
    return context2.values.at(-1);
  }
  const values = store.get(context2);
  return values?.length ? values.at(-1) : context2.values[0];
}, "readContextValueIn");
var captureContextValues = /* @__PURE__ */ __name((store) => (store ? globalContexts.filter((c) => store.has(c)) : globalContexts).map((c) => [
  c,
  readContextValueIn(store, c)
]), "captureContextValues");
var resumeWithContextValues = /* @__PURE__ */ __name((callback, store, contexts) => runWithRenderContext(() => {
  const currentStore = getCurrentStore();
  const valuesPerContext = contexts.map(([context2, value]) => {
    const values = getContextValuesIn(currentStore, context2);
    values.push(value);
    return values;
  });
  const popContextValues = /* @__PURE__ */ __name(() => {
    valuesPerContext.forEach((values) => {
      values.pop();
    });
  }, "popContextValues");
  try {
    const result = callback();
    if (result instanceof Promise) {
      return result.finally(popContextValues);
    }
    popContextValues();
    return result;
  } catch (e) {
    popContextValues();
    throw e;
  }
}, store), "resumeWithContextValues");
var runWithRenderContext = /* @__PURE__ */ __name((callback, resumeStore) => {
  if (getCurrentStore()) {
    return callback();
  }
  const store = resumeStore ?? /* @__PURE__ */ new WeakMap();
  const storage = loadAsyncLocalStorage();
  if (storage) {
    return storage.run(store, callback);
  }
  fallbackStore = store;
  let result;
  try {
    result = callback();
  } finally {
    fallbackStore = void 0;
  }
  if (!warnedFallbackDefault && result instanceof Promise) {
    fallbackRendersInFlight++;
    result = result.finally(() => {
      fallbackRendersInFlight--;
    });
  }
  return result;
}, "runWithRenderContext");
var captureRenderContext = /* @__PURE__ */ __name(() => {
  const store = getCurrentStore();
  const contexts = captureContextValues(store);
  return (callback) => resumeWithContextValues(callback, store, contexts);
}, "captureRenderContext");
var createContext = /* @__PURE__ */ __name((defaultValue) => {
  const values = [defaultValue];
  const context2 = /* @__PURE__ */ __name(((props) => {
    const contextValues = getContextValuesIn(getCurrentStore(), context2);
    contextValues.push(props.value);
    let string;
    try {
      string = props.children ? (Array.isArray(props.children) ? new JSXFragmentNode("", {}, props.children) : props.children).toString() : "";
    } catch (e) {
      contextValues.pop();
      throw e;
    }
    if (string instanceof Promise) {
      return string.finally(() => contextValues.pop()).then((resString) => raw(resString, resString.callbacks));
    } else {
      contextValues.pop();
      return raw(string);
    }
  }), "context");
  context2.values = values;
  context2.Provider = context2;
  context2[DOM_RENDERER] = createContextProviderFunction(values);
  globalContexts.push(context2);
  return context2;
}, "createContext");
var useContext = /* @__PURE__ */ __name((context2) => {
  return readContextValueIn(getCurrentStore(), context2);
}, "useContext");

// node_modules/hono/dist/jsx/intrinsic-element/common.js
var deDupeKeyMap = {
  title: [],
  script: ["src"],
  style: ["data-href"],
  link: ["href"],
  meta: ["name", "httpEquiv", "charset", "itemProp"]
};
var domRenderers = {};
var dataPrecedenceAttr = "data-precedence";
var isStylesheetLinkWithPrecedence = /* @__PURE__ */ __name((props) => props.rel === "stylesheet" && "precedence" in props, "isStylesheetLinkWithPrecedence");
var shouldDeDupeByKey = /* @__PURE__ */ __name((tagName, supportSort) => {
  if (tagName === "link") {
    return supportSort;
  }
  return deDupeKeyMap[tagName].length > 0;
}, "shouldDeDupeByKey");

// node_modules/hono/dist/jsx/intrinsic-element/components.js
var components_exports = {};
__export(components_exports, {
  button: () => button,
  form: () => form,
  input: () => input,
  link: () => link,
  meta: () => meta,
  script: () => script,
  style: () => style,
  title: () => title2
});

// node_modules/hono/dist/jsx/children.js
var toArray = /* @__PURE__ */ __name((children) => Array.isArray(children) ? children : [children], "toArray");

// node_modules/hono/dist/jsx/intrinsic-element/components.js
var metaTagMap = /* @__PURE__ */ new WeakMap();
var insertIntoHead = /* @__PURE__ */ __name((tagName, tag, props, precedence) => ({ buffer, context: context2 }) => {
  if (!buffer) {
    return;
  }
  const map = metaTagMap.get(context2) || {};
  metaTagMap.set(context2, map);
  const tags = map[tagName] ||= [];
  let duped = false;
  const deDupeKeys = deDupeKeyMap[tagName];
  const deDupeByKey = shouldDeDupeByKey(tagName, precedence !== void 0);
  if (deDupeByKey) {
    LOOP: for (const [, tagProps] of tags) {
      if (tagName === "link" && !(tagProps.rel === "stylesheet" && tagProps[dataPrecedenceAttr] !== void 0)) {
        continue;
      }
      for (const key of deDupeKeys) {
        if ((tagProps?.[key] ?? null) === props?.[key]) {
          duped = true;
          break LOOP;
        }
      }
    }
  }
  if (duped) {
    buffer[0] = buffer[0].replaceAll(tag, "");
  } else if (deDupeByKey || tagName === "link") {
    tags.push([tag, props, precedence]);
  } else {
    tags.unshift([tag, props, precedence]);
  }
  if (buffer[0].indexOf("</head>") !== -1) {
    let insertTags;
    if (tagName === "link" || precedence !== void 0) {
      const precedences = [];
      insertTags = tags.map(([tag2, , tagPrecedence], index) => {
        if (tagPrecedence === void 0) {
          return [tag2, Number.MAX_SAFE_INTEGER, index];
        }
        let order = precedences.indexOf(tagPrecedence);
        if (order === -1) {
          precedences.push(tagPrecedence);
          order = precedences.length - 1;
        }
        return [tag2, order, index];
      }).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(([tag2]) => tag2);
    } else {
      insertTags = tags.map(([tag2]) => tag2);
    }
    insertTags.forEach((tag2) => {
      buffer[0] = buffer[0].replaceAll(tag2, "");
    });
    buffer[0] = buffer[0].replace(/(?=<\/head>)/, insertTags.join(""));
  }
}, "insertIntoHead");
var returnWithoutSpecialBehavior = /* @__PURE__ */ __name((tag, children, props) => raw(new JSXNode(tag, props, toArray(children ?? [])).toString()), "returnWithoutSpecialBehavior");
var documentMetadataTag = /* @__PURE__ */ __name((tag, children, props, sort) => {
  if ("itemProp" in props) {
    return returnWithoutSpecialBehavior(tag, children, props);
  }
  let { precedence, blocking, ...restProps } = props;
  precedence = sort ? precedence ?? "" : void 0;
  if (sort) {
    restProps[dataPrecedenceAttr] = precedence;
  }
  const string = new JSXNode(tag, restProps, toArray(children || [])).toString();
  if (string instanceof Promise) {
    return string.then(
      (resString) => raw(string, [
        ...resString.callbacks || [],
        insertIntoHead(tag, resString, restProps, precedence)
      ])
    );
  } else {
    return raw(string, [insertIntoHead(tag, string, restProps, precedence)]);
  }
}, "documentMetadataTag");
var title2 = /* @__PURE__ */ __name(({ children, ...props }) => {
  const nameSpaceContext2 = getNameSpaceContext();
  if (nameSpaceContext2) {
    const context2 = useContext(nameSpaceContext2);
    if (context2 === "svg" || context2 === "head") {
      return new JSXNode(
        "title",
        props,
        toArray(children ?? [])
      );
    }
  }
  return documentMetadataTag("title", children, props, false);
}, "title");
var script = /* @__PURE__ */ __name(({
  children,
  ...props
}) => {
  const nameSpaceContext2 = getNameSpaceContext();
  if (["src", "async"].some((k) => !props[k]) || nameSpaceContext2 && useContext(nameSpaceContext2) === "head") {
    return returnWithoutSpecialBehavior("script", children, props);
  }
  return documentMetadataTag("script", children, props, false);
}, "script");
var style = /* @__PURE__ */ __name(({
  children,
  ...props
}) => {
  if (!["href", "precedence"].every((k) => k in props)) {
    return returnWithoutSpecialBehavior("style", children, props);
  }
  props["data-href"] = props.href;
  delete props.href;
  return documentMetadataTag("style", children, props, true);
}, "style");
var link = /* @__PURE__ */ __name(({ children, ...props }) => {
  if (["onLoad", "onError"].some((k) => k in props) || props.rel === "stylesheet" && (!("precedence" in props) || "disabled" in props)) {
    return returnWithoutSpecialBehavior("link", children, props);
  }
  return documentMetadataTag("link", children, props, isStylesheetLinkWithPrecedence(props));
}, "link");
var meta = /* @__PURE__ */ __name(({ children, ...props }) => {
  const nameSpaceContext2 = getNameSpaceContext();
  if (nameSpaceContext2 && useContext(nameSpaceContext2) === "head") {
    return returnWithoutSpecialBehavior("meta", children, props);
  }
  return documentMetadataTag("meta", children, props, false);
}, "meta");
var newJSXNode = /* @__PURE__ */ __name((tag, { children, ...props }) => (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  new JSXNode(tag, props, toArray(children ?? []))
), "newJSXNode");
var form = /* @__PURE__ */ __name((props) => {
  if (typeof props.action === "function") {
    props.action = PERMALINK in props.action ? props.action[PERMALINK] : void 0;
  }
  return newJSXNode("form", props);
}, "form");
var formActionableElement = /* @__PURE__ */ __name((tag, props) => {
  if (typeof props.formAction === "function") {
    props.formAction = PERMALINK in props.formAction ? props.formAction[PERMALINK] : void 0;
  }
  return newJSXNode(tag, props);
}, "formActionableElement");
var input = /* @__PURE__ */ __name((props) => formActionableElement("input", props), "input");
var button = /* @__PURE__ */ __name((props) => formActionableElement("button", props), "button");

// node_modules/hono/dist/jsx/utils.js
var normalizeElementKeyMap = /* @__PURE__ */ new Map([
  ["className", "class"],
  ["htmlFor", "for"],
  ["crossOrigin", "crossorigin"],
  ["httpEquiv", "http-equiv"],
  ["itemProp", "itemprop"],
  ["fetchPriority", "fetchpriority"],
  ["noModule", "nomodule"],
  ["formAction", "formaction"]
]);
var normalizeIntrinsicElementKey = /* @__PURE__ */ __name((key) => normalizeElementKeyMap.get(key) || key, "normalizeIntrinsicElementKey");
var invalidAttributeNameCharRe = /[\s"'<>/=`\\\x00-\x1f\x7f-\x9f]/;
var validAttributeNameCache = /* @__PURE__ */ new Set();
var validAttributeNameCacheMax = 1024;
var invalidTagNameCharRe = /^[!?]|[\s"'<>/=`\\\x00-\x1f\x7f-\x9f]/;
var validTagNameCache = /* @__PURE__ */ new Set();
var validTagNameCacheMax = 256;
var cacheValidName = /* @__PURE__ */ __name((cache, max, name) => {
  if (cache.size >= max) {
    cache.clear();
  }
  cache.add(name);
}, "cacheValidName");
var isValidTagName = /* @__PURE__ */ __name((name) => {
  if (validTagNameCache.has(name)) {
    return true;
  }
  if (typeof name !== "string") {
    return false;
  }
  if (name.length === 0) {
    return true;
  }
  if (invalidTagNameCharRe.test(name)) {
    return false;
  }
  cacheValidName(validTagNameCache, validTagNameCacheMax, name);
  return true;
}, "isValidTagName");
var isValidAttributeName = /* @__PURE__ */ __name((name) => {
  if (validAttributeNameCache.has(name)) {
    return true;
  }
  const len = name.length;
  if (len === 0) {
    return false;
  }
  for (let i = 0; i < len; i++) {
    const c = name.charCodeAt(i);
    if (!(c >= 97 && c <= 122 || // a-z
    c >= 65 && c <= 90 || // A-Z
    c >= 48 && c <= 57 || // 0-9
    c === 45 || // -
    c === 95 || // _
    c === 46 || // .
    c === 58)) {
      if (!invalidAttributeNameCharRe.test(name)) {
        cacheValidName(validAttributeNameCache, validAttributeNameCacheMax, name);
        return true;
      } else {
        return false;
      }
    }
  }
  cacheValidName(validAttributeNameCache, validAttributeNameCacheMax, name);
  return true;
}, "isValidAttributeName");
var invalidStylePropertyNameCharRe = /[\s"'():;\\/\[\]{}\x00-\x1f\x7f-\x9f]/;
var validStylePropertyNameCache = /* @__PURE__ */ new Set();
var validStylePropertyNameCacheMax = 1024;
var isValidStylePropertyName = /* @__PURE__ */ __name((name) => {
  if (validStylePropertyNameCache.has(name)) {
    return true;
  }
  const len = name.length;
  if (len === 0) {
    return false;
  }
  for (let i = 0; i < len; i++) {
    const c = name.charCodeAt(i);
    if (!(c >= 97 && c <= 122 || // a-z
    c >= 65 && c <= 90 || // A-Z
    c >= 48 && c <= 57 || // 0-9
    c === 45 || // -
    c === 95)) {
      if (!invalidStylePropertyNameCharRe.test(name)) {
        cacheValidName(validStylePropertyNameCache, validStylePropertyNameCacheMax, name);
        return true;
      } else {
        return false;
      }
    }
  }
  cacheValidName(validStylePropertyNameCache, validStylePropertyNameCacheMax, name);
  return true;
}, "isValidStylePropertyName");
var unsafeStyleValueCharRe = /[;"'\\/\[\](){}]/;
var hasUnsafeStyleValue = /* @__PURE__ */ __name((value) => {
  if (!unsafeStyleValueCharRe.test(value)) {
    return false;
  }
  let quote = 0;
  const blockStack = [];
  for (let i = 0, len = value.length; i < len; i++) {
    const c = value.charCodeAt(i);
    if (c === 92) {
      if (i === len - 1) {
        return true;
      }
      i++;
    } else if (quote !== 0) {
      if (c === 10 || c === 12 || c === 13) {
        return true;
      }
      if (c === quote) {
        quote = 0;
      }
    } else if (c === 47 && value.charCodeAt(i + 1) === 42) {
      const end = value.indexOf("*/", i + 2);
      if (end === -1) {
        return true;
      }
      i = end + 1;
    } else if (c === 34 || c === 39) {
      quote = c;
    } else if (c === 40) {
      blockStack.push(41);
    } else if (c === 91) {
      blockStack.push(93);
    } else if (c === 123 || c === 125) {
      return true;
    } else if (c === 41 || c === 93) {
      if (blockStack[blockStack.length - 1] !== c) {
        return true;
      }
      blockStack.pop();
    } else if (c === 59 && blockStack.length === 0) {
      return true;
    }
  }
  return quote !== 0 || blockStack.length !== 0;
}, "hasUnsafeStyleValue");
var styleObjectForEach = /* @__PURE__ */ __name((style2, fn) => {
  for (const [k, v] of Object.entries(style2)) {
    const key = k[0] === "-" || !/[A-Z]/.test(k) ? k : k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
    if (!isValidStylePropertyName(key)) {
      continue;
    }
    if (v == null) {
      fn(key, null);
      continue;
    }
    let value;
    if (typeof v === "number") {
      value = !key.match(
        /^(?:a|border-im|column(?:-c|s)|flex(?:$|-[^b])|grid-(?:ar|[^a])|font-w|li|or|sca|st|ta|wido|z)|ty$/
      ) ? `${v}px` : `${v}`;
    } else if (typeof v === "string") {
      if (hasUnsafeStyleValue(v)) {
        continue;
      }
      value = v;
    } else {
      continue;
    }
    fn(key, value);
  }
}, "styleObjectForEach");

// node_modules/hono/dist/jsx/base.js
var nameSpaceContext = void 0;
var getNameSpaceContext = /* @__PURE__ */ __name(() => nameSpaceContext, "getNameSpaceContext");
var toSVGAttributeName = /* @__PURE__ */ __name((key) => /[A-Z]/.test(key) && // Presentation attributes are findable in style object. "clip-path", "font-size", "stroke-width", etc.
// Or other un-deprecated kebab-case attributes. "overline-position", "paint-order", "strikethrough-position", etc.
key.match(
  /^(?:al|basel|clip(?:Path|Rule)$|co|do|fill|fl|fo|gl|let|lig|i|marker[EMS]|o|pai|pointe|sh|st[or]|text[^L]|tr|u|ve|w)/
) ? key.replace(/([A-Z])/g, "-$1").toLowerCase() : key, "toSVGAttributeName");
var emptyTags = [
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
];
var booleanAttributes = [
  "allowfullscreen",
  "async",
  "autofocus",
  "autoplay",
  "checked",
  "controls",
  "default",
  "defer",
  "disabled",
  "download",
  "formnovalidate",
  "hidden",
  "inert",
  "ismap",
  "itemscope",
  "loop",
  "multiple",
  "muted",
  "nomodule",
  "novalidate",
  "open",
  "playsinline",
  "readonly",
  "required",
  "reversed",
  "selected"
];
var childrenToStringToBuffer = /* @__PURE__ */ __name((children, buffer) => {
  for (let i = 0, len = children.length; i < len; i++) {
    const child = children[i];
    if (typeof child === "string") {
      escapeToBuffer(child, buffer);
    } else if (typeof child === "boolean" || child === null || child === void 0) {
      continue;
    } else if (child instanceof JSXNode) {
      child.toStringToBuffer(buffer);
    } else if (typeof child === "number" || child.isEscaped) {
      ;
      buffer[0] += child;
    } else if (child instanceof Promise) {
      buffer.unshift("", child);
    } else {
      childrenToStringToBuffer(child, buffer);
    }
  }
}, "childrenToStringToBuffer");
var JSXNode = class {
  static {
    __name(this, "JSXNode");
  }
  tag;
  props;
  key;
  children;
  isEscaped = true;
  suspendedContext;
  constructor(tag, props, children) {
    if (typeof tag !== "function" && !isValidTagName(tag)) {
      throw new Error(`Invalid JSX tag name: ${tag}`);
    }
    this.tag = tag;
    this.props = props;
    this.children = children;
  }
  get type() {
    return this.tag;
  }
  // Added for compatibility with libraries that rely on React's internal structure
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  get ref() {
    return this.props.ref || null;
  }
  toString() {
    const render = /* @__PURE__ */ __name(() => {
      const buffer = [""];
      this.toStringToBuffer(buffer);
      return buffer.length === 1 ? "callbacks" in buffer ? resolveCallbackSync(raw(buffer[0], buffer.callbacks)).toString() : buffer[0] : stringBufferToString(buffer, buffer.callbacks);
    }, "render");
    return this.suspendedContext ? this.suspendedContext(render) : runWithRenderContext(render);
  }
  toStringToBuffer(buffer) {
    const tag = this.tag;
    const props = this.props;
    let { children } = this;
    buffer[0] += `<${tag}`;
    const normalizeKey = tag === "svg" || nameSpaceContext && useContext(nameSpaceContext) === "svg" ? (key) => toSVGAttributeName(normalizeIntrinsicElementKey(key)) : (key) => normalizeIntrinsicElementKey(key);
    for (let [key, v] of Object.entries(props)) {
      key = normalizeKey(key);
      if (!isValidAttributeName(key)) {
        continue;
      }
      if (key === "children") {
      } else if (key === "style" && typeof v === "object") {
        let styleStr = "";
        styleObjectForEach(v, (property, value) => {
          if (value != null) {
            styleStr += `${styleStr ? ";" : ""}${property}:${value}`;
          }
        });
        buffer[0] += ' style="';
        escapeToBuffer(styleStr, buffer);
        buffer[0] += '"';
      } else if (typeof v === "string") {
        buffer[0] += ` ${key}="`;
        escapeToBuffer(v, buffer);
        buffer[0] += '"';
      } else if (v === null || v === void 0) {
      } else if (typeof v === "number" || v.isEscaped) {
        buffer[0] += ` ${key}="${v}"`;
      } else if (typeof v === "boolean" && booleanAttributes.includes(key)) {
        if (v) {
          buffer[0] += ` ${key}=""`;
        }
      } else if (key === "dangerouslySetInnerHTML") {
        if (children.length > 0) {
          throw new Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
        }
        children = [raw(v.__html)];
      } else if (v instanceof Promise) {
        buffer[0] += ` ${key}="`;
        buffer.unshift('"', v);
      } else if (typeof v === "function") {
        if (!key.startsWith("on") && key !== "ref") {
          throw new Error(`Invalid prop '${key}' of type 'function' supplied to '${tag}'.`);
        }
      } else {
        buffer[0] += ` ${key}="`;
        escapeToBuffer(v.toString(), buffer);
        buffer[0] += '"';
      }
    }
    if (emptyTags.includes(tag) && children.length === 0) {
      buffer[0] += "/>";
      return;
    }
    buffer[0] += ">";
    childrenToStringToBuffer(children, buffer);
    buffer[0] += `</${tag}>`;
  }
};
var JSXFunctionNode = class extends JSXNode {
  static {
    __name(this, "JSXFunctionNode");
  }
  toStringToBuffer(buffer) {
    const { children } = this;
    const props = { ...this.props };
    if (children.length) {
      props.children = children.length === 1 ? children[0] : children;
    }
    const res = this.tag.call(null, props);
    if (typeof res === "boolean" || res == null) {
      return;
    } else if (res instanceof Promise) {
      if (globalContexts.length === 0) {
        buffer.unshift("", res);
      } else {
        const suspendedContext = captureRenderContext();
        buffer.unshift(
          "",
          res.then((childRes) => {
            if (childRes instanceof JSXNode) {
              childRes.suspendedContext = suspendedContext;
            }
            return childRes;
          })
        );
      }
    } else if (res instanceof JSXNode) {
      res.toStringToBuffer(buffer);
    } else if (typeof res === "number" || res.isEscaped) {
      buffer[0] += res;
      if (res.callbacks) {
        buffer.callbacks ||= [];
        buffer.callbacks.push(...res.callbacks);
      }
    } else {
      escapeToBuffer(res, buffer);
    }
  }
};
var JSXFragmentNode = class extends JSXNode {
  static {
    __name(this, "JSXFragmentNode");
  }
  toStringToBuffer(buffer) {
    childrenToStringToBuffer(this.children, buffer);
  }
};
var initDomRenderer = false;
var jsxFn = /* @__PURE__ */ __name((tag, props, children) => {
  if (!initDomRenderer) {
    for (const k in domRenderers) {
      ;
      components_exports[k][DOM_RENDERER] = domRenderers[k];
    }
    initDomRenderer = true;
  }
  if (typeof tag === "function") {
    return new JSXFunctionNode(tag, props, children);
  } else if (components_exports[tag]) {
    return new JSXFunctionNode(
      components_exports[tag],
      props,
      children
    );
  } else if (tag === "svg" || tag === "head") {
    nameSpaceContext ||= createContext("");
    return new JSXNode(tag, props, [
      new JSXFunctionNode(
        nameSpaceContext,
        {
          value: tag
        },
        children
      )
    ]);
  } else {
    return new JSXNode(tag, props, children);
  }
}, "jsxFn");
var Fragment = /* @__PURE__ */ __name(({
  children
}) => {
  return new JSXFragmentNode(
    "",
    {
      children
    },
    Array.isArray(children) ? children : children ? [children] : []
  );
}, "Fragment");

// node_modules/hono/dist/jsx/jsx-dev-runtime.js
function jsxDEV(tag, props, key) {
  let node;
  if (!props || !("children" in props)) {
    node = jsxFn(tag, props, []);
  } else {
    const children = props.children;
    node = Array.isArray(children) ? jsxFn(tag, props, children) : jsxFn(tag, props, [children]);
  }
  node.key = key;
  return node;
}
__name(jsxDEV, "jsxDEV");

// src/ui.tsx
var Layout = /* @__PURE__ */ __name((props) => {
  const canonical = props.siteUrl.replace(/\/$/, "") + (props.path ?? "");
  return /* @__PURE__ */ jsxDEV("html", { lang: "en", children: [
    /* @__PURE__ */ jsxDEV("head", { children: [
      /* @__PURE__ */ jsxDEV("meta", { charset: "utf-8" }),
      /* @__PURE__ */ jsxDEV("meta", { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" }),
      /* @__PURE__ */ jsxDEV("title", { children: props.title }),
      /* @__PURE__ */ jsxDEV("meta", { name: "description", content: props.description }),
      /* @__PURE__ */ jsxDEV("link", { rel: "canonical", href: canonical }),
      /* @__PURE__ */ jsxDEV("meta", { name: "theme-color", content: "#04050a" }),
      /* @__PURE__ */ jsxDEV("link", { rel: "icon", href: "/logo.svg" }),
      /* @__PURE__ */ jsxDEV("meta", { property: "og:type", content: "website" }),
      /* @__PURE__ */ jsxDEV("meta", { property: "og:title", content: props.title }),
      /* @__PURE__ */ jsxDEV("meta", { property: "og:description", content: props.description }),
      /* @__PURE__ */ jsxDEV("meta", { property: "og:image", content: props.siteUrl.replace(/\/$/, "") + "/logo.svg" }),
      /* @__PURE__ */ jsxDEV("meta", { property: "og:url", content: canonical }),
      /* @__PURE__ */ jsxDEV("meta", { name: "twitter:card", content: "summary_large_image" }),
      props.jsonLd ? /* @__PURE__ */ jsxDEV(
        "script",
        {
          type: "application/ld+json",
          dangerouslySetInnerHTML: { __html: JSON.stringify(props.jsonLd) }
        }
      ) : null,
      /* @__PURE__ */ jsxDEV("style", { dangerouslySetInnerHTML: { __html: CSS } })
    ] }),
    /* @__PURE__ */ jsxDEV("body", { children: [

      props.children,
      /* @__PURE__ */ jsxDEV("script", { dangerouslySetInnerHTML: { __html: GALLERY_JS } })
    ] })
  ] });
}, "Layout");
var CityBackground = /* @__PURE__ */ __name(() => /* @__PURE__ */ jsxDEV("div", { class: "city-bg", "aria-hidden": "true", children: [
  /* @__PURE__ */ jsxDEV("div", { class: "starfield" }),
  /* @__PURE__ */ jsxDEV("div", { class: "haze" }),
  /* @__PURE__ */ jsxDEV("div", { class: "fog" }),
  /* @__PURE__ */ jsxDEV("svg", { class: "skyline back", viewBox: "0 0 1440 500", preserveAspectRatio: "xMidYMax slice", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsxDEV("g", { fill: "#161a26", children: [
    /* @__PURE__ */ jsxDEV("rect", { x: "0", y: "400", width: "150", height: "100" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "170", y: "380", width: "160", height: "120" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "360", y: "412", width: "130", height: "88" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "520", y: "392", width: "150", height: "108" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "700", y: "402", width: "150", height: "98" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "880", y: "386", width: "160", height: "114" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "1070", y: "408", width: "150", height: "92" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "1250", y: "396", width: "190", height: "104" })
  ] }) }),
  /* @__PURE__ */ jsxDEV("svg", { class: "skyline mid", viewBox: "0 0 1440 500", preserveAspectRatio: "xMidYMax slice", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsxDEV("g", { fill: "#0e1017", children: [
    /* @__PURE__ */ jsxDEV("rect", { x: "20", y: "360", width: "100", height: "140" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "140", y: "330", width: "90", height: "170" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "250", y: "380", width: "120", height: "120" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "390", y: "340", width: "80", height: "160" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "500", y: "360", width: "110", height: "140" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "640", y: "320", width: "90", height: "180" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "760", y: "370", width: "100", height: "130" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "880", y: "340", width: "120", height: "160" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "1020", y: "360", width: "94", height: "140" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "1130", y: "330", width: "110", height: "170" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "1260", y: "372", width: "100", height: "128" }),
    /* @__PURE__ */ jsxDEV("rect", { x: "1372", y: "350", width: "68", height: "150" })
  ] }) }),
  /* @__PURE__ */ jsxDEV("svg", { class: "skyline front", viewBox: "0 0 1440 500", preserveAspectRatio: "xMidYMax slice", xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ jsxDEV("g", { fill: "#08090e", children: [
      /* @__PURE__ */ jsxDEV("rect", { x: "0", y: "250", width: "120", height: "250" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "126", y: "300", width: "74", height: "200" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "206", y: "170", width: "110", height: "330" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "326", y: "230", width: "64", height: "270" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "396", y: "120", width: "140", height: "380" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "546", y: "270", width: "80", height: "230" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "636", y: "200", width: "96", height: "300" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "742", y: "150", width: "120", height: "350" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "872", y: "260", width: "70", height: "240" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "952", y: "190", width: "104", height: "310" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "1066", y: "300", width: "64", height: "200" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "1140", y: "160", width: "126", height: "340" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "1276", y: "240", width: "88", height: "260" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "1372", y: "210", width: "68", height: "290" })
    ] }),
    /* @__PURE__ */ jsxDEV("g", { fill: "#c79a54", "fill-opacity": "0.3", children: [
      /* @__PURE__ */ jsxDEV("rect", { x: "18", y: "300", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "70", y: "382", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "150", y: "344", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "230", y: "212", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "282", y: "262", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "252", y: "332", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "346", y: "272", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "420", y: "162", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "470", y: "212", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "440", y: "282", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "492", y: "360", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "566", y: "312", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "656", y: "242", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "702", y: "302", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "762", y: "192", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "840", y: "242", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "782", y: "322", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "892", y: "302", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "972", y: "232", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "1020", y: "192", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "1002", y: "302", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "1086", y: "342", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "1160", y: "202", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "1240", y: "252", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "1182", y: "342", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "1296", y: "282", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "1392", y: "252", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "1416", y: "342", width: "4", height: "6" })
    ] }),
    /* @__PURE__ */ jsxDEV("g", { fill: "#a8505a", "fill-opacity": "0.34", children: [
      /* @__PURE__ */ jsxDEV("rect", { x: "502", y: "152", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "812", y: "152", width: "4", height: "6" }),
      /* @__PURE__ */ jsxDEV("rect", { x: "1212", y: "162", width: "4", height: "6" })
    ] })
  ] }),
  /* @__PURE__ */ jsxDEV("div", { class: "ground-glow" }),
  /* @__PURE__ */ jsxDEV("div", { class: "bg-dim" })
] }), "CityBackground");
// Font Awesome Free brands, CC BY 4.0: https://fontawesome.com/license/free
const BRAND_PATHS = {"instagram": "M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z", "tiktok": "M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"};
function SocialLinks(p){return jsxDEV('span',{class:'nav-socials',children:['instagram','tiktok'].filter(n=>p[n]&&p[n]!=='#').map(n=>jsxDEV('a',{href:p[n],class:'social-link',target:'_blank',rel:'noopener noreferrer','aria-label':n==='instagram'?'Instagram':'TikTok',children:jsxDEV('svg',{viewBox:'0 0 448 512',width:18,height:20,fill:'currentColor','aria-hidden':'true',children:jsxDEV('path',{d:BRAND_PATHS[n]})})}))});}
function BookingContact(p){return adminEl('aside',{class:'booking-contact'},adminEl('p',{class:'admin-kicker'},'LET’S PLAN YOUR EVENT'),adminEl('h2',{},'Your occasion. Your soundtrack.'),adminEl('p',{},'Weddings, private celebrations, nightlife and corporate events across New York City. Tell DJ Chan about the room, the guests, and the moments you want to remember.'),adminEl('a',{class:'contact-email',href:'mailto:'+p.contactEmail},p.contactEmail),adminEl(SocialLinks,p),adminEl('h3',{},'Frequently asked questions'),...[['Can I choose the music?','Share your favorite genres, must-play songs, and do-not-play list. The set is shaped around your guests and the flow of your event.'],['Which package should I choose?','Choose the closest match for your occasion. Include your schedule, venue and guest count so DJ Chan can confirm the right coverage and setup.'],['How do I reserve my date?','Send your event details using this form, then review the available payment options. Your booking and payment are reviewed before the event is confirmed.'],['What if my event needs more time?','Add your timeline and any extra requirements in the message. Extended coverage, venue needs and special requests can be discussed before confirming.']].map(([q,a])=>adminEl('details',{},adminEl('summary',{},q),adminEl('p',{},a))));}
var Header = /* @__PURE__ */ __name((p) => /* @__PURE__ */ jsxDEV("header", { class: "site-head", children: [
  /* @__PURE__ */ jsxDEV("a", { href: "/", class: "brand", "aria-label": "DJ Chan home", children: [
    /* @__PURE__ */ jsxDEV("img", { src: "/logo.svg", alt: "DJ Chan", width: "52", height: "52" }),
    /* @__PURE__ */ jsxDEV("span", { children: "DJ\xA0CHAN" })
  ] }),
  jsxDEV("nav", { class: "header-actions", children: [jsxDEV(SocialLinks,{instagram:p.instagram||"https://www.instagram.com/frandypeter64/",tiktok:p.tiktok}),jsxDEV("a", { href: "/book", class: "btn btn-gold btn-sm", children: "Book now" })] })
] }), "Header");
var Footer = /* @__PURE__ */ __name((p) => /* @__PURE__ */ jsxDEV("footer", { class: "site-foot", children: [
  /* @__PURE__ */ jsxDEV("img", { src: "/logo.svg", alt: "", width: "40", height: "40", "aria-hidden": "true" }),
  /* @__PURE__ */ jsxDEV("div", { class: "foot-links", children: [
    /* @__PURE__ */ jsxDEV("a", { href: p.instagram, children: "Instagram" }),
    /* @__PURE__ */ jsxDEV("a", { href: p.tiktok, children: "TikTok" }),
    /* @__PURE__ */ jsxDEV("a", { href: `mailto:${p.contactEmail}`, children: p.contactEmail }),
    jsxDEV("a", { href: "/admin", children: "Admin" }),
    jsxDEV("a", { class: "footer-credit", href: "https://christianbjeudy.com", target: "_blank", rel: "noopener noreferrer", children: "Made by christianbjeudy.com" })
  ] }),
  /* @__PURE__ */ jsxDEV("p", { class: "muted", children: [
    "\xA9 ",
    (/* @__PURE__ */ new Date()).getFullYear(),
    " DJ Chan. All rights reserved."
  ] })
] }), "Footer");
var CSS = `
:root{
  --bg:#04050a; --gold:#d4af57; --gold-deep:#9c722b; --gold-soft:#806329; --gold-bright:#f4dda0; --gold-gradient:linear-gradient(135deg,#f6e6b4 0%,#d4af57 48%,#a67c32 100%);
  --steel:#9aa1b2;
  --panel:rgba(16,18,24,.62); --panel-solid:#0d0e13;
  --ink:#e7e9ef; --muted:#858b9a; --line:rgba(150,160,180,.12); --line-strong:rgba(160,170,190,.22);
  --radius:16px;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{
  background:#04050a; color:var(--ink);
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
  line-height:1.6;-webkit-font-smoothing:antialiased;min-height:100dvh;
}
a{color:var(--gold-bright);text-decoration:none}
img{display:block}
.muted{color:var(--muted)}
.wrap{max-width:720px;margin:0 auto;padding:0 20px}
body>*:not(.city-bg){position:relative;z-index:1}

/* ---------- Cinematic city night background ---------- */
.city-bg{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;
  background:linear-gradient(180deg,#04050a 0%,#05060c 40%,#0a0b12 70%,#121008 100%)}
.starfield{position:absolute;inset:-10% 0 46%;background-repeat:repeat;background-size:440px 440px;opacity:.16;will-change:transform;
  background-image:
    radial-gradient(1px 1px at 40px 60px,#aeb4c4,transparent),
    radial-gradient(1px 1px at 180px 120px,#98a0b4,transparent),
    radial-gradient(1px 1px at 320px 40px,#aeb4c4,transparent),
    radial-gradient(1px 1px at 120px 260px,#8a90a4,transparent)}
.haze{position:absolute;left:0;right:0;bottom:0;height:56vh;will-change:transform;
  background:radial-gradient(130% 92% at 50% 122%,rgba(184,145,64,.2),rgba(112,85,34,.09) 42%,transparent 70%)}
.fog{position:absolute;left:-25%;right:-25%;bottom:16vh;height:26vh;filter:blur(26px);opacity:.6;will-change:transform;
  background:linear-gradient(180deg,transparent,rgba(120,124,150,.06) 45%,transparent);
  animation:drift 120s ease-in-out infinite alternate}
.skyline{position:absolute;left:-2%;right:-2%;bottom:0;width:104%;will-change:transform}
.skyline.back{height:40vh;opacity:.55}
.skyline.mid{height:46vh;opacity:.8}
.skyline.front{height:52vh}
.ground-glow{position:absolute;left:0;right:0;bottom:0;height:22vh;mix-blend-mode:screen;
  background:linear-gradient(180deg,transparent,rgba(156,114,43,.14) 60%,rgba(212,175,87,.24))}
.bg-dim{position:absolute;inset:0;background:#000;opacity:.6}
@keyframes drift{from{transform:translateX(-8%)}to{transform:translateX(8%)}}
@media(prefers-reduced-motion:reduce){ .fog{animation:none} }

/* ---------- Mobile: link in bio ---------- */
.site-head{display:flex;align-items:center;justify-content:space-between;max-width:720px;margin:0 auto;padding:16px 20px}
.brand{display:flex;align-items:center;gap:10px;color:var(--ink);font-weight:800;letter-spacing:2px;font-size:15px}
.brand img{border-radius:10px}

.gold-text{background:var(--gold-gradient);
  -webkit-background-clip:text;background-clip:text;color:transparent}

.hero{text-align:center;padding:24px 20px 8px}
.hero .logo-badge{width:196px;height:196px;margin:0 auto 10px;border-radius:24px;
  box-shadow:0 0 0 1px rgba(160,170,190,.2),0 20px 60px rgba(0,0,0,.55),0 0 46px rgba(212,175,87,.2)}
.hero h1{font-size:13px;letter-spacing:5px;color:var(--muted);text-transform:uppercase;margin:0 0 6px;font-weight:700}
.hero .tag{font-size:19px;font-weight:600;margin:0 auto;max-width:26ch}

.links{max-width:460px;margin:22px auto 0;display:flex;flex-direction:column;gap:12px;padding:0 20px}
.link-btn{display:flex;align-items:center;justify-content:center;gap:10px;padding:16px;border-radius:14px;font-weight:700;font-size:15px;
  border:1px solid var(--line);background:var(--panel);color:var(--ink);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
  transition:transform .12s ease,border-color .12s ease,box-shadow .12s ease}
.link-btn:hover{transform:translateY(-2px);border-color:var(--gold);box-shadow:0 0 22px rgba(212,175,87,.28)}
.link-btn.primary{background:var(--gold-gradient);color:#171208;border:none;box-shadow:0 8px 34px rgba(212,175,87,.4)}

.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:14px 22px;border-radius:12px;font-weight:700;font-size:15px;cursor:pointer;
  border:1px solid var(--line-strong);background:var(--panel);color:var(--ink);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transition:transform .12s ease,box-shadow .12s ease}
.btn:hover{transform:translateY(-1px);box-shadow:0 0 22px rgba(212,175,87,.24)}
.btn-sm{padding:9px 16px;font-size:13px;border-radius:10px}
.btn-gold{background:var(--gold-gradient);color:#171208;border:none;box-shadow:0 6px 26px rgba(212,175,87,.4)}
.btn-block{width:100%}

section.band{padding:34px 0}
h2.section-title{font-size:12px;letter-spacing:4px;text-transform:uppercase;color:var(--muted);text-align:center;margin:0 0 20px}

.cards{display:grid;gap:14px}
@media(min-width:640px){.cards{grid-template-columns:1fr 1fr}}
.card{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:20px;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
.card:hover{border-color:var(--line-strong)}
.card h3{margin:0 0 2px;font-size:19px}
.card .price{font-size:24px;font-weight:800;margin:10px 0 2px}
.card .dep{font-size:13px;color:var(--muted);margin:0 0 12px}
.card ul{list-style:none;padding:0;margin:0 0 16px}
.card li{padding:5px 0 5px 22px;position:relative;font-size:14px;color:#c4c8d3}
.card li:before{content:"";position:absolute;left:0;top:12px;width:9px;height:9px;border-radius:50%;
  background:var(--gold);box-shadow:0 0 8px var(--gold)}

form{display:flex;flex-direction:column;gap:16px}
label{font-size:13px;color:var(--muted);font-weight:600;display:block;margin-bottom:6px;letter-spacing:.3px}
input,select,textarea{width:100%;padding:14px;border-radius:12px;border:1px solid var(--line);
  background:rgba(6,8,16,.6);color:var(--ink);font-size:16px;font-family:inherit}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px rgba(212,175,87,.2)}
.row{display:grid;gap:16px}
@media(min-width:560px){.row.two{grid-template-columns:1fr 1fr}}
.pay-opts{display:grid;gap:12px}
.pay-opt{border:1px solid var(--line);border-radius:12px;padding:14px;display:flex;gap:12px;align-items:flex-start;cursor:pointer;background:rgba(6,8,16,.5)}
.pay-opt input{width:auto;margin-top:4px}
.pay-opt.sel{border-color:var(--gold);box-shadow:0 0 0 2px rgba(212,175,87,.24)}
.pay-opt b{display:block}

.panel{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:22px;margin-top:20px;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
.notice{border-radius:12px;padding:14px 16px;margin:16px 0;font-size:14px}
.notice.ok{background:rgba(40,150,100,.14);border:1px solid rgba(46,190,130,.4);color:#79e6b4}
.notice.warn{background:rgba(200,150,40,.12);border:1px solid rgba(210,160,50,.38);color:#e6be6a}
.notice.err{background:rgba(200,40,60,.16);border:1px solid rgba(210,50,70,.44);color:#ff9aa9}

table{width:100%;border-collapse:collapse;font-size:14px}
th,td{text-align:left;padding:11px 10px;border-bottom:1px solid var(--line)}
th{font-size:11px;letter-spacing:1px;text-transform:uppercase;color:var(--muted)}
td .pill,.pill{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700}
.pill.paid{background:rgba(46,190,130,.16);color:#79e6b4}
.pill.pending{background:rgba(210,160,50,.16);color:#e6be6a}

.stat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:6px}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:16px;backdrop-filter:blur(10px)}
.stat .n{font-size:26px;font-weight:800}
.stat .l{font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:1px}

.site-foot{text-align:center;padding:40px 20px 48px;border-top:1px solid var(--line);margin-top:36px}
.site-foot img{margin:0 auto 12px;border-radius:8px;opacity:.9}
.foot-links{display:flex;gap:18px;justify-content:center;flex-wrap:wrap;margin-bottom:10px;font-size:14px}
.foot-links a{color:var(--ink)}
.tabler{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px}
h1.page-title{font-size:26px;margin:6px 0 2px}
.sub{color:var(--muted);margin:0 0 8px}
.back{font-size:14px;color:var(--muted)}

/* ---------- Responsive switch ---------- */
.desktop-site{display:none}
.mobile-bio{display:block}
@media(min-width:769px){.mobile-bio{display:none}.desktop-site{display:block}}

.topnav{position:sticky;top:0;z-index:20;background:rgba(4,5,10,.78);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.topnav .inner{max-width:1120px;margin:0 auto;padding:14px 32px;display:flex;align-items:center;justify-content:space-between}
.topnav .brand{font-size:16px}
.topnav .navlinks{display:flex;align-items:center;gap:28px}
.topnav .navlinks a{color:#b7bcc8;font-weight:600;font-size:15px}
.topnav .navlinks a:hover{color:var(--gold-bright)}
.topnav .navlinks a.btn-gold{color:#171208}

.d-wrap{max-width:1120px;margin:0 auto;padding:0 32px}
.d-hero{display:grid;grid-template-columns:1.1fr .9fr;gap:48px;align-items:center;padding:96px 0 80px}
.d-hero .eyebrow{letter-spacing:5px;text-transform:uppercase;color:var(--gold-bright);font-weight:700;font-size:13px;margin:0 0 16px;text-shadow:0 0 16px rgba(212,175,87,.5)}
.d-hero h1{font-size:66px;line-height:1.02;margin:0 0 20px;font-weight:800;letter-spacing:-1.5px;filter:drop-shadow(0 6px 30px rgba(212,175,87,.22))}
.d-hero p.lede{font-size:20px;color:#c3c7d2;max-width:46ch;margin:0 0 30px}
.d-hero .cta-row{display:flex;gap:14px;flex-wrap:wrap}
.d-hero .art{display:flex;justify-content:center}
.d-hero .art img{width:100%;max-width:420px;border-radius:28px;
  box-shadow:0 0 0 1px rgba(160,170,190,.2),0 30px 90px rgba(0,0,0,.6),0 0 66px rgba(212,175,87,.22)}

.d-section{padding:74px 0;border-top:1px solid var(--line)}
.d-section h2{font-size:40px;font-weight:800;letter-spacing:-.5px;margin:0 0 10px;text-align:center}
.d-section .sect-sub{text-align:center;color:var(--muted);max-width:54ch;margin:0 auto 42px;font-size:17px}
.cards-4{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}

.about{display:grid;grid-template-columns:1fr 1fr;gap:52px;align-items:center}
.about h2{text-align:left;margin-bottom:16px}
.about p{color:#c3c7d2;font-size:17px}
.stats-row{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:8px}
.stat-big{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:24px;text-align:center;backdrop-filter:blur(10px)}
.stat-big .n{font-size:34px;font-weight:800}
.stat-big .l{color:var(--muted);font-size:12px;text-transform:uppercase;letter-spacing:1px;margin-top:4px}

.quotes{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.quote{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:26px;backdrop-filter:blur(10px)}
.quote p{font-size:16px;color:#d7dae4;margin:0 0 16px;line-height:1.6}
.quote .who{color:var(--gold-bright);font-weight:700;font-size:14px}

.cta-band{background:linear-gradient(135deg,rgba(100,74,28,.55),rgba(10,11,16,.6));border:1px solid var(--line-strong);border-radius:24px;padding:56px 40px;text-align:center;margin:24px 0;backdrop-filter:blur(12px);
  box-shadow:0 0 60px rgba(184,145,64,.28)}
.cta-band h2{font-size:42px;margin:0 0 12px;font-weight:800;letter-spacing:-.5px}
.cta-band p{color:#c3c7d2;font-size:18px;margin:0 0 26px}

.d-foot{border-top:1px solid var(--line);margin-top:8px;background:rgba(4,5,10,.6);backdrop-filter:blur(10px)}
.d-foot .inner{max-width:1120px;margin:0 auto;padding:44px 32px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:22px}
.d-foot .foot-links{display:flex;gap:24px}
.d-foot .foot-links a{color:#b7bcc8;font-size:15px;font-weight:600}
.d-foot .foot-links a:hover{color:var(--gold-bright)}

@media(min-width:769px) and (max-width:980px){
  .d-hero{grid-template-columns:1fr;text-align:center;padding-top:72px}
  .d-hero .cta-row{justify-content:center}
  .d-hero p.lede{margin-left:auto;margin-right:auto}
  .d-hero h1{font-size:50px}
  .d-hero .art{order:-1}
  .d-hero .art img{max-width:300px}
  .cards-4{grid-template-columns:1fr 1fr}
  .about{grid-template-columns:1fr}
  .about h2{text-align:center}
  .quotes{grid-template-columns:1fr}
}
/* Editorial event site */
body{background:#11110f;color:#f4f0e7}
.desktop-site{display:block}
.topnav{background:#11110ff5;border-color:#38332a}
.topnav .inner,.d-wrap,.d-foot .inner{max-width:1180px}
.d-hero{grid-template-columns:1.15fr 1fr;gap:64px;padding-top:78px;padding-bottom:78px;text-align:left}
.d-hero h1,.d-section h2,.cta-band h2{font-family:Georgia,'Times New Roman',serif;font-weight:400;letter-spacing:-.035em}
.d-hero h1{font-size:clamp(48px,6vw,80px);line-height:1.02;filter:none}
.d-hero .eyebrow{font-size:11px;letter-spacing:.21em;text-shadow:none;color:#e0c28a}
.d-hero p.lede,.about p,.cta-band p{color:#c7c1b6;font-size:17px}
.d-hero .cta-row{justify-content:flex-start}
.btn,.btn-gold{border-radius:6px;box-shadow:none}
.btn-gold,.topnav .navlinks a.btn-gold{background:#dec28b;color:#19150f}
.btn:hover{box-shadow:none}
.gold-text{background:none;color:#e0c28a}
.hero-gallery{position:relative;width:100%;min-width:0;overflow:hidden;border-radius:12px;border:1px solid #3d3426;background:#050505}
.hero-slide{aspect-ratio:1}
.hero-slide[hidden],.gallery-controls[hidden]{display:none}
.hero-slide img{width:100%;height:100%;object-fit:contain}
.gallery-controls{display:flex;align-items:center;justify-content:center;gap:16px;padding:10px;color:#f4f0e7}
.gallery-controls button{background:#241f17;border:1px solid #8a724a;color:#f4f0e7;border-radius:4px;min-width:44px;min-height:44px;cursor:pointer}
.d-section{border-color:#38332a}
.d-section .sect-sub{color:#c7c1b6}
.cards-4{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:1fr}
.cards-4 .card{display:flex;flex-direction:column;min-width:0;background:#1b1915;border:1px solid #42392c;border-radius:10px;padding:20px;backdrop-filter:none}
.cards-4 .card h3{min-height:3em;font-size:19px;line-height:1.35}
.cards-4 .card .muted{min-height:3.2em;color:#c7c1b6}
.cards-4 .card .dep{color:#c7c1b6}
.cards-4 .card .btn{margin-top:auto;text-align:center;min-height:46px}
.stat-big{background:#1b1915;border:1px solid #42392c}
.stat-big .l{color:#c7c1b6}
.cta-band{background:#1b1915;border:1px solid #42392c;box-shadow:none}
.d-foot{background:#11110f}
@media(max-width:980px){
 .d-hero{gap:32px;padding-top:55px;padding-bottom:55px}
 .d-hero p.lede{margin-left:0}
 .cards-4{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:700px){
 .topnav .inner,.d-wrap,.d-foot .inner{padding-left:20px;padding-right:20px}
 .topnav .navlinks a:not(.btn){display:none}
 .d-hero{grid-template-columns:1fr;gap:28px;padding-top:38px;padding-bottom:42px}
 .d-hero h1{font-size:clamp(42px,10vw,60px)}
 .hero-gallery{max-width:480px;margin-inline:auto}
 .d-section{padding:50px 0}
 .about{grid-template-columns:1fr;gap:20px}
 .stat-big{padding:12px 5px}
 .stat-big .n{font-size:24px}
 .cta-band{padding:34px 20px}
}
@media(max-width:480px){.cards-4{grid-template-columns:minmax(0,1fr)}.cards-4 .card h3,.cards-4 .card .muted{min-height:0}}

/* Nighttime NYC, with warm metallic accents */
body{background:#090a10}
.city-bg{background:linear-gradient(160deg,#080911 20%,#13131f 68%,#221a12)}
.city-bg .bg-dim{opacity:.28}
.topnav,.d-foot{background:rgba(9,10,16,.88);backdrop-filter:blur(16px)}
.d-hero{position:relative}
.d-hero .eyebrow{display:inline-block;padding-bottom:12px;border-bottom:1px solid #a98349}
.d-hero h1 .gold-text,.cards-4 .price .gold-text,.stat-big .gold-text{background:var(--gold-gradient);background-clip:text;color:transparent}
.hero-gallery{border-color:#9c7844;box-shadow:0 22px 64px #0009,0 0 38px #d4af5724}
.btn-gold,.topnav .navlinks a.btn-gold{background:var(--gold-gradient);box-shadow:0 6px 20px #0005}
.cards-4 .card,.stat-big{background:linear-gradient(155deg,#29251fe8,#15151bec);border-color:#6c5639;box-shadow:0 10px 28px #0004}
.cards-4 .card:hover{border-color:#d4af57}
.d-section{border-color:#b58d4b47}
.cta-band{background:radial-gradient(ellipse at 50% 0%,#4b3824,#181720 72%);border-color:#896a40;box-shadow:0 16px 48px #0006}

/* Keep the skyline with the hero, and close the page on a solid footer. */
html,body{background:#0c0d13;overscroll-behavior-y:none}
.desktop-site{min-height:100vh;display:flex;flex-direction:column}
.desktop-site main{flex:1;background:radial-gradient(ellipse at 90% 36%,#272018 0%,transparent 46%),linear-gradient(#10111a,#13131b 72%,#0c0d13)}
.hero-scene{position:relative;isolation:isolate;overflow:hidden}
.hero-scene .city-bg{position:absolute;z-index:-1;background:radial-gradient(ellipse at 78% 45%,#382918 0%,transparent 53%),linear-gradient(160deg,#0b0d17,#161929 72%,#14131b)}
.hero-scene .city-bg .skyline{opacity:.62}
.hero-scene .city-bg .ground-glow{display:none}
.hero-scene .city-bg .bg-dim{opacity:1;background:linear-gradient(transparent 65%,#10111a)}
.hero-scene .city-bg .fog{opacity:.35}
.d-foot,.site-foot{background:#0c0d13;backdrop-filter:none;border-top:1px solid #6b573a}
.d-foot{margin:0}
.desktop-site main>.d-wrap:last-child{padding-bottom:32px}
.cards-4{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}
.cards-4 .card{padding:clamp(22px,4vw,44px);border-radius:16px;background:linear-gradient(145deg,#29241e,#191923 82%);position:relative}
.cards-4 .card h3{min-height:0;font:400 clamp(29px,3vw,42px)/1.08 Georgia,serif;margin:0 0 14px}
.package-occasion,.package-includes{font-size:11px;font-weight:750;letter-spacing:.16em;text-transform:uppercase;color:#e0c28a;margin:0 0 12px}
.package-promise{font-size:17px;font-weight:650;color:#f4f0e7;margin:0 0 6px}
.package-experience{font-size:16px;color:#d0c8bb;margin:0 0 24px;max-width:49ch}
.cards-4 .card ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:12px;margin-bottom:24px}
.cards-4 .card .price{margin-top:auto;padding-top:15px;border-top:1px solid #766044}
.cards-4 .card .btn{margin-top:12px}
@media(max-width:700px){.cards-4{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto}.hero-scene .city-bg .skyline{max-height:36%}}
@media(max-width:380px){.cards-4 .card ul{grid-template-columns:1fr}}

.hero-scene .skyline{left:-11%;right:auto;width:122%}
.hero-scene .skyline.back{opacity:.44;animation:city-pan 70s ease-in-out infinite alternate}
.hero-scene .skyline.mid{opacity:.59;animation:city-pan 53s ease-in-out infinite alternate}
.hero-scene .skyline.front{opacity:.77;animation:city-pan 41s ease-in-out infinite alternate}
@keyframes city-pan{from{transform:translateX(-6%)}to{transform:translateX(6%)}}
.hero-scene .starfield{inset:0 0 45%;opacity:.48;background-size:340px 210px}
.hero-scene .starfield::before,.hero-scene .starfield::after{content:"";position:absolute;inset:0;pointer-events:none}
.hero-scene .starfield::before{background:radial-gradient(2px 2px at 17% 15%,#fff6da,transparent),radial-gradient(2px 2px at 57% 9%,#fff,transparent),radial-gradient(2px 2px at 84% 27%,#fff6da,transparent);animation:star-glint 6s ease-in-out infinite alternate}
.hero-scene .starfield::after{background:radial-gradient(2px 2px at 35% 30%,#fff,transparent),radial-gradient(2px 2px at 69% 18%,#fff6da,transparent),radial-gradient(2px 2px at 93% 11%,#fff,transparent);animation:star-glint 8s ease-in-out -3s infinite alternate}
@keyframes star-glint{0%,20%{opacity:.22}55%{opacity:1}100%{opacity:.45}}
@media(prefers-reduced-motion:reduce){.hero-scene .skyline,.hero-scene .starfield::before,.hero-scene .starfield::after{animation:none}}

.footer-credit,.d-foot .foot-links a.footer-credit{display:inline-flex;align-items:center;justify-content:center;padding:9px 13px;border:1px solid #896a40;border-radius:6px;color:#f4dda0;font-size:12px;line-height:1.4;min-height:40px}.footer-credit:hover{background:#d4af5715}.foot-links{align-items:center}
.about-gallery{overflow:hidden;min-width:0;border:1px solid #896a40;border-radius:16px;background:#17171e;box-shadow:0 18px 45px #0005}
.about-track{display:flex;transition:transform .65s ease;will-change:transform}
.about-track img{flex:0 0 100%;width:100%;min-width:0;aspect-ratio: .71;object-fit:contain;background:#d8d6d3}
.about-gallery .gallery-controls{flex-wrap:wrap;gap:10px;padding:12px}
.about-gallery .portrait-pause{font-size:12px;padding:8px 12px}
.about-stats{grid-column:1 / -1;max-width:750px;width:100%;margin:18px auto 0}
@media(prefers-reduced-motion:reduce){.about-track{transition:none}}

.about{grid-template-columns:minmax(0,280px) minmax(0,1fr)}
.about-gallery{width:100%;max-width:280px;justify-self:center}
.about-track{display:grid;transform:none;transition:none;will-change:auto}
.about-track img{grid-area:1/1;opacity:0;transition:opacity 1.2s ease;width:100%;height:auto}
.about-track img[aria-hidden="false"]{opacity:1}
@media(max-width:700px){.about{grid-template-columns:1fr}.about-gallery{max-width:220px}}
@media(prefers-reduced-motion:reduce){.about-track img{transition:none}}

@media(min-width:701px){
 .about{grid-template-columns:minmax(0,1fr) minmax(0,280px)}
 .about>.about-gallery{grid-column:2;grid-row:1}
 .about>div:not(.about-stats){grid-column:1;grid-row:1}
}

.about-stats{max-width:none;margin:24px 0 0;gap:12px}.about-stats .stat-big{padding:18px 10px}/* Studio administration */
.admin-shell{min-height:100vh;display:grid;grid-template-columns:230px minmax(0,1fr);background:#111218;color:#ece9e2}
.admin-sidebar{border-right:1px solid #3a3429;background:#17171c;padding:28px 16px;display:flex;flex-direction:column;gap:28px}
.admin-brand{display:flex;align-items:center;gap:12px;color:#f1dfb6;font-weight:800;letter-spacing:2px}
.admin-brand small{display:block;font-size:9px;letter-spacing:3px;margin-top:5px}
.admin-sidebar nav{display:grid;gap:5px}.admin-sidebar nav a,.sidebar-bottom>a{padding:10px 12px;border-radius:7px;color:#c1bfba;font-size:14px}
.admin-sidebar nav a.active{background:#d4af5722;color:#f1dfb6;border-left:2px solid #d4af57}
.sidebar-bottom{display:grid;gap:18px;margin-top:auto}.sidebar-bottom form{margin:0}
.admin-main{min-width:0;padding:38px clamp(18px,4vw,54px);max-width:1500px;width:100%}
.admin-kicker{letter-spacing:3px;font-size:10px;color:#d4af57}.admin-heading h1{font:400 38px/1.1 Georgia,serif;margin:10px 0}
.admin-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:24px 0}
.admin-tile,.admin-panel,.metric{border:1px solid #454035;border-radius:14px;background:linear-gradient(140deg,#25242a,#1a1b22);padding:22px;color:#ece9e2;min-width:0}
.admin-tile:hover{border-color:#d4af57}.admin-tile p{font-size:13px;color:#aaa9a5;margin:10px 0 0}.tile-arrow{float:right;color:#d4af57}
.admin-panel{margin:22px 0}.admin-panel h2{font-size:21px;margin-top:0}.admin-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.metric strong{display:block;font-size:28px;color:#f1dfb6}.metric span{font-size:12px;color:#bbb}
.editor-form{max-width:100%;margin:20px 0}.editor-form>.btn{align-self:flex-start}.edit-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.edit-field{min-width:0;color:#c9c6bf;font-size:13px}.edit-field input,.edit-field textarea{margin-top:6px;font-size:15px;background:#101117;color:#f4f0e7}.edit-field textarea{resize:vertical}
.admin-panel legend{font-size:21px;color:#f1dfb6;padding:0 10px}.media-row{border-bottom:1px solid #3a3429;padding-bottom:12px;margin-bottom:12px}.table-scroll{overflow:auto}.text-link{color:#f1dfb6}
.legacy-admin>.wrap{max-width:none!important;padding:0}.legacy-admin>.wrap>.tabler,.legacy-admin>.wrap>.stat-grid{display:none}.legacy-view.bookings .admin-events,.legacy-view.events .admin-bookings{display:none}.legacy-admin .panel{background:#1b1c23}
.invoice-page{max-width:1000px;margin:auto;padding:25px 20px 60px}.invoice-paper{margin-top:20px;background:#fff;color:#242424;padding:38px;border-radius:12px}.invoice-paper h1{letter-spacing:3px}.invoice-paper a{color:#655020}.invoice-paper td,.invoice-paper th{border-color:#ddd}.invoice-paper th{color:#666}.invoice-totals{text-align:right}.invoice-item{display:grid;grid-template-columns:minmax(0,1fr) 80px 130px;gap:14px}.invoice-items{display:grid;gap:12px}
@media(max-width:1050px){.admin-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}.admin-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:750px){.admin-shell{grid-template-columns:1fr}.admin-sidebar{padding:16px;border-right:none;border-bottom:1px solid #3a3429}.admin-sidebar nav{display:flex;overflow-x:auto}.admin-sidebar nav a{white-space:nowrap}.sidebar-bottom{display:flex;align-items:center;gap:15px}.admin-main{padding:24px 16px}.edit-grid{grid-template-columns:1fr}.admin-tiles{grid-template-columns:1fr}.invoice-paper{padding:20px}.invoice-item{grid-template-columns:1fr 65px 90px;gap:8px}}
@media print{body{background:white;color:black}.invoice-page{max-width:none;padding:0}.invoice-page>.btn,.invoice-admin,.invoice-paper form{display:none!important}.invoice-paper{margin:0;padding:0;border-radius:0}a{color:black!important}}
.upload-panel{margin:16px 0}.upload-zone{display:grid;gap:10px;padding:30px;border:2px dashed #8b7047;background:#d4af570a;border-radius:12px;text-align:center;cursor:pointer}.upload-zone.dragover{background:#d4af5730;border-color:#f4dda0}.upload-zone input{max-width:420px;margin:auto;font-size:14px}.upload-results>div{display:flex;align-items:center;gap:12px;margin:10px 0}.upload-results img,.library-thumb{width:100px;height:100px;object-fit:contain;border-radius:8px;background:#0d0e13}.media-library{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:16px}.media-library img{width:100%;height:140px;object-fit:cover;border-radius:10px}.media-library input{font-size:11px}.month-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:1px;background:#474136;border:1px solid #474136;border-radius:8px;overflow:hidden}.weekday{background:#2e2b28;text-align:center;padding:10px;font-size:12px}.calendar-day,.empty-day{background:#171820;min-height:105px;padding:8px}.calendar-day>span{color:#f1dfb6;font-size:12px}.calendar-event{font-size:11px;line-height:1.3;background:#d4af5726;border-left:2px solid #d4af57;padding:5px;margin-top:5px;overflow-wrap:anywhere}.calendar-nav{display:flex;gap:8px}.gallery-grid{columns:3 240px;column-gap:22px}.gallery-grid figure{margin:0 0 22px;break-inside:avoid;border:1px solid #665136;border-radius:12px;overflow:hidden;background:#191923}.gallery-grid img{width:100%;height:auto}.gallery-grid figcaption{padding:16px}.gallery-grid small,.quote small{display:block;color:#bdb7a9;margin:6px 0}.public-gallery,.package-detail{padding-top:40px;padding-bottom:60px}.review-stars{color:#e0c28a}.quote{margin:0}.quote blockquote{margin:15px 0;font-size:16px}.quote a{display:block;font-size:12px;margin-top:8px}.cards-4 .card[data-package-link]{cursor:pointer}.cards-4 .card[data-package-link]:focus-visible{outline:2px solid #f4dda0;outline-offset:4px}.package-detail{max-width:850px}.package-detail h1{font:400 48px Georgia,serif}.social-export{margin-top:25px}.invoice-paper,.invoice-paper :is(p,span,strong,h1,h2,h3,label,td,th,small,div){color:#242424!important}.invoice-paper .btn-gold{color:#15120d!important}.invoice-paper a{color:#655020!important}.invoice-logo{width:125px;height:125px;object-fit:contain;background:#08090e;border-radius:8px}.invoice-paper .muted{color:#555!important}
@media(max-width:600px){.calendar-day,.empty-day{min-height:78px;padding:3px}.calendar-event{font-size:9px;padding:3px}.weekday{font-size:10px;padding:7px 2px}.month-calendar{padding:12px}.calendar-nav .btn{font-size:10px;padding:7px}.admin-metrics{grid-template-columns:1fr 1fr}}
.social-link{display:inline-flex;align-items:center;justify-content:center;min-width:36px;min-height:36px;border:1px solid #8b7047;border-radius:50%;font-size:12px!important;letter-spacing:1px;color:#f1dfb6!important}
.header-actions{display:flex;align-items:center;gap:10px}.topnav .navlinks{gap:18px}.topnav .navlinks .social-link{padding:0}
.payment-summary{max-width:680px;padding-top:30px;padding-bottom:60px}.payment-summary>.invoice-logo{display:block;margin:25px 0}.payment-apps{padding:24px 0}.payment-app-links{display:flex;flex-wrap:wrap;gap:10px}.zelle-card{padding:18px;border:1px solid #766044;border-radius:10px;margin:12px 0 18px}.summary-line{display:flex;justify-content:space-between;gap:18px;padding:10px 0}.summary-line.total{font-size:21px;border-top:1px solid #766044;margin-top:8px}.card-summary form{margin-top:20px}.danger{border-color:#a85d5d;color:#ffb1b1}.trash-row{display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:space-between;margin:15px 0}.admin-panel summary{cursor:pointer;font-weight:700;padding:5px 0}.payment-apps .muted{font-size:13px}
@media(max-width:700px){.topnav .navlinks a.social-link{display:inline-flex}.topnav .navlinks{gap:8px}.topnav .brand{font-size:12px;letter-spacing:1px}.topnav .brand img{width:32px;height:32px}.social-link{min-width:32px;min-height:32px}}

`;
CSS += "\n.nav-socials{display:inline-flex;align-items:center;gap:8px;border-left:1px solid rgba(212,175,87,.3);padding-left:16px;margin-left:4px}.social-link svg{display:block}.nav-socials .social-link{border:0;border-radius:0;letter-spacing:0}.package-details-copy{font-size:14px;line-height:1.75;color:#bfb8aa}.booking-shell{display:grid;grid-template-columns:minmax(260px,.8fr) minmax(0,1.6fr);gap:50px;padding-top:40px;padding-bottom:60px;max-width:1160px}.booking-contact{align-self:start;padding:28px;border:1px solid var(--line-strong);background:rgba(16,18,24,.8);border-radius:16px}.booking-contact h2{font-size:28px;line-height:1.2}.booking-contact p{line-height:1.7;color:#b8bac3}.contact-email{display:block;color:var(--gold-bright);margin:24px 0;overflow-wrap:anywhere}.booking-contact .nav-socials{border:0;padding:0;margin:0}.booking-contact h3{margin-top:32px}.booking-contact details{border-top:1px solid var(--line-strong);padding:16px 0}.booking-contact summary{cursor:pointer;line-height:1.5}.booking-form-column{min-width:0}.photo-preview{max-width:180px;height:150px;object-fit:cover;border-radius:8px;display:block;margin:12px 0}.photo-preview[hidden]{display:none}.photo-slot{border-top:1px solid var(--line);padding:18px 0}\n@media(min-width:701px){.cards-4>.card:last-child:nth-child(odd){grid-column:1 / -1;width:calc((100% - 24px)/2);justify-self:center;box-sizing:border-box}}\n@media(max-width:700px){.booking-shell{grid-template-columns:1fr;gap:24px;padding-top:24px}.booking-contact{order:2}.booking-form-column{order:1}.nav-socials{padding-left:8px;margin-left:0;gap:2px}}\n";
CSS += ".nav-socials{border-right:1px solid rgba(212,175,87,.3);padding-right:16px}.booking-contact .nav-socials{border:0;padding:0}.package-ad-preview{display:block;width:min(100%,350px);height:auto;border-radius:10px;border:1px solid #715938;margin:0 auto 24px}.package-share-actions{display:flex;justify-content:center;gap:12px;flex-wrap:wrap}.social-export{text-align:center}.package-share-link{display:inline-block;margin-top:16px;color:var(--gold-bright);font-size:14px}.social-export [role=status]:empty{display:none}.package-detail .admin-kicker{text-transform:uppercase}@media(max-width:700px){.nav-socials{padding-right:8px}}";
var GALLERY_JS = "document.querySelectorAll('.hero-gallery').forEach(function (gallery) {\n  var slides = gallery.querySelectorAll('.hero-slide');\n  var controls = gallery.querySelector('.gallery-controls');\n  if (!controls || slides.length < 2) return;\n  var index = 0;\n  controls.hidden = false;\n  controls.querySelectorAll('button').forEach(function (button) {\n    button.addEventListener('click', function () {\n      slides[index].hidden = true;\n      index = (index + Number(button.dataset.step) + slides.length) % slides.length;\n      slides[index].hidden = false;\n      controls.querySelector('[aria-live]').textContent = (index + 1) + ' / ' + slides.length;\n    });\n  });\n});\ndocument.querySelectorAll('.about-gallery').forEach(function(gallery){\n var images=gallery.querySelectorAll('.about-track img'),index=0;\n var motion=window.matchMedia('(prefers-reduced-motion: reduce)');\n setInterval(function(){\n  if(motion.matches||document.hidden||gallery.matches(':hover'))return;\n  index=(index+1)%images.length;\n  images.forEach(function(img,i){img.setAttribute('aria-hidden',String(i!==index));img.inert=i!==index;});\n },5500);\n});\ndocument.querySelectorAll('[data-upload-panel]').forEach(panel=>{\n const input=panel.querySelector('input[type=file]'),zone=panel.querySelector('.upload-zone'),status=panel.querySelector('[data-upload-status]'),results=panel.querySelector('[data-upload-results]');\n async function upload(files){for(const file of files){try{if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('Choose JPG, PNG, or WebP.');if(file.size>20000000)throw Error('Use an image smaller than 20 MB.');status.textContent='Preparing '+file.name+'\u2026';const bitmap=await createImageBitmap(file),scale=Math.min(1,1600/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();let blob=await new Promise(resolve=>canvas.toBlob(resolve,file.type==='image/png'?'image/png':'image/jpeg',.84));if(!blob||blob.size>950000)blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/webp',.8));if(!blob)throw Error('Could not prepare this image.');const target=panel.querySelector('[data-upload-target]')?.value||panel.dataset.target;status.textContent='Uploading '+file.name+'\u2026';const response=await fetch('/admin/upload?target='+encodeURIComponent(target),{method:'POST',headers:{'Content-Type':blob.type,'X-File-Name':file.name.replace(/[^a-zA-Z0-9 ._-]/g,'').slice(0,180)||'Photo'},body:blob});const data=await response.json();if(!response.ok)throw Error(data.error||'Upload failed.');if(panel.dataset.bind){const field=panel.closest('form').querySelector('[name=\"'+panel.dataset.bind+'\"]');field.value=data.src;const preview=document.querySelector('[data-photo-preview=\"'+panel.dataset.bind+'\"]');if(preview){preview.src=data.src;preview.hidden=false;}}if(target==='heroSlides'||target==='aboutSlides'){for(let i=0;i<6;i++){const src=document.querySelector('[name=\"'+target+'_'+i+'_src\"]'),alt=document.querySelector('[name=\"'+target+'_'+i+'_alt\"]');if(src&&!src.value){src.value=data.src;const preview=document.querySelector('[data-photo-preview=\"'+target+'_'+i+'_src\"]');if(preview){preview.src=data.src;preview.hidden=false;}if(alt)alt.value=file.name;break;}}}const row=document.createElement('div'),img=document.createElement('img'),text=document.createElement('span');img.src=data.src;img.alt=file.name;text.textContent=file.name;row.append(img,text);results.append(row);status.textContent='Uploaded '+file.name+(target==='library'?' \u2014 save the form to use this photo.':' \u2014 added to the slideshow.');}catch(e){status.textContent=e.message;}}input.value='';}\n input.addEventListener('change',()=>upload(input.files));zone.addEventListener('dragover',e=>{e.preventDefault();zone.classList.add('dragover');});zone.addEventListener('dragleave',()=>zone.classList.remove('dragover'));zone.addEventListener('drop',e=>{e.preventDefault();zone.classList.remove('dragover');upload(e.dataTransfer.files);});\n});\ndocument.querySelectorAll('[data-package-link]').forEach(card=>{card.addEventListener('click',e=>{if(!e.target.closest('a,button,input,select,textarea'))location.href=card.dataset.packageLink;});card.addEventListener('keydown',e=>{if(e.target===card&&e.key==='Enter')location.href=card.dataset.packageLink;});});\ndocument.querySelectorAll('[data-package-share]').forEach(panel=>{\n const id=panel.dataset.packageShare,share=panel.querySelector('[data-share-package]'),download=panel.querySelector('[data-export-package]'),status=panel.querySelector('[data-export-status]'),preview=panel.querySelector('[data-package-preview]'),link=new URL('/packages/'+encodeURIComponent(id),location.origin).href;\n let prepared=null,preparing=null;\n function save(file){const url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);}\n function prepare(){if(preparing)return preparing;share.disabled=true;prepared=null;preparing=(async()=>{let url;try{const response=await fetch('/packages/'+encodeURIComponent(id)+'/social.svg?v='+Date.now(),{cache:'no-store'});if(!response.ok)throw Error('Package image unavailable. Please reload and try again.');url=URL.createObjectURL(await response.blob());const img=new Image();img.src=url;await img.decode();const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350;canvas.getContext('2d').drawImage(img,0,0);const png=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!png)throw Error('Could not prepare the package image.');prepared=new File([png],'dj-chan-'+id+'-package-details.png',{type:'image/png'});preview.src=canvas.toDataURL('image/png');share.disabled=false;return prepared;}catch(e){status.textContent=e.message;return null;}finally{if(url)URL.revokeObjectURL(url);preparing=null;}})();return preparing;}\n share.addEventListener('click',async()=>{if(!prepared)return;const data={files:[prepared],title:panel.dataset.packageTitle+' | DJ Chan',text:'Explore this DJ Chan package: '+link,url:link};share.disabled=true;try{if(navigator.share&&navigator.canShare?.(data)){await navigator.share(data);status.textContent='';}else{save(prepared);try{await navigator.clipboard.writeText(link);status.textContent='Image downloaded and package link copied.';}catch{status.textContent='Image downloaded. Copy the Package Link below to share it.';}}}catch(e){if(e.name!=='AbortError')status.textContent='Sharing is unavailable. Use Download Package Details and the Package Link below.';}finally{share.disabled=false;}});\n download.addEventListener('click',async()=>{download.disabled=true;status.textContent='';try{const file=await prepare();if(file)save(file);}finally{download.disabled=false;}});\n window.addEventListener('focus',()=>{if(!document.hidden)prepare();});window.addEventListener('pageshow',event=>{if(event.persisted)prepare();});prepare();\n});\n\ndocument.querySelectorAll('[data-confirm]').forEach(form=>form.addEventListener('submit',event=>{if(!confirm(form.dataset.confirm))event.preventDefault();}));\ndocument.querySelectorAll('[data-copy-value]').forEach(button=>button.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(button.dataset.copyValue);button.textContent='Copied';}catch{button.textContent='Copy: '+button.dataset.copyValue;}}));\ndocument.querySelectorAll('[data-clear-photo]').forEach(button=>button.addEventListener('click',()=>{const name=button.dataset.clearPhoto;document.querySelector('[name=\"'+name+'\"]').value='';const img=document.querySelector('[data-photo-preview=\"'+name+'\"]');img.hidden=true;img.removeAttribute('src');}));";

// src/pages/landing.tsx
var STATS = [
  { n: "100+", l: "Events played" },
  { n: "5 yrs", l: "On the decks" },
  { n: "4.9\u2605", l: "Average rating" }
];
// Add future event photos to this list in display order.
var HERO_SLIDES = [{ src: "/media/dj-chan-hero.jpg", alt: "DJ Chan gold and white logo on black" }];
function HeroGallery(p) {
  const slides = p.slides.map((slide, i) => jsxDEV("div", {
    class: "hero-slide", hidden: i > 0, children: jsxDEV("img", {
      src: slide.src, alt: slide.alt, width: 1000, height: 1000,
      loading: i === 0 ? "eager" : "lazy", decoding: "async", fetchpriority: i === 0 ? "high" : "auto"
    })
  }));
  return jsxDEV("section", { class: "hero-gallery", "aria-label": "DJ Chan gallery", children: [
    ...slides,
    slides.length > 1 ? jsxDEV("div", { class: "gallery-controls", hidden: true, children: [
      jsxDEV("button", { type: "button", "data-step": "-1", "aria-label": "Previous image", children: "←" }),
      jsxDEV("span", { "aria-live": "polite", children: "1 / " + slides.length }),
      jsxDEV("button", { type: "button", "data-step": "1", "aria-label": "Next image", children: "→" })
    ] }) : null
  ] });
}
function AboutGallery(p) {
 return jsxDEV("section", {class:"about-gallery", "aria-label":"DJ Chan portraits", children:jsxDEV("div",{class:"about-track",children:p.slides.map((slide,i)=>jsxDEV("img",{src:slide.src,alt:slide.alt,width:783,height:1100,loading:"lazy",decoding:"async","aria-hidden":String(i!==0),inert:i!==0}))})});
}
var Landing = /* @__PURE__ */ __name((p) => {
  const SERVICES = p.config.packages;
  const base = p.siteUrl.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["MusicGroup", "LocalBusiness"],
    name: "DJ Chan",
    description: "New York City DJ and MC for weddings, private celebrations, corporate events and nightlife.",
    url: base,
    logo: `${base}/logo.svg`,
    image: `${base}/media/dj-chan-hero.jpg`,
    email: p.contactEmail,
    priceRange: "$$",
    makesOffer: SERVICES.map((s) => ({
      "@type": "Offer",
      name: s.name,
      description: s.tagline,
      priceCurrency: p.currency.toUpperCase(),
      price: (s.priceCents / 100).toFixed(2),
      url: `${base}/book?service=${s.id}`
    }))
  };
  return /* @__PURE__ */ jsxDEV(
    Layout,
    {
      title: "DJ Chan | NYC Wedding & Event DJ",
      description: "DJ Chan provides professional DJ and MC services for New York City weddings, private celebrations, galas and nightlife.",
      siteUrl: p.siteUrl,
      path: "/",
      jsonLd,
      children: [
        /* @__PURE__ */ jsxDEV("div", { class: "desktop-site", children: [
          /* @__PURE__ */ jsxDEV("header", { class: "topnav", children: /* @__PURE__ */ jsxDEV("div", { class: "inner", children: [
            /* @__PURE__ */ jsxDEV("a", { class: "brand", href: "/", "aria-label": "DJ Chan home", children: [
              /* @__PURE__ */ jsxDEV("img", { src: "/logo.svg", alt: "DJ Chan", width: "44", height: "44" }),
              /* @__PURE__ */ jsxDEV("span", { children: "DJ\xA0CHAN" })
            ] }),
            /* @__PURE__ */ jsxDEV("nav", { class: "navlinks", "aria-label": "Primary", children: [
              /* @__PURE__ */ jsxDEV("a", { href: "#services", children: "Packages" }),
              /* @__PURE__ */ jsxDEV("a", { href: "#about", children: "About" }),
              p.reviews?.length ? jsxDEV("a", { href: "#reviews", children: "Reviews" }) : null,
              jsxDEV("a", { href: "/events", children: "Upcoming Events" }),
              jsxDEV("a", { href: "/gallery", children: "Gallery" }),
              /* @__PURE__ */ jsxDEV("a", { href: "/book", children: "Contact us" }),
              jsxDEV(SocialLinks,{instagram:p.instagram||"https://www.instagram.com/frandypeter64/",tiktok:p.tiktok}),
              /* @__PURE__ */ jsxDEV("a", { class: "btn btn-gold btn-sm", href: "/book", children: "Book now" })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxDEV("main", { children: [
            /* @__PURE__ */ jsxDEV("div", { class: "hero-scene", children: [
            jsxDEV(CityBackground, {}),
            jsxDEV("section", { class: "d-wrap d-hero", children: [
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("p", { class: "eyebrow", children: p.config.content.eyebrow }),
                /* @__PURE__ */ jsxDEV("h1", { children: [
                  p.config.content.headline + " ",
                  /* @__PURE__ */ jsxDEV("span", { class: "gold-text", children: p.config.content.highlight })
                ] }),
                /* @__PURE__ */ jsxDEV("p", { class: "lede", children: p.config.content.intro }),
                /* @__PURE__ */ jsxDEV("div", { class: "cta-row", children: [
                  /* @__PURE__ */ jsxDEV("a", { class: "btn btn-gold", href: "/book", children: "Check Availability" }),
                  /* @__PURE__ */ jsxDEV("a", { class: "btn", href: "#services", children: "View Packages" }),
                  jsxDEV("a", { class: "btn", href: "/events", children: "Upcoming Events" })
                ] })
              ] }),
              jsxDEV(HeroGallery, { slides: p.config.heroSlides })
            ] })
            ] }),
            /* @__PURE__ */ jsxDEV("section", { id: "services", class: "d-section", children: /* @__PURE__ */ jsxDEV("div", { class: "d-wrap", children: [
              /* @__PURE__ */ jsxDEV("h2", { children: "Packages" }),
              /* @__PURE__ */ jsxDEV("p", { class: "sect-sub", children: "Choose the experience that fits your event. A deposit reserves your date; the balance is due before the event." }),
              /* @__PURE__ */ jsxDEV("div", { class: "cards-4", children: SERVICES.map((s) => jsxDEV("article", { class: "card", role: "link", tabindex: 0, "data-package-link": "/packages/"+s.id, "aria-label": "Explore "+s.name, children: [
                jsxDEV("p", { class: "package-occasion", children: s.occasion.toUpperCase() }),
                /* @__PURE__ */ jsxDEV("h3", { children: s.name }),
                /* @__PURE__ */ jsxDEV("p", { class: "package-promise", children: s.experienceTitle }),
                jsxDEV("p", { class: "package-experience", children: s.experience }),jsxDEV("p",{class:"package-details-copy",children:s.details}),
                jsxDEV("p", { class: "package-includes", children: "What’s included" }),
                
                jsxDEV("ul", { children: s.features.map((f) => jsxDEV("li", { children: f })) }),
                /* @__PURE__ */ jsxDEV("div", { class: "price", children: [
                  "From ",
                  /* @__PURE__ */ jsxDEV("span", { class: "gold-text", children: money(s.priceCents, p.currency) })
                ] }),
                /* @__PURE__ */ jsxDEV("p", { class: "dep", children: [
                  money(s.depositCents, p.currency),
                  " deposit to reserve"
                ] }),
                /* @__PURE__ */ jsxDEV("a", { class: "btn btn-gold btn-block", href: `/book?service=${s.id}`, children: [
                  "Check Availability"
                ] })
              ] })) })
            ] }) }),
            /* @__PURE__ */ jsxDEV("section", { id: "about", class: "d-section", children: /* @__PURE__ */ jsxDEV("div", { class: "d-wrap about", children: [
              jsxDEV(AboutGallery, { slides: p.config.aboutSlides }),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("h2", { children: p.config.content.aboutTitle }),
                /* @__PURE__ */ jsxDEV("p", { children: p.config.content.aboutBody }),
                /* @__PURE__ */ jsxDEV("p", { class: "muted", children: p.config.content.aboutDetail }),
              /* @__PURE__ */ jsxDEV("div", { class: "stats-row about-stats", children: p.config.stats.map((s) => /* @__PURE__ */ jsxDEV("div", { class: "stat-big", children: [
                /* @__PURE__ */ jsxDEV("div", { class: "n gold-text", children: s.n }),
                /* @__PURE__ */ jsxDEV("div", { class: "l", children: s.l })
              ] })) })
              ] }),

            ] }) }),
            jsxDEV(ReviewsPublic,{reviews:p.reviews,instagram:p.instagram}),
            /* @__PURE__ */ jsxDEV("section", { class: "d-wrap", children: /* @__PURE__ */ jsxDEV("div", { class: "cta-band", children: [
              /* @__PURE__ */ jsxDEV("h2", { children: "Let’s talk about your event." }),
              /* @__PURE__ */ jsxDEV("p", { children: "Tell us your date, venue, and what you have in mind." }),
              /* @__PURE__ */ jsxDEV("a", { class: "btn btn-gold", href: "/book", children: "Book DJ Chan" })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxDEV("footer", { id: "contact", class: "d-foot", children: /* @__PURE__ */ jsxDEV("div", { class: "inner", children: [
            /* @__PURE__ */ jsxDEV("a", { class: "brand", href: "/", "aria-label": "DJ Chan home", children: [
              /* @__PURE__ */ jsxDEV("img", { src: "/logo.svg", alt: "DJ Chan", width: "40", height: "40" }),
              /* @__PURE__ */ jsxDEV("span", { children: "DJ\xA0CHAN" })
            ] }),
            /* @__PURE__ */ jsxDEV("nav", { class: "foot-links", "aria-label": "Social and contact", children: [
              /* @__PURE__ */ jsxDEV("a", { href: p.instagram, children: "Instagram" }),
              /* @__PURE__ */ jsxDEV("a", { href: p.tiktok, children: "TikTok" }),
              /* @__PURE__ */ jsxDEV("a", { href: `mailto:${p.contactEmail}`, children: p.contactEmail }),
    jsxDEV("a", { href: "/admin", children: "Admin" }),
    jsxDEV("a", { class: "footer-credit", href: "https://christianbjeudy.com", target: "_blank", rel: "noopener noreferrer", children: "Made by christianbjeudy.com" })
            ] }),
            /* @__PURE__ */ jsxDEV("p", { class: "muted", style: "margin:0;font-size:14px", children: [
              "\xA9 ",
              (/* @__PURE__ */ new Date()).getFullYear(),
              " DJ Chan"
            ] })
          ] }) })
        ] })
      ]
    }
  );
}, "Landing");

// src/pages/booking.tsx
var BookingPage = /* @__PURE__ */ __name((p) => {
  const SERVICES = p.config.packages;
  const selected = getService(p.selectedServiceId ?? "", SERVICES) ?? SERVICES[0];
  return /* @__PURE__ */ jsxDEV(
    Layout,
    {
      title: "Book DJ Chan | Check Availability and reserve your date",
      description: "Tell DJ Chan about your event and secure your date online. Pay a deposit to reserve, or pay in full.",
      siteUrl: p.siteUrl,
      path: "/book",
      children: [
        /* @__PURE__ */ jsxDEV(Header, {instagram:p.instagram,tiktok:p.tiktok}),
        /* @__PURE__ */ jsxDEV("main", { class: "wrap booking-shell", children: [jsxDEV(BookingContact,p),jsxDEV("section",{class:"booking-form-column",children:[
          /* @__PURE__ */ jsxDEV("a", { class: "back", href: "/", children: "\u2190 Back" }),
          /* @__PURE__ */ jsxDEV("h1", { class: "page-title", children: "Book your date" }),
          /* @__PURE__ */ jsxDEV("p", { class: "sub", children: "Tell us about your event. Choose a payment option on the next page, where you can review the final total before paying." }),
          p.error ? /* @__PURE__ */ jsxDEV("div", { class: "notice err", children: p.error }) : null,
          /* @__PURE__ */ jsxDEV("div", { class: "panel", children: /* @__PURE__ */ jsxDEV("form", { method: "post", action: "/book", children: [
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("label", { for: "service_id", children: "Package" }),
              /* @__PURE__ */ jsxDEV("select", { id: "service_id", name: "service_id", required: true, children: SERVICES.map((s) => /* @__PURE__ */ jsxDEV("option", { value: s.id, selected: s.id === selected.id, children: [
                s.name,
                " \u2014 from ",
                money(s.priceCents, p.currency),
                " (",
                money(s.depositCents, p.currency),
                " deposit)"
              ] })) })
            ] }),
            /* @__PURE__ */ jsxDEV("div", { class: "row two", children: [
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("label", { for: "customer_name", children: "Your name" }),
                /* @__PURE__ */ jsxDEV("input", { id: "customer_name", name: "customer_name", required: true, autocomplete: "name" })
              ] }),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("label", { for: "phone", children: "Phone" }),
                /* @__PURE__ */ jsxDEV("input", { id: "phone", name: "phone", type: "tel", autocomplete: "tel" })
              ] })
            ] }),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("label", { for: "email", children: "Email" }),
              /* @__PURE__ */ jsxDEV("input", { id: "email", name: "email", type: "email", required: true, autocomplete: "email" })
            ] }),
            /* @__PURE__ */ jsxDEV("div", { class: "row two", children: [
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("label", { for: "event_date", children: "Event date" }),
                /* @__PURE__ */ jsxDEV("input", { id: "event_date", name: "event_date", type: "text", placeholder: "MM/DD/YYYY", pattern: "[0-9]{2}/[0-9]{2}/[0-9]{4}", inputmode: "numeric", required: true })
              ] }),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("label", { for: "venue", children: "Venue / location" }),
                /* @__PURE__ */ jsxDEV("input", { id: "venue", name: "venue", placeholder: "City or venue name" })
              ] })
            ] }),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("label", { for: "message", children: "Anything else?" }),
              /* @__PURE__ */ jsxDEV("textarea", { id: "message", name: "message", rows: 3, placeholder: "Guest count, vibe, must-play songs..." })
            ] }),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("label", { children: "Payment" }),
              /* @__PURE__ */ jsxDEV("div", { class: "pay-opts", id: "pay-opts", children: [
                /* @__PURE__ */ jsxDEV("label", { class: "pay-opt sel", children: [
                  /* @__PURE__ */ jsxDEV("input", { type: "radio", name: "payment_type", value: "deposit", checked: true }),
                  /* @__PURE__ */ jsxDEV("span", { children: [
                    /* @__PURE__ */ jsxDEV("b", { children: "Pay deposit to reserve" }),
                    /* @__PURE__ */ jsxDEV("span", { class: "muted", "data-dep": true, children: [
                      money(selected.depositCents, p.currency),
                      " now, balance due before the event"
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxDEV("label", { class: "pay-opt", children: [
                  /* @__PURE__ */ jsxDEV("input", { type: "radio", name: "payment_type", value: "full" }),
                  /* @__PURE__ */ jsxDEV("span", { children: [
                    /* @__PURE__ */ jsxDEV("b", { children: "Pay in full" }),
                    /* @__PURE__ */ jsxDEV("span", { class: "muted", "data-full": true, children: [
                      money(selected.priceCents, p.currency),
                      " total, all set"
                    ] })
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxDEV("button", { class: "btn btn-gold btn-block", type: "submit", children: "Review payment options \u2192" })
          ] }) })
        ] })] }),
        /* @__PURE__ */ jsxDEV(Footer, { contactEmail: p.contactEmail, instagram: p.instagram, tiktok: p.tiktok }),
        /* @__PURE__ */ jsxDEV(
          "script",
          {
            dangerouslySetInnerHTML: {
              __html: `
        (function(){
          var services = ${JSON.stringify(
                Object.fromEntries(SERVICES.map((s) => [s.id, { p: s.priceCents, d: s.depositCents }]))
              )};
          var cur = ${JSON.stringify(p.currency)};
          var fmt = new Intl.NumberFormat('en-US',{style:'currency',currency:cur.toUpperCase(),maximumFractionDigits:2});
          var sel = document.getElementById('service_id');
          var dep = document.querySelector('[data-dep]');
          var full = document.querySelector('[data-full]');
          function update(){
            var s = services[sel.value]; if(!s) return;
            dep.textContent = fmt.format(s.d/100) + ' now, balance due before the event';
            full.textContent = fmt.format(s.p/100) + ' total';
          }
          sel.addEventListener('change', update); update();
          document.querySelectorAll('.pay-opt input').forEach(function(r){
            r.addEventListener('change', function(){
              document.querySelectorAll('.pay-opt').forEach(function(o){o.classList.remove('sel');});
              r.closest('.pay-opt').classList.add('sel');
            });
          });
        })();
      `
            }
          }
        )
      ]
    }
  );
}, "BookingPage");
var ResultPage = /* @__PURE__ */ __name((p) => /* @__PURE__ */ jsxDEV(Layout, { title: `${p.heading} | DJ Chan`, description: p.body, siteUrl: p.siteUrl, children: [
  /* @__PURE__ */ jsxDEV(Header, {instagram:p.instagram,tiktok:p.tiktok}),
  /* @__PURE__ */ jsxDEV("main", { class: "wrap", style: "padding-top:8px", children: /* @__PURE__ */ jsxDEV("div", { class: "panel", style: "text-align:center", children: [
    /* @__PURE__ */ jsxDEV("img", { src: "/logo.svg", alt: "DJ Chan", width: "90", height: "90", style: "margin:0 auto 14px;border-radius:12px" }),
    /* @__PURE__ */ jsxDEV("div", { class: `notice ${p.ok ? "ok" : "warn"}`, style: "text-align:left", children: p.body }),
    /* @__PURE__ */ jsxDEV("h1", { class: "page-title", children: p.heading }),
    /* @__PURE__ */ jsxDEV("a", { class: "btn btn-gold", href: "/", children: "Back to home" })
  ] }) }),
  /* @__PURE__ */ jsxDEV(Footer, { contactEmail: p.contactEmail, instagram: p.instagram, tiktok: p.tiktok })
] }), "ResultPage");

// src/pages/admin.tsx
var AdminLogin = /* @__PURE__ */ __name((p) => /* @__PURE__ */ jsxDEV(Layout, { title: "Admin | DJ Chan", description: "DJ Chan admin", siteUrl: p.siteUrl, children: /* @__PURE__ */ jsxDEV("main", { class: "wrap", style: "max-width:420px;padding-top:60px", children: [
  /* @__PURE__ */ jsxDEV("div", { style: "text-align:center;margin-bottom:20px", children: [
    /* @__PURE__ */ jsxDEV("img", { src: "/logo.svg", alt: "DJ Chan", width: "80", height: "80", style: "margin:0 auto 10px;border-radius:12px" }),
    /* @__PURE__ */ jsxDEV("h1", { class: "page-title", children: "Admin login" })
  ] }),
  p.error ? /* @__PURE__ */ jsxDEV("div", { class: "notice err", children: p.error }) : null,
  /* @__PURE__ */ jsxDEV("div", { class: "panel", children: /* @__PURE__ */ jsxDEV("form", { method: "post", action: "/admin/login", children: [
    /* @__PURE__ */ jsxDEV("div", { children: [
      /* @__PURE__ */ jsxDEV("label", { for: "password", children: "Password" }),
      /* @__PURE__ */ jsxDEV("input", { id: "password", name: "password", type: "password", required: true, autofocus: true })
    ] }),
    /* @__PURE__ */ jsxDEV("button", { class: "btn btn-gold btn-block", type: "submit", children: "Sign in" })
  ] }) })
] }) }), "AdminLogin");
var LegacyAdmin = /* @__PURE__ */ __name((p) => {
  const paid = p.bookings.filter((b) => b.payment_status === "paid");
  const collected = paid.reduce((sum, b) => sum + b.amount_cents, 0);
  return /* @__PURE__ */ jsxDEV("div", { class: "legacy-admin", children: /* @__PURE__ */ jsxDEV("main", { class: "wrap", style: "max-width:900px", children: [
    /* @__PURE__ */ jsxDEV("div", { class: "tabler", style: "padding:18px 0", children: [
      /* @__PURE__ */ jsxDEV("div", { class: "brand", style: "display:flex;align-items:center;gap:10px", children: [
        /* @__PURE__ */ jsxDEV("img", { src: "/logo.svg", alt: "", width: "42", height: "42", style: "border-radius:9px" }),
        /* @__PURE__ */ jsxDEV("strong", { style: "letter-spacing:1px", children: "Admin dashboard" })
      ] }),
      /* @__PURE__ */ jsxDEV("div", { style: "display:flex;gap:10px", children: [
        /* @__PURE__ */ jsxDEV("a", { class: "btn btn-sm", href: "/", target: "_blank", children: "View site" }),
        /* @__PURE__ */ jsxDEV("form", { method: "post", action: "/admin/logout", style: "margin:0", children: /* @__PURE__ */ jsxDEV("button", { class: "btn btn-sm", type: "submit", children: "Sign out" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxDEV("div", { class: "stat-grid", children: [
      /* @__PURE__ */ jsxDEV("div", { class: "stat", children: [
        /* @__PURE__ */ jsxDEV("div", { class: "n", children: p.bookings.length }),
        /* @__PURE__ */ jsxDEV("div", { class: "l", children: "Bookings" })
      ] }),
      /* @__PURE__ */ jsxDEV("div", { class: "stat", children: [
        /* @__PURE__ */ jsxDEV("div", { class: "n", children: paid.length }),
        /* @__PURE__ */ jsxDEV("div", { class: "l", children: "Paid" })
      ] }),
      /* @__PURE__ */ jsxDEV("div", { class: "stat", children: [
        /* @__PURE__ */ jsxDEV("div", { class: "n gold-text", children: money(collected, p.currency) }),
        /* @__PURE__ */ jsxDEV("div", { class: "l", children: "Collected" })
      ] })
    ] }),
    /* @__PURE__ */ jsxDEV("div", { class: "panel admin-bookings", children: [
      /* @__PURE__ */ jsxDEV("h2", { class: "section-title", style: "text-align:left;margin-bottom:14px", children: "Booking requests" }),
      p.bookings.length === 0 ? /* @__PURE__ */ jsxDEV("p", { class: "muted", children: "No bookings yet." }) : /* @__PURE__ */ jsxDEV("div", { style: "overflow-x:auto", children: /* @__PURE__ */ jsxDEV("table", { children: [
        /* @__PURE__ */ jsxDEV("thead", { children: /* @__PURE__ */ jsxDEV("tr", { children: [
          /* @__PURE__ */ jsxDEV("th", { children: "Date" }),
          /* @__PURE__ */ jsxDEV("th", { children: "Client" }),
          /* @__PURE__ */ jsxDEV("th", { children: "Package" }),
          /* @__PURE__ */ jsxDEV("th", { children: "Event" }),
          /* @__PURE__ */ jsxDEV("th", { children: "Amount" }),
          /* @__PURE__ */ jsxDEV("th", { children: "Status" }),
          /* @__PURE__ */ jsxDEV("th", {})
        ] }) }),
        /* @__PURE__ */ jsxDEV("tbody", { children: p.bookings.map((b) => /* @__PURE__ */ jsxDEV("tr", { children: [
          /* @__PURE__ */ jsxDEV("td", { children: usDate(b.created_at) }),
          /* @__PURE__ */ jsxDEV("td", { children: [
            /* @__PURE__ */ jsxDEV("b", { children: b.customer_name }),
            /* @__PURE__ */ jsxDEV("br", {}),
            /* @__PURE__ */ jsxDEV("span", { class: "muted", style: "font-size:12px", children: [
              b.email,
              b.phone ? ` \xB7 ${b.phone}` : ""
            ] })
          ] }),
          /* @__PURE__ */ jsxDEV("td", { children: b.service_name }),
          /* @__PURE__ */ jsxDEV("td", { children: [
            usDate(b.event_date),
            /* @__PURE__ */ jsxDEV("br", {}),
            /* @__PURE__ */ jsxDEV("span", { class: "muted", style: "font-size:12px", children: [b.venue || "", b.message ? " — " + b.message : ""] })
          ] }),
          /* @__PURE__ */ jsxDEV("td", { children: [
            money(b.amount_cents, p.currency),
            /* @__PURE__ */ jsxDEV("br", {}),
            /* @__PURE__ */ jsxDEV("span", { class: "muted", style: "font-size:12px", children: b.payment_type === "deposit" ? "deposit" : "full" })
          ] }),
          /* @__PURE__ */ jsxDEV("td", { children: /* @__PURE__ */ jsxDEV("span", { class: `pill ${b.payment_status === "paid" ? "paid" : "pending"}`, children: b.payment_status }) }),
          /* @__PURE__ */ jsxDEV("td", { style: "text-align:right;white-space:nowrap", children: /* @__PURE__ */ jsxDEV("div", { style: "display:inline-flex;gap:8px;justify-content:flex-end", children: [
            b.payment_status === "paid" ? jsxDEV("a",{href:"/admin/bookings/"+b.id+"/invoice",class:"btn btn-sm",children:"Invoice"}) : null,
            b.payment_status !== "paid" ? /* @__PURE__ */ jsxDEV("form", { method: "post", action: `/admin/bookings/${b.id}/paid`, style: "margin:0", children: /* @__PURE__ */ jsxDEV("button", { class: "btn btn-sm btn-gold", type: "submit", children: "Mark paid" }) }) : null,
            /* @__PURE__ */ jsxDEV(
              "form",
              {
                method: "post",
                action: `/admin/bookings/${b.id}/delete`,
                style: "margin:0",
                onsubmit: "return confirm('Delete this booking?')",
                children: /* @__PURE__ */ jsxDEV("button", { class: "btn btn-sm", type: "submit", "aria-label": "Delete booking", children: "Delete" })
              }
            )
          ] }) })
        ] })) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxDEV("div", { class: "panel admin-events", children: [
      /* @__PURE__ */ jsxDEV("h2", { class: "section-title", style: "text-align:left;margin-bottom:14px", children: "Events / calendar" }),
      /* @__PURE__ */ jsxDEV("form", { method: "post", action: "/admin/events", style: "margin-bottom:20px", children: [
        /* @__PURE__ */ jsxDEV("div", { class: "row two", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("label", { for: "e_title", children: "Event title" }),
            /* @__PURE__ */ jsxDEV("input", { id: "e_title", name: "title", required: true, placeholder: "e.g. Skyline Rooftop Party" })
          ] }),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("label", { for: "e_date", children: "Date" }),
            /* @__PURE__ */ jsxDEV("input", { id: "e_date", name: "event_date", type: "text", placeholder: "MM/DD/YYYY", pattern: "[0-9]{2}/[0-9]{2}/[0-9]{4}", inputmode: "numeric" })
          ] })
        ] }),
        /* @__PURE__ */ jsxDEV("div", { class: "row two", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("label", { for: "e_venue", children: "Venue" }),
            /* @__PURE__ */ jsxDEV("input", { id: "e_venue", name: "venue", placeholder: "Venue / location" })
          ] }),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("label", { for: "e_status", children: "Status" }),
            /* @__PURE__ */ jsxDEV("select", { id: "e_status", name: "status", children: [
              /* @__PURE__ */ jsxDEV("option", { value: "confirmed", children: "Confirmed" }),
              /* @__PURE__ */ jsxDEV("option", { value: "hold", children: "Hold" }),
              /* @__PURE__ */ jsxDEV("option", { value: "completed", children: "Completed" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("label", { for: "e_notes", children: "Notes" }),
          /* @__PURE__ */ jsxDEV("input", { id: "e_notes", name: "notes", placeholder: "Set length, contact, gear..." })
        ] }),
        /* @__PURE__ */ jsxDEV("button", { class: "btn btn-gold", type: "submit", children: "Add event" })
      ] }),
      p.events.length === 0 ? /* @__PURE__ */ jsxDEV("p", { class: "muted", children: "No events scheduled." }) : /* @__PURE__ */ jsxDEV("div", { style: "overflow-x:auto", children: /* @__PURE__ */ jsxDEV("table", { children: [
        /* @__PURE__ */ jsxDEV("thead", { children: /* @__PURE__ */ jsxDEV("tr", { children: [
          /* @__PURE__ */ jsxDEV("th", { children: "Date" }),
          /* @__PURE__ */ jsxDEV("th", { children: "Title" }),
          /* @__PURE__ */ jsxDEV("th", { children: "Venue" }),
          /* @__PURE__ */ jsxDEV("th", { children: "Status" }),
          /* @__PURE__ */ jsxDEV("th", {})
        ] }) }),
        /* @__PURE__ */ jsxDEV("tbody", { children: p.events.map((e) => /* @__PURE__ */ jsxDEV("tr", { children: [
          /* @__PURE__ */ jsxDEV("td", { children: usDate(e.event_date) }),
          /* @__PURE__ */ jsxDEV("td", { children: [
            /* @__PURE__ */ jsxDEV("b", { children: e.title }),
            e.notes ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
              /* @__PURE__ */ jsxDEV("br", {}),
              /* @__PURE__ */ jsxDEV("span", { class: "muted", style: "font-size:12px", children: e.notes })
            ] }) : null
          ] }),
          /* @__PURE__ */ jsxDEV("td", { children: e.venue || "\u2014" }),
          /* @__PURE__ */ jsxDEV("td", { children: /* @__PURE__ */ jsxDEV("span", { class: "pill pending", children: e.status }) }),
          /* @__PURE__ */ jsxDEV("td", { style: "text-align:right", children: /* @__PURE__ */ jsxDEV("form", { method: "post", action: `/admin/events/${e.id}/delete`, style: "margin:0", children: /* @__PURE__ */ jsxDEV("button", { class: "btn btn-sm", type: "submit", "aria-label": "Delete event", children: "Delete" }) }) })
        ] })) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxDEV("div", { style: "height:40px" })
  ] }) });
}, "AdminDashboard");

const adminEl=(tag,props={},...children)=>jsxDEV(tag,{...props,children:children.flat()});
const adminLink=(label,href,cls='btn btn-sm')=>adminEl('a',{href,class:cls},label);
function adminField(label,name,value='',type='text',extra={}){if(type==='date'){value=value?usDate(value):'';type='text';extra={...extra,placeholder:'MM/DD/YYYY',pattern:'[0-9]{2}/[0-9]{2}/[0-9]{4}',inputmode:'numeric'};}return adminEl('label',{class:'edit-field'},label,type==='textarea'?adminEl('textarea',{name,rows:4,...extra},value):adminEl('input',{name,type,value,...extra}));}
const adminSubmit=(text='Save changes')=>adminEl('button',{class:'btn btn-gold',type:'submit'},text);
function adminForm(section,children){return adminEl('form',{method:'post',action:'/admin/save/'+section,class:'editor-form'},children,adminSubmit());}
function AdminMessage(p){return adminEl(Layout,{title:p.title,siteUrl:p.siteUrl},adminEl('main',{class:'wrap panel'},adminEl('h1',{},p.title),adminEl('p',{},p.message),adminLink('Back',p.href)));}
function UploadPanel(p={}){return adminEl('div',{class:'upload-panel','data-upload-panel':true,'data-target':p.target||'library','data-bind':p.bind||''},adminEl('label',{class:'upload-zone'},adminEl('strong',{},p.label||'Drop photos here or choose files'),adminEl('span',{},'JPG, PNG, WebP · images are resized for the web'),adminEl('input',{type:'file',accept:'image/jpeg,image/png,image/webp',multiple:!p.bind,'data-upload-input':true})),p.chooseTarget?adminEl('label',{},'Add to ',adminEl('select',{'data-upload-target':true},adminEl('option',{value:'library'},'Media library'),adminEl('option',{value:'heroSlides'},'Homepage slideshow'),adminEl('option',{value:'aboutSlides'},'About slideshow'))):null,adminEl('p',{role:'status','data-upload-status':true},''),adminEl('div',{'data-upload-results':true,class:'upload-results'}));}
function reviewForm(r={}){return adminEl('form',{method:'post',action:'/admin/reviews',class:'admin-panel editor-form'},adminEl('input',{type:'hidden',name:'id',value:r.id||''}),adminEl('h2',{},r.id?'Edit review':'Add a review'),adminEl('div',{class:'edit-grid'},adminField('Client name','name',r.name||'','text',{required:true}),adminField('Rating (1–5)','rating',r.rating||5,'number',{min:1,max:5,required:true}),adminField('Event type','event_type',r.event_type||''),adminField('Review date','review_date',r.review_date||'','date')),adminField('Client review','quote',r.quote||'','textarea',{required:true}),adminField('Original review URL (optional)','source_url',r.source_url||''),adminEl('label',{},adminEl('input',{type:'checkbox',name:'published',value:'1',checked:r.id?!!r.published:true,style:'width:auto'}),' Show on the website'),adminSubmit('Save review'));}
function ReviewsPublic(p){if(!p.reviews?.length)return null;return adminEl('section',{id:'reviews',class:'d-section'},adminEl('div',{class:'d-wrap'},adminEl('h2',{},'Client experiences'),p.reviews?.length?adminEl('div',{class:'quotes'},p.reviews.map(r=>adminEl('figure',{class:'quote'},adminEl('div',{class:'review-stars','aria-label':r.rating+' out of 5 stars'},'★'.repeat(r.rating)),adminEl('blockquote',{},r.quote),adminEl('figcaption',{},adminEl('strong',{},r.name),r.event_type?' · '+r.event_type:'',r.review_date?adminEl('small',{},usDate(r.review_date)):null,r.source_url?adminEl('a',{href:r.source_url,target:'_blank',rel:'noopener noreferrer'},'Original review ↗'):null)))):adminEl('p',{class:'sect-sub'},'Been on the dancefloor with DJ Chan? Share your experience.'),adminEl('div',{style:'text-align:center;margin-top:24px'},adminLink('Connect on Instagram',p.instagram))));}
function galleryForm(g={}){return adminEl('form',{class:'admin-panel editor-form',method:'post',action:'/admin/gallery'},adminEl('h2',{},g.id?'Edit '+g.title:'Add an event photo'),adminEl('input',{type:'hidden',name:'id',value:g.id||''}),g.src?adminEl('img',{src:g.src,alt:g.title,class:'library-thumb'}):null,adminEl(UploadPanel,{bind:'src',label:'Drop an event photo or choose a file'}),adminField('Photo URL','src',g.src||'','text',{required:true}),adminEl('div',{class:'edit-grid'},adminField('Event title','title',g.title||'','text',{required:true}),adminField('Event date','event_date',g.event_date||'','date')),adminField('Caption','description',g.description||'','textarea'),adminEl('label',{},adminEl('input',{type:'checkbox',name:'published',value:'1',checked:g.id?!!g.published:true,style:'width:auto'}),' Publish this photo'),adminSubmit('Save event photo'));}
function GalleryPage(p){return adminEl(Layout,{title:'Event gallery | DJ Chan',siteUrl:p.siteUrl},adminEl(Header,{instagram:p.instagram||p.config?.settings.INSTAGRAM_URL,tiktok:p.tiktok||p.config?.settings.TIKTOK_URL}),adminEl('main',{class:'d-wrap public-gallery'},adminLink('← Home','/'),adminEl('h1',{},'Event gallery'),adminEl('p',{class:'muted'},'A look at the occasions, the rooms, and the people behind the music.'),p.items.length?adminEl('div',{class:'gallery-grid'},p.items.map(g=>adminEl('figure',{},adminEl('a',{href:g.src,target:'_blank',rel:'noopener'},adminEl('img',{src:g.src,alt:g.description||g.title,loading:'lazy'})),adminEl('figcaption',{},adminEl('strong',{},g.title),g.event_date?adminEl('small',{},usDate(g.event_date)):null,adminEl('p',{},g.description))))):adminEl('p',{},'New event photos will appear here soon.')),adminEl(Footer,{contactEmail:p.config.settings.CONTACT_EMAIL,instagram:p.config.settings.INSTAGRAM_URL,tiktok:p.config.settings.TIKTOK_URL}));}
function MonthCalendar(p){const [year,month]=p.calendar.month.split('-').map(Number),first=new Date(Date.UTC(year,month-1,1)),days=new Date(Date.UTC(year,month,0)).getUTCDate(),shift=n=>{const d=new Date(Date.UTC(year,month-1+n,1));return d.toISOString().slice(0,7);};return adminEl('section',{class:'admin-panel month-calendar'},adminEl('div',{class:'tabler'},adminEl('h2',{},first.toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'UTC'})),adminEl('div',{class:'calendar-nav'},adminLink('← Previous','/admin?tab='+p.tab+'&month='+shift(-1)),adminLink('Next →','/admin?tab='+p.tab+'&month='+shift(1)))),p.calendar.error?adminEl('p',{class:'notice warn'},p.calendar.error):null,adminEl('div',{class:'month-grid'},['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(day=>adminEl('div',{class:'weekday'},day)),Array.from({length:first.getUTCDay()},()=>adminEl('div',{class:'empty-day'})),Array.from({length:days},(_,i)=>{const date=p.calendar.month+'-'+String(i+1).padStart(2,'0');return adminEl('div',{class:'calendar-day','aria-label':usDate(date)},adminEl('span',{},i+1),p.calendar.items.filter(e=>e.date===date).map(e=>adminEl('div',{class:'calendar-event',title:e.source},e.title)));})),adminEl('p',{class:'muted'},p.calendar.connected?'Includes the connected calendar feed. Common daily, weekly, monthly, and yearly repeats are supported.':'Shows booking-calendar entries and published public events. Add a calendar URL below to connect another calendar.'));}
function StaffPanel(p){const l=p.ledger;const totals=l.staff.map(person=>{const splits=l.splits.filter(s=>s.staff_id===person.id);return {...person,earned:splits.reduce((n,s)=>n+s.earned,0),paid:splits.reduce((n,s)=>n+s.paid,0)};});return adminEl('div',{},adminEl('p',{class:'muted'},'Combine a percentage and a fixed fee for each lead. Percentages apply to money actually collected. Fixed fees accrue proportionally as the payment is collected. This is a payout ledger; it does not transfer money. Avoid assigning the same sale to both a booking and an invoice.'),adminEl('div',{class:'admin-metrics'},totals.map(person=>adminEl('div',{class:'metric'},adminEl('h3',{},person.name),adminEl('p',{},'Earned: '+money(person.earned)),adminEl('p',{},'Paid: '+money(person.paid)),adminEl('strong',{},money(Math.max(0,person.earned-person.paid))),adminEl('span',{},'Outstanding')))),adminEl('form',{class:'admin-panel editor-form',method:'post',action:'/admin/staff'},adminEl('h2',{},'Add lead staff'),adminField('Name','name','','text',{required:true}),adminField('Email (optional)','email','','email'),adminSubmit('Add staff member')),adminEl('form',{class:'admin-panel editor-form',method:'post',action:'/admin/staff/split'},adminEl('h2',{},'Assign a lead split'),adminEl('label',{},'Staff member',adminEl('select',{name:'staff_id',required:true},l.staff.map(s=>adminEl('option',{value:s.id},s.name)))),adminEl('label',{},'Payment source',adminEl('select',{name:'source',required:true},l.sources.filter(s=>s.status!=='deleted').map(s=>adminEl('option',{value:s.type+':'+s.id},s.name+' · '+money(s.total))))),adminEl('div',{class:'edit-grid'},adminField('Percentage (%)','percent',0,'number',{min:0,max:100,step:.01}),adminField('Plus fixed fee ($)','fixed',0,'number',{min:0,step:.01})),adminSubmit('Assign split')),l.splits.map(s=>adminEl('section',{class:'admin-panel'},adminEl('h3',{},s.staff?.name||'Staff'),adminEl('p',{},s.source?.name||'Source unavailable'),adminEl('p',{},s.percent+'% + '+money(s.fixed_cents)+' · Earned '+money(s.earned)+' · Paid '+money(s.paid)),s.earned>s.paid?adminEl('form',{method:'post',action:'/admin/staff/payout',class:'editor-form'},adminEl('input',{type:'hidden',name:'split_id',value:s.id}),adminEl('input',{type:'hidden',name:'payment_id',value:'pay_'+crypto.randomUUID()}),adminEl('div',{class:'edit-grid'},adminField('Payment amount ($)','amount','','number',{required:true,min:.01,max:(s.earned-s.paid)/100,step:.01}),adminField('Paid on','paid_date',new Date().toISOString().slice(0,10),'date',{required:true})),adminField('Payment reference','note'),adminSubmit('Record staff payout')):null,l.payments.filter(x=>x.split_id===s.id).map(pay=>adminEl('p',{class:'muted'},usDate(pay.paid_date)+' · '+money(pay.amount_cents)+' · '+pay.note)))));}
function PackagePage(p){const pkg=p.pkg;return adminEl(Layout,{title:pkg.name+' | DJ Chan',siteUrl:p.siteUrl},adminEl(Header,{instagram:p.instagram||p.config?.settings.INSTAGRAM_URL,tiktok:p.tiktok||p.config?.settings.TIKTOK_URL}),adminEl('main',{class:'d-wrap package-detail'},adminLink('← Packages','/#services'),adminEl('p',{class:'admin-kicker'},pkg.occasion.toUpperCase()),adminEl('h1',{},pkg.name),adminEl('h2',{},pkg.experienceTitle),adminEl('p',{},pkg.experience),adminEl('h3',{},'The experience'),adminEl('p',{class:'package-details-copy'},pkg.details),adminEl('ul',{},pkg.features.map(f=>adminEl('li',{},f))),adminEl('h2',{class:'gold-text'},'From '+money(pkg.priceCents)),adminEl('p',{},money(pkg.depositCents)+' deposit to reserve'),adminLink('Check Availability','/book?service='+pkg.id,'btn btn-gold'),adminEl('section',{class:'social-export','data-package-share':pkg.id,'data-package-title':pkg.name},adminEl('img',{class:'package-ad-preview',src:'/packages/'+encodeURIComponent(pkg.id)+'/social.svg?v='+Date.now(),alt:pkg.name+' package advertisement','data-package-preview':true,width:1080,height:1350}),adminEl('div',{class:'package-share-actions'},adminEl('button',{type:'button',class:'btn btn-gold','data-share-package':true,disabled:true},'Share Package'),adminEl('button',{type:'button',class:'btn','data-export-package':pkg.id},'Download Package Details')),adminEl('p',{role:'status','data-export-status':true},''),adminEl('a',{class:'package-share-link',href:'/packages/'+encodeURIComponent(pkg.id)},'Package Link'))),adminEl(Footer,{contactEmail:p.config.settings.CONTACT_EMAIL,instagram:p.config.settings.INSTAGRAM_URL,tiktok:p.config.settings.TIKTOK_URL}));}
function svgEscape(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));}
function packageSvg(pkg){
 function wrap(value,max,limit){const result=[];let line='';for(const word of String(value||'').split(/\s+/)){if((line+' '+word).trim().length>max&&line){result.push(line);line=word;}else line+=(line?' ':'')+word;}if(line)result.push(line);return result.slice(0,limit).map((line,i)=>i===limit-1&&result.length>limit?line.replace(/[.,;:]$/,'')+'…':line);}
 const names=wrap(pkg.name,29,3),description=wrap(pkg.tagline,58,2),experience=wrap(pkg.experienceTitle,60,2),features=pkg.features.slice(0,12),step=Math.min(42,252/Math.max(features.length,1));
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350"><defs><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f6e6b4"/><stop offset=".5" stop-color="#d4af57"/><stop offset="1" stop-color="#926624"/></linearGradient><radialGradient id="glow"><stop stop-color="#302923"/><stop offset="1" stop-color="#0b0d13"/></radialGradient></defs><rect width="1080" height="1350" fill="#0b0d13"/><circle cx="1020" cy="200" r="690" fill="url(#glow)"/><g fill="none" stroke="#d4af57" opacity=".22">${[160,205,250,295,340].map(r=>`<circle cx="965" cy="195" r="${r}"/>`).join('')}</g><rect x="44" y="44" width="992" height="1262" rx="10" fill="none" stroke="#806439"/><text x="85" y="92" fill="#c9ba99" font-family="Arial,sans-serif" font-size="18" letter-spacing="6">THE SOUND OF YOUR NEXT OCCASION</text><text x="78" y="254" fill="url(#gold)" font-family="Arial,sans-serif" font-size="170" font-weight="900" letter-spacing="-9">DJ CHAN</text><text x="88" y="320" fill="#e2d9c6" font-family="Arial,sans-serif" font-size="24" letter-spacing="6">NEW YORK CITY · DJ &amp; MC</text><path d="M88 376H992" stroke="#715938"/><text x="88" y="425" fill="#d4af57" font-family="Arial,sans-serif" font-size="18" letter-spacing="3">${svgEscape(pkg.occasion.toUpperCase().slice(0,60))}</text>${names.map((line,i)=>`<text x="85" y="${500+i*62}" fill="#f8f2e5" font-family="Georgia,serif" font-size="54">${svgEscape(line)}</text>`).join('')}${description.map((line,i)=>`<text x="88" y="${682+i*31}" fill="#bcb6a9" font-family="Arial,sans-serif" font-size="24">${svgEscape(line)}</text>`).join('')}${experience.map((line,i)=>`<text x="88" y="${758+i*28}" fill="#e4c88f" font-family="Arial,sans-serif" font-size="23">${svgEscape(line)}</text>`).join('')}${features.map((feature,i)=>`<circle cx="94" cy="${835+i*step}" r="3" fill="#d4af57"/><text x="115" y="${842+i*step}" fill="#dfd7c7" font-family="Arial,sans-serif" font-size="${features.length>8?20:24}">${svgEscape(feature.length>70?feature.slice(0,67)+'…':feature)}</text>`).join('')}<line x1="88" y1="1102" x2="992" y2="1102" stroke="#715938"/><text x="88" y="1160" fill="url(#gold)" font-family="Arial,sans-serif" font-size="47" font-weight="700">FROM ${svgEscape(money(pkg.priceCents))}</text><text x="990" y="1158" text-anchor="end" fill="#e2d9c6" font-family="Arial,sans-serif" font-size="22">${svgEscape(money(pkg.depositCents))} DEPOSIT</text><rect x="88" y="1190" width="904" height="72" rx="5" fill="url(#gold)"/><text x="540" y="1236" text-anchor="middle" fill="#13100b" font-family="Arial,sans-serif" font-size="27" font-weight="700" letter-spacing="2">BOOK YOUR DATE · DJCHANNYC.COM</text></svg>`;
}

const ADMIN_TABS=[['dashboard','Dashboard','Your business at a glance'],['bookings','Bookings','Requests, clients and payment status'],['events','Calendar','Schedule and event details'],['invoices','Invoices','Itemized invoices and payment tracking'],['eventpages','Event pages','Upcoming Events and ticket links'],['packages','Packages','Services, pricing and deposits'],['media','Gallery & Media','Upload photos, manage slideshows and publish event albums'],['reviews','Reviews','Client reviews on your site'],['staff','Lead staff','Splits, earnings and staff payouts'],['homepage','Homepage','Headline and introduction'],['about','About','Your story and experience'],['settings','Settings','Contact email and social links']];
function invoiceStatus(i){if(i.status==='deleted')return 'Deleted';return i.status==='void'?'Void':i.paid_cents>=i.total_cents?'Paid':i.paid_cents>0?'Part paid':i.status==='draft'?'Draft':i.due_date<new Date().toISOString().slice(0,10)?'Overdue':'Sent';}
function InvoiceForm(inv){const items=inv?JSON.parse(inv.items):[];return adminEl('form',{method:'post',action:'/admin/invoices',class:'editor-form'},inv?adminEl('input',{type:'hidden',name:'invoice_id',value:inv.id}):null,adminEl('div',{class:'edit-grid'},adminField('Client name','client_name',inv?.client_name||'','text',{required:true}),adminField('Client email','client_email',inv?.client_email||'','email',{required:true}),adminField('Due date','due_date',inv?.due_date||'','date',{required:true}),adminField('Event date','event_date',inv?.event_date||'','date'),adminField('Venue','venue',inv?.venue||'')),adminEl('h3',{},'Line items'),adminEl('p',{class:'muted'},'Add a description, quantity, and unit price. All prices are in USD.'),adminEl('div',{class:'invoice-items'},Array.from({length:6},(_,i)=>adminEl('div',{class:'invoice-item'},adminField('Description','description_'+i,items[i]?.description||''),adminField('Qty','quantity_'+i,items[i]?.quantity||1,'number',{min:.01,step:.01}),adminField('Unit price ($)','rate_'+i,items[i]?items[i].rate/100:'','number',{min:0,step:.01})))),adminField('Notes and payment instructions','notes',inv?.notes||'','textarea'),adminSubmit(inv?'Update draft':'Create draft invoice'));}
function InvoiceTable(p){return p.invoices.length?adminEl('div',{class:'table-scroll'},adminEl('table',{},adminEl('thead',{},adminEl('tr',{},['Invoice','Client','Due','Total','Paid','Status'].map(x=>adminEl('th',{},x)))),adminEl('tbody',{},p.invoices.map(i=>adminEl('tr',{},adminEl('td',{},adminLink(i.number,'/admin/invoices/'+i.id,'text-link')),adminEl('td',{},i.client_name),adminEl('td',{},usDate(i.due_date)),adminEl('td',{},money(i.total_cents,i.currency)),adminEl('td',{},money(i.paid_cents,i.currency)),adminEl('td',{},invoiceStatus(i))))))):adminEl('p',{class:'muted'},'No invoices yet. Create your first draft below.');}
function packageFields(pkg,prefix=''){return [adminField('Package name',prefix+'name',pkg.name||'','text',{required:true}),adminField('Occasion',prefix+'occasion',pkg.occasion||'','text',{required:true}),adminField('Short description',prefix+'tagline',pkg.tagline||'','text',{required:true}),adminField('Experience headline',prefix+'experienceTitle',pkg.experienceTitle||'','text',{required:true}),adminField('Experience description',prefix+'experience',pkg.experience||'','textarea',{required:true}),adminField('Additional package details',prefix+'details',pkg.details||'','textarea'),adminEl('div',{class:'edit-grid'},adminField('Starting price ($)',prefix+'price',pkg.priceCents?pkg.priceCents/100:'','number',{required:true,min:.01,step:.01}),adminField('Deposit ($)',prefix+'deposit',pkg.depositCents?pkg.depositCents/100:'','number',{required:true,min:.01,step:.01})),adminField('Included services — one per line',prefix+'features',(pkg.features||[]).join('\n'),'textarea',{required:true})];}
function AdminDashboard(p){const requestedTab=p.tab==='gallery'?'media':p.tab,tab=ADMIN_TABS.some(t=>t[0]===requestedTab)?requestedTab:'dashboard',title=ADMIN_TABS.find(t=>t[0]===tab),paid=p.totalInvoicePaid ?? p.invoices.reduce((a,i)=>a+i.paid_cents,0),balance=p.invoices.filter(i=>i.status==='sent').reduce((a,i)=>a+Math.max(0,i.total_cents-i.paid_cents),0);let body;
 if(tab==='dashboard')body=[adminEl('div',{class:'admin-metrics'},[['Bookings',p.bookings.length],['Upcoming Events',p.events.filter(e=>e.event_date>=new Date().toISOString().slice(0,10)).length],['Invoice payments',money(paid,p.currency)],['Invoice balance',money(balance,p.currency)]].map(([l,n])=>adminEl('div',{class:'metric'},adminEl('strong',{},n),adminEl('span',{},l)))),adminEl('div',{class:'admin-tiles'},ADMIN_TABS.slice(1).map(([key,label,desc])=>adminEl('a',{href:'/admin?tab='+key,class:'admin-tile'},adminEl('span',{class:'tile-arrow'},'↗'),adminEl('strong',{},label),adminEl('p',{},desc)))),adminEl('section',{class:'admin-panel'},adminEl('h2',{},'Recent invoices'),InvoiceTable(p)),adminEl('p',{class:'muted'},'Booking payments and invoice payments are tracked separately. Invoice figures reflect recorded payments; they are not a bank balance.')];
 if(tab==='bookings'||tab==='events')body=adminEl('div',{class:'legacy-view '+tab},adminEl(LegacyAdmin,p));
 if(tab==='invoices')body=[adminEl('section',{class:'admin-panel'},adminEl('h2',{},'All invoices'),InvoiceTable(p)),adminEl('section',{class:'admin-panel'},adminEl('h2',{},'Create invoice'),adminEl('p',{class:'muted'},p.stripe?'Stripe checkout is available for sent invoices.':'Stripe checkout is not configured. You can share invoices and record offline payments.'),InvoiceForm())];
 if(tab==='packages')body=[adminForm('packages',p.config.packages.map(pkg=>adminEl('fieldset',{class:'admin-panel'},adminEl('legend',{},pkg.name),packageFields(pkg,pkg.id+'_'),adminLink('Open Package & Share','/packages/'+pkg.id)))),adminEl('section',{class:'admin-panel'},adminEl('h2',{},'Add a package'),adminForm('package-new',packageFields({})))];
 if(tab==='homepage')body=adminForm(tab,[adminField('Eyebrow','eyebrow',p.config.content.eyebrow),adminField('Headline','headline',p.config.content.headline),adminField('Gold headline text','highlight',p.config.content.highlight),adminField('Introduction','intro',p.config.content.intro,'textarea')]);
 if(tab==='about')body=adminForm(tab,[adminField('Heading','aboutTitle',p.config.content.aboutTitle),adminField('Your story','aboutBody',p.config.content.aboutBody,'textarea'),adminField('Planning details','aboutDetail',p.config.content.aboutDetail,'textarea'),adminEl('div',{class:'edit-grid'},p.config.stats.map((stat,i)=>adminField(stat.l,'stat_'+i,stat.n)))]);
 if(tab==='settings')body=adminForm(tab,[adminField('Contact email','CONTACT_EMAIL',p.config.settings.CONTACT_EMAIL,'email'),adminField('Instagram URL','INSTAGRAM_URL',p.config.settings.INSTAGRAM_URL),adminField('TikTok URL','TIKTOK_URL',p.config.settings.TIKTOK_URL),adminEl('h2',{},'Payment options'),adminField('Zelle recipient email or phone','ZELLE_PAY_TO',p.config.settings.ZELLE_PAY_TO||''),adminField('Cash App handle or link','CASHAPP_URL',p.config.settings.CASHAPP_URL||''),adminField('Venmo handle or link','VENMO_URL',p.config.settings.VENMO_URL||''),adminField('PayPal username or link','PAYPAL_URL',p.config.settings.PAYPAL_URL||''),adminEl('p',{class:'muted'},'These update the public contact links. Email notifications are not connected yet. Password and payment credentials stay in Cloudflare secrets.')]);
 if(tab==='media')body=adminForm(tab,[adminEl('p',{class:'muted'},'Upload photos for each slideshow. Replace individual images below, edit their descriptions, then save your changes. Photos appear in this order.'),...['heroSlides','aboutSlides'].map(group=>adminEl('section',{class:'admin-panel'},adminEl('h2',{},group==='heroSlides'?'Homepage gallery':'About portraits'),adminEl(UploadPanel,{target:group,label:'Add photos to this slideshow'}),Array.from({length:6},(_,i)=>adminEl('div',{class:'edit-grid media-row photo-slot'},adminEl('div',{},adminEl('strong',{},'Photo '+(i+1)),adminEl('img',{'data-photo-preview':group+'_'+i+'_src',src:p.config[group][i]?.src||'',hidden:!p.config[group][i]?.src,alt:p.config[group][i]?.alt||'',class:'photo-preview'}),adminEl('input',{type:'hidden',name:group+'_'+i+'_src',value:p.config[group][i]?.src||''}),adminEl(UploadPanel,{bind:group+'_'+i+'_src',label:'Upload a replacement photo'}),adminEl('button',{type:'button',class:'btn','data-clear-photo':group+'_'+i+'_src'},'Remove photo')),adminField('Image description',group+'_'+i+'_alt',p.config[group][i]?.alt||'')))))]);
 if(tab==='eventpages')body=adminEl(EventPageEditor,{pages:p.eventPages||[]});

 if(tab==='invoices')body=[body,adminEl('details',{class:'admin-panel'},adminEl('summary',{},'Deleted invoices ('+p.trash.length+')'),p.trash.map(inv=>adminEl('form',{method:'post',action:'/admin/invoices/'+inv.id+'/restore',class:'trash-row'},adminEl('span',{},inv.number+' · '+inv.client_name+' · '+usDate(inv.deleted_at)),adminSubmit('Restore'))))];
 if(tab==='dashboard')body=[body,adminEl(MonthCalendar,{calendar:p.calendar,tab})];
 if(tab==='events')body=[adminEl(MonthCalendar,{calendar:p.calendar,tab}),adminForm('calendar',[adminEl('h2',{},'Connect a calendar'),adminField('Calendar ICS / subscription URL','CALENDAR_URL',p.config.settings.CALENDAR_URL||''),adminEl('p',{class:'muted'},'Supports Google Calendar, Outlook and iCloud published ICS feeds. Use a subscription URL, not an account sign-in link. Leave blank to disconnect.')]),body];
 
 if(tab==='reviews')body=[adminEl('p',{class:'muted'},'Publish real client reviews with permission. Uncheck Show on the website to hide a review.'),reviewForm(),...p.reviews.map(r=>reviewForm(r))];
 if(tab==='staff')body=adminEl(StaffPanel,{ledger:p.ledger});
 if(tab==='media')body=[adminLink('View public event gallery','/gallery'),adminEl(UploadPanel,{chooseTarget:true}),adminEl('details',{class:'admin-panel'},adminEl('summary',{},'Event gallery ('+p.gallery.length+')'),galleryForm(),...p.gallery.map(g=>galleryForm(g))),adminEl('section',{class:'admin-panel'},adminEl('h2',{},'Uploaded photos'),adminEl('div',{class:'media-library'},p.uploads.map(photo=>adminEl('div',{},adminEl('img',{src:'/uploads/'+photo.id,alt:photo.name,loading:'lazy'}),adminEl('p',{},photo.name))))),body];
 return adminEl(Layout,{title:title[1]+' | DJ Chan Admin',siteUrl:p.siteUrl},adminEl('div',{class:'admin-shell'},adminEl('aside',{class:'admin-sidebar'},adminEl('a',{href:'/admin',class:'admin-brand'},adminEl('img',{src:'/logo.svg',width:48,height:48,alt:'DJ Chan'}),adminEl('span',{},'DJ CHAN',adminEl('small',{},'STUDIO ADMIN'))),adminEl('nav',{'aria-label':'Admin navigation'},ADMIN_TABS.map(([key,label])=>adminEl('a',{href:'/admin?tab='+key,'aria-current':key===tab?'page':undefined,class:key===tab?'active':''},label))),adminEl('div',{class:'sidebar-bottom'},adminEl('a',{href:'/',target:'_blank',rel:'noopener'},'View live site ↗'),adminEl('form',{method:'post',action:'/admin/logout'},adminSubmit('Sign out')))),adminEl('main',{class:'admin-main'},adminEl('header',{class:'admin-heading'},adminEl('p',{class:'admin-kicker'},'DJ CHAN · STUDIO ADMIN'),adminEl('h1',{},tab==='dashboard'?'Welcome back':title[1]),adminEl('p',{class:'muted'},title[2])),p.saved?adminEl('div',{class:'notice ok',role:'status'},'Changes saved to your live site.'):null,body)));
}
function InvoiceView(p) {
 const i=p.invoice,remaining=Math.max(0,i.total_cents-i.paid_cents),url=p.siteUrl.replace(/\/$/,'')+'/invoice/'+i.token;
 const rows=JSON.parse(i.items).map(item=>adminEl('tr',{},adminEl('td',{},item.description),adminEl('td',{},item.quantity),adminEl('td',{},money(item.rate,i.currency)),adminEl('td',{},money(Math.round(item.quantity*item.rate),i.currency))));
 const table=adminEl('div',{class:'table-scroll'},adminEl('table',{},adminEl('thead',{},adminEl('tr',{},['Description','Qty','Rate','Amount'].map(x=>adminEl('th',{},x)))),adminEl('tbody',{},rows)));
 const paper=adminEl('section',{class:'invoice-paper'},
  adminEl('div',{class:'tabler'},adminEl('div',{},adminEl('img',{src:'/media/dj-chan-hero.jpg',alt:'DJ Chan',class:'invoice-logo'}),adminEl('h1',{},'DJ CHAN')),adminEl('div',{},adminEl('h2',{},'Invoice '+i.number),adminEl('p',{},invoiceStatus(i)))),
  adminEl('div',{class:'edit-grid'},adminEl('div',{},adminEl('h3',{},'Bill to'),adminEl('p',{},i.client_name,adminEl('br'),i.client_email)),adminEl('div',{},adminEl('p',{},'Due: '+usDate(i.due_date)),i.event_date?adminEl('p',{},'Event: '+usDate(i.event_date)):null,i.venue?adminEl('p',{},i.venue):null)),
  table,adminEl('div',{class:'invoice-totals'},adminEl('p',{},'Total: '+money(i.total_cents,i.currency)),adminEl('p',{},'Payments: '+money(i.paid_cents,i.currency)),adminEl('h2',{},'Balance due: '+money(remaining,i.currency))),
  i.notes?adminEl('p',{style:'white-space:pre-wrap'},i.notes):null,
  adminEl('p',{},'Questions? ',adminEl('a',{href:'mailto:'+p.email},p.email)),
  !p.admin&&i.status!=='void'&&remaining>0?adminEl('form',{method:'get',action:'/invoice/'+i.token+'/payment'},adminSubmit('View payment options')):null);
 const controls=[];
 if(p.admin&&i.status==='deleted')return adminEl(AdminMessage,{siteUrl:p.siteUrl,title:'Deleted invoice',message:'Restore this invoice from Deleted invoices to view or edit it.',href:'/admin?tab=invoices'});
 if(p.admin) {
  controls.push(adminEl('form',{method:'post',action:'/admin/invoices/'+i.id+'/trash','data-confirm':'Move this invoice to Deleted invoices? You can restore it later.'},adminEl('button',{type:'submit',class:'btn btn-sm danger'},'Delete invoice')));
  controls.push(i.status==='draft'?adminEl('section',{class:'admin-panel'},adminEl('h2',{},'Edit draft'),InvoiceForm(i),adminEl('form',{method:'post',action:'/admin/invoices/'+i.id+'/sent'},adminSubmit('Mark sent & enable share link'))):adminEl('section',{class:'admin-panel'},adminEl('h2',{},'Share invoice'),adminField('Public invoice link','share_link',url,'url',{readonly:true}),adminLink('Open printable invoice',url),adminEl('p',{class:'muted'},'Use your browser’s Print → Save as PDF. Share the link yourself; no email has been sent.')));
  if(i.status==='sent'&&remaining>0) controls.push(adminEl('section',{class:'admin-panel'},adminEl('h2',{},'Record a payment'),adminEl('form',{method:'post',action:'/admin/invoices/'+i.id+'/payment'},adminEl('input',{type:'hidden',name:'payment_id',value:'manual_'+crypto.randomUUID()}),adminField('Amount received ($)','amount','','number',{required:true,min:.01,max:remaining/100,step:.01}),adminField('Reference / payment method','note'),adminSubmit('Record payment'))));
  if((p.payments||[]).length)controls.push(adminEl('section',{class:'admin-panel'},adminEl('h2',{},'Payment history'),p.payments.map(pay=>adminEl('p',{},usDate(pay.created_at)+' · '+money(pay.amount_cents,i.currency)+' · '+pay.note))));
  if(i.status!=='void'&&!i.paid_cents&&!i.stripe_session_id)controls.push(adminEl('form',{method:'post',action:'/admin/invoices/'+i.id+'/void'},adminSubmit('Void invoice')));
 }
 return adminEl(Layout,{title:'Invoice '+i.number+' | DJ Chan',siteUrl:p.siteUrl},adminEl('main',{class:'invoice-page'},p.admin?adminLink('← Invoices','/admin?tab=invoices'):null,paper,p.admin?adminEl('div',{class:'invoice-admin'},controls):null));
}
function EventPageEditor(p){return adminEl('div',{},[adminEl('p',{class:'muted'},'Published events appear on /events. Use a complete HTTPS ticket link. Draft pages stay private.'),...p.pages.map(page=>eventPageForm(page)),adminEl('h2',{},'Create an event page'),eventPageForm({})]);}
function eventPageForm(p){return adminEl('form',{class:'admin-panel editor-form',method:'post',action:'/admin/event-pages'},adminEl('input',{type:'hidden',name:'id',value:p.id||''}),p.id?adminEl('h2',{},p.title):null,adminEl('div',{class:'edit-grid'},adminField('Event title','title',p.title||'','text',{required:true}),adminField('URL name (letters, numbers and hyphens)','slug',p.slug||'','text',{required:true,pattern:'[a-z0-9-]+'}),adminField('Date','event_date',p.event_date||'','date',{required:true}),adminField('Venue','venue',p.venue||'','text',{required:true})),adminField('Description','description',p.description||'','textarea',{required:true}),adminEl(UploadPanel,{bind:'image_url',label:'Drop an event flyer or choose a file'}),adminField('Flyer image URL (optional)','image_url',p.image_url||''),adminField('Ticket purchase URL','ticket_url',p.ticket_url||'','url',{required:true}),adminEl('label',{},adminEl('input',{type:'checkbox',name:'published',value:'1',checked:!!p.published,style:'width:auto'}),' Publish this event'),p.published?adminLink('View event','/events/'+p.slug):null,adminSubmit(p.id?'Update event page':'Create event page'));}
function PublicEvents(p){return adminEl(Layout,{title:(p.event?p.event.title:'Upcoming Events')+' | DJ Chan',siteUrl:p.siteUrl},adminEl(Header,{instagram:p.instagram||p.config?.settings.INSTAGRAM_URL,tiktok:p.tiktok||p.config?.settings.TIKTOK_URL}),adminEl('main',{class:'d-wrap',style:'padding-top:50px;padding-bottom:60px'},adminLink('← Home','/'),adminEl('h1',{class:'page-title'},p.event?p.event.title:'Upcoming Events'),p.event?adminEl('article',{class:'panel'},p.event.image_url?adminEl('img',{src:p.event.image_url,alt:p.event.title,style:'width:100%;max-width:480px;border-radius:12px;margin-bottom:20px'}):null,adminEl('p',{},usDate(p.event.event_date)+' · '+p.event.venue),adminEl('p',{style:'white-space:pre-wrap'},p.event.description),adminEl('a',{href:p.event.ticket_url,target:'_blank',rel:'noopener noreferrer',class:'btn btn-gold'},'Purchase tickets ↗')):p.events.length?adminEl('div',{class:'cards'},p.events.map(e=>adminEl('article',{class:'card'},adminEl('h2',{},e.title),adminEl('p',{},usDate(e.event_date)+' · '+e.venue),adminLink('Event details','/events/'+e.slug)))):adminEl('p',{},'No upcoming public events yet. Follow DJ Chan on Instagram for announcements.')),adminEl(Footer,{contactEmail:p.email,instagram:p.instagram,tiktok:'#'}));}

// src/index.tsx
var app = new Hono2();
function defaultConfig() {
 return { settings:{CONTACT_EMAIL:'bookings@djchannyc.com',INSTAGRAM_URL:'https://www.instagram.com/frandypeter64/',TIKTOK_URL:'#',CURRENCY:'usd',CALENDAR_URL:''}, packages:['wedding','party','corporate','club'].map(id=>structuredClone(getService(id))), heroSlides:structuredClone(HERO_SLIDES), aboutSlides:[{src:'/media/about-standing.jpg',alt:'DJ Chan holding a DJ controller over his shoulder'},{src:'/media/about-seated.jpg',alt:'DJ Chan seated with his DJ controller'}], stats:structuredClone(STATS),content:{eyebrow:'NEW YORK CITY · DJ & MC',headline:'The right music for ',highlight:'your occasion.',intro:'From wedding receptions and corporate galas to private parties and late-night sets, DJ Chan brings thoughtful planning, professional sound, and music that fits the room.',aboutTitle:'Experience behind the decks',aboutBody:'With five years behind the decks and more than 100 events played, DJ Chan knows when to set the tone, when to get people dancing, and when to let a moment speak for itself.',aboutDetail:'Every booking includes a planning consultation so your timeline, must-play songs and do-not-play list are dialed in before you arrive.'}};
}
const PACKAGE_DETAILS = {"party": "Plan a celebration that feels personal, from relaxed arrival music to the songs that bring everyone together. Share the age range, favorite genres and key announcements so the evening can flow naturally. Best for birthdays, family milestones and private gatherings; confirm your venue, guest count and timing when booking.", "wedding": "Build a soundtrack around your wedding timeline, with room for the entrances, vows, special dances and final song that matter to you. Discuss music preferences, pronunciation and announcements ahead of the day. Share ceremony and reception locations, venue requirements and the run of show so coverage can be confirmed.", "club": "Set the musical direction for your venue, then let the energy build with the crowd. Discuss genres, set times, audience and the atmosphere you want to create. Ideal for lounge evenings, club nights and recurring venue bookings. Confirm the house sound system, DJ equipment and technical requirements in advance.", "corporate": "Create an atmosphere that supports your event, from welcoming guests and networking to awards, speeches and the celebration afterwards. Coordinate music style and volume with your program and audience. Share your agenda, venue requirements and any brand or content guidelines when requesting availability.", "christmas": "Bring warmth to a holiday dinner and energy to the celebration that follows. Mix seasonal favorites with the genres your guests enjoy, with music paced around dining, toasts and dancing. A good fit for family gatherings and workplace holiday parties. Share your schedule, guest count and any announcements when booking."};
async function readSiteConfig(db) {
 const defaults=defaultConfig();let config=defaults;
 try {const row=await db.prepare('SELECT value FROM site_config WHERE key=?').bind('site').first();if(row)config={...defaults,...JSON.parse(row.value)};}catch(e){if(!String(e).includes('no such table'))throw e;}
 config.settings={...defaults.settings,...config.settings};
 if(!config.packages.some(p=>p.id==='christmas')){const party=getService('party',config.packages)||getService('party');config.packages.push({...structuredClone(getService('christmas')),priceCents:party.priceCents,depositCents:party.depositCents});}
 config.packages=config.packages.map(pkg=>({...pkg,details:pkg.details??PACKAGE_DETAILS[pkg.id]??'Share your event schedule, guest count, musical preferences and venue requirements. DJ Chan will help shape the music around your occasion and confirm coverage before booking.'}));
 return config;
}
app.use('*',async(c,next)=>{if(c.req.path.startsWith('/admin')&&c.req.method==='POST'&&!validOrigin(c))return c.text('Invalid request origin',403);c.set('siteConfig',await readSiteConfig(c.env.DB));if(c.req.path.startsWith('/admin'))c.header('Cache-Control','no-store');await next();});
function onlineTotal(serviceCents){return serviceCents>0?Math.ceil((serviceCents+330)/0.971):0;}
function usDate(value){if(!value)return '—';const m=String(value).match(/^(\d{4})-(\d{2})-(\d{2})/);return m?m[2]+'/'+m[3]+'/'+m[1]:String(value);}
function isoDate(value){if(!value)return '';let s=String(value).trim(),m=s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);if(m)s=m[3]+'-'+m[1]+'-'+m[2];if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return '';const d=new Date(s+'T12:00:00Z');return !isNaN(d)&&d.toISOString().slice(0,10)===s?s:'';}
async function optionalRows(db,sql,args=[]){try{return (await db.prepare(sql).bind(...args).all()).results;}catch(e){if(String(e).includes('no such table'))return [];throw e;}}
async function ensureExtras(db){
 const queries=[
 'CREATE TABLE IF NOT EXISTS uploads (id TEXT PRIMARY KEY,name TEXT NOT NULL,mime TEXT NOT NULL,bytes BLOB NOT NULL,created_at TEXT DEFAULT CURRENT_TIMESTAMP)',
 'CREATE TABLE IF NOT EXISTS event_gallery (id TEXT PRIMARY KEY,title TEXT NOT NULL,event_date TEXT,description TEXT,src TEXT NOT NULL,published INTEGER DEFAULT 1)',
 'CREATE TABLE IF NOT EXISTS reviews (id TEXT PRIMARY KEY,name TEXT NOT NULL,rating INTEGER NOT NULL,quote TEXT NOT NULL,event_type TEXT,review_date TEXT,source_url TEXT,published INTEGER DEFAULT 1)',
 'CREATE TABLE IF NOT EXISTS lead_staff (id TEXT PRIMARY KEY,name TEXT NOT NULL,email TEXT)',
 'CREATE TABLE IF NOT EXISTS lead_splits (id TEXT PRIMARY KEY,staff_id TEXT NOT NULL,source_type TEXT NOT NULL,source_id TEXT NOT NULL,percent REAL NOT NULL DEFAULT 0,fixed_cents INTEGER NOT NULL DEFAULT 0,UNIQUE(staff_id,source_type,source_id))',
 'CREATE TABLE IF NOT EXISTS lead_payouts (id TEXT PRIMARY KEY,split_id TEXT NOT NULL,amount_cents INTEGER NOT NULL,note TEXT,paid_date TEXT NOT NULL)'];
 for(const q of queries)await db.prepare(q).run();
}
async function storeConfig(db,config){await db.prepare('CREATE TABLE IF NOT EXISTS site_config (key TEXT PRIMARY KEY,value TEXT NOT NULL)').run();await db.prepare('INSERT INTO site_config (key,value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind('site',JSON.stringify(config)).run();}
async function readSmallBody(req,max){const length=Number(req.header('Content-Length')||0);if(length>max)throw Error('File too large');const reader=req.raw.body?.getReader();if(!reader)return new Uint8Array();let parts=[],n=0;while(true){const {done,value}=await reader.read();if(done)break;n+=value.length;if(n>max){await reader.cancel();throw Error('File too large');}parts.push(value);}const bytes=new Uint8Array(n);let at=0;for(const p of parts){bytes.set(p,at);at+=p.length;}return bytes;}
app.post('/admin/upload',async c=>{
 if(!await isAdmin(c))return c.json({error:'Sign in again.'},401);if(!validOrigin(c))return c.json({error:'Invalid origin.'},403);
 let bytes;try{bytes=await readSmallBody(c.req,1000000);}catch{return c.json({error:'Use an image smaller than 1 MB after resizing.'},413);}
 const png=bytes[0]===137&&bytes[1]===80&&bytes[2]===78&&bytes[3]===71,jpg=bytes[0]===255&&bytes[1]===216&&bytes[2]===255,webp=String.fromCharCode(...bytes.slice(0,4))==='RIFF'&&String.fromCharCode(...bytes.slice(8,12))==='WEBP';if(!png&&!jpg&&!webp)return c.json({error:'Upload a JPG, PNG, or WebP image.'},400);
 await ensureExtras(c.env.DB);const id=crypto.randomUUID(),mime=png?'image/png':jpg?'image/jpeg':'image/webp',name=(c.req.header('X-File-Name')||'Photo').slice(0,200),src='/uploads/'+id;
 await c.env.DB.prepare('INSERT INTO uploads (id,name,mime,bytes) VALUES (?,?,?,?)').bind(id,name,mime,bytes.buffer).run();
 const target=c.req.query('target');if(target==='heroSlides'||target==='aboutSlides'){const config=structuredClone(c.get('siteConfig'));if(config[target].length>=6)return c.json({src,error:'Image uploaded, but this gallery already has six photos. Upload a replacement in an existing photo slot.'},409);config[target].push({src,alt:name});await storeConfig(c.env.DB,config);}
 return c.json({src,name});
});
app.get('/uploads/:id',async c=>{let image;try{image=await c.env.DB.prepare('SELECT mime,bytes FROM uploads WHERE id=?').bind(c.req.param('id')).first();}catch(e){if(String(e).includes('no such table'))return c.notFound();throw e;}if(!image)return c.notFound();const bytes=image.bytes instanceof ArrayBuffer?new Uint8Array(image.bytes):new Uint8Array(image.bytes);return c.body(bytes,200,{'Content-Type':image.mime,'Cache-Control':'public, max-age=31536000, immutable','X-Content-Type-Options':'nosniff'});});
app.post('/admin/gallery',async c=>{
 if(!await isAdmin(c))return c.redirect('/admin',303);const f=await c.req.formData(),title=textField(f,'title',200),src=safeUrl(textField(f,'src',1500));if(!title||!src)return c.text('Add a title and upload or select an image.',400);await ensureExtras(c.env.DB);await c.env.DB.prepare('INSERT INTO event_gallery (id,title,event_date,description,src,published) VALUES (?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET title=excluded.title,event_date=excluded.event_date,description=excluded.description,src=excluded.src,published=excluded.published').bind(textField(f,'id',80)||crypto.randomUUID(),title,textField(f,'event_date',10),textField(f,'description',2000),src,f.get('published')==='1'?1:0).run();return c.redirect('/admin?tab=media&saved=1',303);
});
app.get('/gallery',async c=>{const items=await optionalRows(c.env.DB,'SELECT * FROM event_gallery WHERE published=1 ORDER BY event_date DESC'),config=c.get('siteConfig');return c.html(adminEl(GalleryPage,{items,config,siteUrl:c.env.SITE_URL}));});
app.post('/admin/reviews',async c=>{
 if(!await isAdmin(c))return c.redirect('/admin',303);const f=await c.req.formData(),name=textField(f,'name',120),quote=textField(f,'quote',2000),rating=Number(f.get('rating')),source=textField(f,'source_url',1500);if(!name||!quote||!Number.isInteger(rating)||rating<1||rating>5||(source&&!safeUrl(source)))return c.text('Add a client name, review, and rating from 1 to 5. Use an HTTPS source URL.',400);await ensureExtras(c.env.DB);await c.env.DB.prepare('INSERT INTO reviews (id,name,rating,quote,event_type,review_date,source_url,published) VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,rating=excluded.rating,quote=excluded.quote,event_type=excluded.event_type,review_date=excluded.review_date,source_url=excluded.source_url,published=excluded.published').bind(textField(f,'id',80)||crypto.randomUUID(),name,rating,quote,textField(f,'event_type',150),textField(f,'review_date',10),source,f.get('published')==='1'?1:0).run();return c.redirect('/admin?tab=reviews&saved=1',303);
});
app.post('/admin/staff',async c=>{if(!await isAdmin(c))return c.redirect('/admin',303);const f=await c.req.formData(),name=textField(f,'name',120),email=textField(f,'email',254);if(!name||(email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)))return c.text('Enter a name and valid optional email.',400);await ensureExtras(c.env.DB);await c.env.DB.prepare('INSERT INTO lead_staff (id,name,email) VALUES (?,?,?)').bind(crypto.randomUUID(),name,email).run();return c.redirect('/admin?tab=staff&saved=1',303);});
async function leadSources(db){const invoices=await invoiceList(db,true),bookings=await optionalRows(db,'SELECT * FROM bookings ORDER BY created_at DESC');return [...bookings.map(b=>({type:'booking',id:b.id,name:b.customer_name+' · '+b.service_name,total:b.amount_cents,collected:b.payment_status==='paid'?b.amount_cents:0})),...invoices.filter(i=>i.status!=='void').map(i=>({type:'invoice',id:i.id,name:i.number+' · '+i.client_name,status:i.status,total:i.total_cents,collected:i.paid_cents}))];}
async function staffLedger(db){const staff=await optionalRows(db,'SELECT * FROM lead_staff ORDER BY name'),splits=await optionalRows(db,'SELECT * FROM lead_splits'),payments=await optionalRows(db,'SELECT * FROM lead_payouts'),sources=await leadSources(db);return {staff,sources,payments,splits:splits.map(s=>{const source=sources.find(x=>x.type===s.source_type&&x.id===s.source_id),earned=source&&source.collected>0?Math.floor(source.collected*s.percent/100)+Math.floor(source.collected*s.fixed_cents/source.total):0,paid=payments.filter(p=>p.split_id===s.id).reduce((sum,p)=>sum+p.amount_cents,0);return {...s,source,earned,paid,staff:staff.find(p=>p.id===s.staff_id)};})};}
app.post('/admin/staff/split',async c=>{
 if(!await isAdmin(c))return c.redirect('/admin',303);const f=await c.req.formData(),staff=textField(f,'staff_id',80),source=textField(f,'source',150).split(':'),percent=Number(f.get('percent')||0),fixed=Math.round(Number(f.get('fixed')||0)*100);if(!Number.isFinite(percent)||!Number.isFinite(fixed)||percent<0||percent>100||fixed<0||(!percent&&!fixed))return c.text('Set a percentage, a fixed fee, or both.',400);await ensureExtras(c.env.DB);const ledger=await staffLedger(c.env.DB),lead=ledger.sources.find(s=>s.type===source[0]&&s.id===source[1]);if(!lead||lead.status==='deleted'||!ledger.staff.some(s=>s.id===staff))return c.text('Choose a staff member and a payment source.',400);const duplicate=ledger.splits.find(s=>s.staff_id===staff&&s.source_type===source[0]&&s.source_id===source[1]);if(duplicate)return c.text('This staff member already has a split on that payment. Add another staff member or use a different payment source.',409);const already=ledger.splits.filter(s=>s.source_type===source[0]&&s.source_id===source[1]).reduce((sum,s)=>sum+Math.round(lead.total*s.percent/100)+s.fixed_cents,0);if(already+Math.round(lead.total*percent/100)+fixed>lead.total)return c.text('Combined splits cannot exceed the payment amount.',400);await c.env.DB.prepare('INSERT INTO lead_splits (id,staff_id,source_type,source_id,percent,fixed_cents) VALUES (?,?,?,?,?,?)').bind(crypto.randomUUID(),staff,source[0],source[1],percent,fixed).run();return c.redirect('/admin?tab=staff&saved=1',303);
});
app.post('/admin/staff/payout',async c=>{
 if(!await isAdmin(c))return c.redirect('/admin',303);const f=await c.req.formData(),split=textField(f,'split_id',80),id=textField(f,'payment_id',80),amount=Math.round(Number(f.get('amount'))*100),date=textField(f,'paid_date',10);await ensureExtras(c.env.DB);const ledger=await staffLedger(c.env.DB),item=ledger.splits.find(s=>s.id===split);if(!item||!Number.isFinite(amount)||amount<=0||amount>item.earned-item.paid||!isoDate(date)||!/^pay_[a-f0-9-]{36}$/.test(id))return c.text('Enter a valid payment within the outstanding earned amount and a date in MM/DD/YYYY.',400);await c.env.DB.prepare('INSERT OR IGNORE INTO lead_payouts (id,split_id,amount_cents,note,paid_date) SELECT ?,?,?,?,? WHERE ? <= ?-COALESCE((SELECT SUM(amount_cents) FROM lead_payouts WHERE split_id=?),0)').bind(id,split,amount,textField(f,'note',250),date,amount,item.earned,split).run();return c.redirect('/admin?tab=staff&saved=1',303);
});
function calendarAddress(value){if(!value)return '';let s=value.replace(/^webcal:/,'https:');try{const u=new URL(s);if(u.protocol!=='https:')return null;const h=u.hostname;if(!(['calendar.google.com','outlook.live.com','outlook.office365.com','outlook.office.com'].includes(h)||h.endsWith('.icloud.com')))return null;if(h==='calendar.google.com'&&u.pathname.includes('/embed')){const id=u.searchParams.get('src');if(!id)return null;return 'https://calendar.google.com/calendar/ical/'+encodeURIComponent(id)+'/public/basic.ics';}return u.href;}catch{return null;}}
function parseCalendar(text,month){const unfolded=text.replace(/\r?\n[ \t]/g,''),out=[];for(const block of unfolded.split('BEGIN:VEVENT').slice(1)){const get=key=>{const m=block.match(new RegExp('^'+key+'(?:;[^:]*)?:(.*)$','m'));return m?m[1].trim().replace(/\\n/g,' ').replace(/\\,/g,','):'';};const raw=get('DTSTART'),summary=get('SUMMARY');if(!raw||!summary)continue;const date=raw.slice(0,4)+'-'+raw.slice(4,6)+'-'+raw.slice(6,8);if(!isoDate(date))continue;const rr=get('RRULE');if(!rr){if(date.startsWith(month))out.push({date,title:summary,source:'Connected calendar'});continue;}const rule=Object.fromEntries(rr.split(';').map(x=>x.split('='))),start=new Date(date+'T12:00:00Z'),end=new Date(month+'-01T12:00:00Z');end.setUTCMonth(end.getUTCMonth()+1);const until=rule.UNTIL?rule.UNTIL.slice(0,4)+'-'+rule.UNTIL.slice(4,6)+'-'+rule.UNTIL.slice(6,8):'9999-12-31';let count=0;for(let d=new Date(start),n=0;d<end&&n<20000;d.setUTCDate(d.getUTCDate()+1),n++){const day=d.toISOString().slice(0,10),delta=Math.round((d-start)/86400000),interval=Number(rule.INTERVAL)||1,days=['SU','MO','TU','WE','TH','FR','SA'];let occurs=false;if(rule.FREQ==='DAILY')occurs=delta%interval===0;else if(rule.FREQ==='WEEKLY')occurs=Math.floor(delta/7)%interval===0&&(rule.BYDAY?rule.BYDAY.split(',').includes(days[d.getUTCDay()]):d.getUTCDay()===start.getUTCDay());else if(rule.FREQ==='MONTHLY')occurs=((d.getUTCFullYear()-start.getUTCFullYear())*12+d.getUTCMonth()-start.getUTCMonth())%interval===0&&d.getUTCDate()===(Number(rule.BYMONTHDAY)||start.getUTCDate());else if(rule.FREQ==='YEARLY')occurs=d.getUTCMonth()===start.getUTCMonth()&&d.getUTCDate()===start.getUTCDate();if(!occurs)continue;count++;if(day>until||(rule.COUNT&&count>Number(rule.COUNT)))break;if(day.startsWith(month))out.push({date:day,title:summary,source:'Connected calendar'});}}
 return out;
}
async function calendarData(c,events,eventPages){let month=c.req.query('month')||new Date().toISOString().slice(0,7);if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(month))month=new Date().toISOString().slice(0,7);let items=[...events.filter(e=>e.event_date?.startsWith(month)).map(e=>({date:e.event_date,title:e.title,source:'Booking calendar'})),...eventPages.filter(e=>e.published&&e.event_date.startsWith(month)).map(e=>({date:e.event_date,title:e.title,source:'Public event'}))],error='';const url=c.get('siteConfig').settings.CALENDAR_URL;if(url){try{const response=await fetch(url,{signal:AbortSignal.timeout(5000),redirect:'error'});if(!response.ok||!response.headers.get('content-type')?.match(/calendar|text\/plain|octet-stream/))throw Error('Unavailable feed');const reader=response.body.getReader();let text='',n=0;const decode=new TextDecoder();while(true){const p=await reader.read();if(p.done)break;n+=p.value.length;if(n>1000000){await reader.cancel();throw Error('Feed too large');}text+=decode.decode(p.value,{stream:true});}if(!text.includes('BEGIN:VCALENDAR'))throw Error('Not a calendar');items.push(...parseCalendar(text,month));}catch{error='The calendar feed could not be read. Check that its ICS link is accessible and published.';}}return {month,items,error,connected:!!url};}

app.get('/packages/:id/social.svg',c=>{const pkg=getService(c.req.param('id'),c.get('siteConfig').packages);if(!pkg)return c.notFound();return c.body(packageSvg(pkg),200,{'Content-Type':'image/svg+xml','Cache-Control':'no-store'});});
app.get('/packages/:id',c=>{const config=c.get('siteConfig'),pkg=getService(c.req.param('id'),config.packages);if(!pkg)return c.notFound();return c.html(adminEl(PackagePage,{pkg,config,siteUrl:c.env.SITE_URL}));});

function paymentProfile(kind,value){const v=String(value||'').trim();if(!v)return '';const domains={CASHAPP_URL:['cash.app'],VENMO_URL:['venmo.com','www.venmo.com'],PAYPAL_URL:['paypal.me','www.paypal.me','paypal.com','www.paypal.com']};if(v.startsWith('https://')){try{const u=new URL(v);return domains[kind]?.includes(u.hostname)?u.href:null;}catch{return null;}}const handle=v.replace(/^[@$]/,'');if(!/^[a-zA-Z0-9._-]{1,100}$/.test(handle))return null;return kind==='CASHAPP_URL'?'https://cash.app/$'+handle:kind==='VENMO_URL'?'https://venmo.com/u/'+handle:'https://paypal.me/'+handle;}
function PaymentApps(p){const settings=p.settings||{},apps=[['Cash App',settings.CASHAPP_URL],['Venmo',settings.VENMO_URL],['PayPal',settings.PAYPAL_URL]].filter(x=>x[1]);return adminEl('section',{class:'payment-apps'},adminEl('h3',{},'Payment options'),p.amount>0?adminEl('p',{},'Amount: '+money(p.amount)):null,settings.ZELLE_PAY_TO?adminEl('div',{class:'zelle-card'},adminEl('strong',{},'Zelle'),adminEl('p',{},settings.ZELLE_PAY_TO),adminEl('button',{type:'button',class:'btn btn-sm','data-copy-value':settings.ZELLE_PAY_TO},'Copy recipient')):null,adminEl('div',{class:'payment-app-links'},apps.map(([name,url])=>adminEl('a',{href:url,target:'_blank',rel:'noopener noreferrer',class:'btn'},name+' ↗'))),!settings.ZELLE_PAY_TO&&!apps.length?adminEl('p',{},'Contact ',adminEl('a',{href:'mailto:'+settings.CONTACT_EMAIL},settings.CONTACT_EMAIL),' to arrange payment.'):adminEl('p',{class:'muted'},'Include reference '+p.reference+' with your payment. Your payment will be confirmed after it is received.'));}
function PaymentSummary(p){const total=onlineTotal(p.amount),processing=total-p.amount-300;return adminEl(Layout,{title:'Payment | DJ Chan',siteUrl:p.siteUrl},adminEl('main',{class:'payment-summary wrap'},adminLink('← Back',p.back),adminEl('img',{src:'/media/dj-chan-hero.jpg',alt:'DJ Chan',class:'invoice-logo'}),adminEl('h1',{},'Your payment'),adminEl('h2',{},p.title),adminEl('p',{},'Reference: '+p.reference),adminEl(PaymentApps,{settings:p.settings,amount:p.amount,reference:p.reference}),p.stripe?adminEl('section',{class:'panel card-summary'},adminEl('h2',{},'Pay by card'),adminEl('div',{class:'summary-line'},adminEl('span',{},'Service amount'),adminEl('strong',{},money(p.amount))),adminEl('div',{class:'summary-line'},adminEl('span',{},'Payment processing'),adminEl('strong',{},money(processing))),adminEl('div',{class:'summary-line'},adminEl('span',{},'Handling'),adminEl('strong',{},money(300))),adminEl('div',{class:'summary-line total'},adminEl('span',{},'Total to pay'),adminEl('strong',{},money(total))),adminEl('form',{method:'post',action:p.payAction},adminSubmit('Continue to Stripe · '+money(total)))):null));}
async function ensureInvoiceTrash(db){await db.prepare('CREATE TABLE IF NOT EXISTS invoice_trash (invoice_id TEXT PRIMARY KEY,previous_status TEXT NOT NULL,deleted_at TEXT DEFAULT CURRENT_TIMESTAMP)').run();}
app.post('/admin/invoices/:id/trash',async c=>{if(!await isAdmin(c))return c.redirect('/admin',303);await ensureInvoiceTables(c.env.DB);await ensureInvoiceTrash(c.env.DB);const invoice=await getInvoice(c.env.DB,c.req.param('id'));if(!invoice)return c.notFound();await c.env.DB.prepare("INSERT OR IGNORE INTO invoice_trash (invoice_id,previous_status) SELECT id,status FROM invoices WHERE id=? AND status!='deleted'").bind(invoice.id).run();await c.env.DB.prepare("UPDATE invoices SET status='deleted' WHERE id=?").bind(invoice.id).run();return c.redirect('/admin?tab=invoices&saved=1',303);});
app.post('/admin/invoices/:id/restore',async c=>{if(!await isAdmin(c))return c.redirect('/admin',303);await ensureInvoiceTrash(c.env.DB);await c.env.DB.prepare("UPDATE invoices SET status=COALESCE((SELECT previous_status FROM invoice_trash WHERE invoice_id=?),'draft') WHERE id=? AND status='deleted'").bind(c.req.param('id'),c.req.param('id')).run();await c.env.DB.prepare('DELETE FROM invoice_trash WHERE invoice_id=?').bind(c.req.param('id')).run();return c.redirect('/admin/invoices/'+c.req.param('id'),303);});
async function ensureInvoiceForPaidBooking(db,bookingId){await ensureInvoiceTables(db);const b=await db.prepare("SELECT * FROM bookings WHERE id=? AND payment_status='paid'").bind(bookingId).first();if(!b)return null;const id='inv_booking_'+b.id,token=crypto.randomUUID().replaceAll('-','')+crypto.randomUUID().replaceAll('-',''),number='DJ-'+new Date().getUTCFullYear()+'-'+b.id.slice(-8).toUpperCase(),total=b.total_cents||b.amount_cents,due=b.event_date||new Date(Date.now()+14*86400000).toISOString().slice(0,10);
await db.prepare("INSERT OR IGNORE INTO invoices (id,token,number,client_name,client_email,event_date,venue,due_date,items,total_cents,currency,status,notes) VALUES (?,?,?,?,?,?,?,?,?,?,?,'draft',?)").bind(id,token,number,b.customer_name,b.email,b.event_date||'',b.venue||'',due,JSON.stringify([{description:b.service_name,quantity:1,rate:total}]),total,'usd','Created from booking '+b.id+'. '+(b.message||'')).run();await db.prepare('INSERT OR IGNORE INTO invoice_payments (id,invoice_id,amount_cents,note) VALUES (?,?,?,?)').bind('booking_'+b.id,id,b.amount_cents,'Payment recorded on linked booking').run();return id;}
app.get('/admin/bookings/:id/invoice',async c=>{if(!await isAdmin(c))return c.redirect('/admin',303);const id=await ensureInvoiceForPaidBooking(c.env.DB,c.req.param('id'));if(!id)return c.html(adminEl(AdminMessage,{siteUrl:c.env.SITE_URL,title:'Payment not recorded yet',message:'Mark this booking as paid after you verify the payment. Its invoice draft will be ready here.',href:'/admin?tab=bookings'}),400);return c.redirect('/admin/invoices/'+id,303);});
app.get('/booking/:id/payment',async c=>{c.header('Cache-Control','no-store');c.header('X-Robots-Tag','noindex, nofollow');const b=await c.env.DB.prepare('SELECT * FROM bookings WHERE id=?').bind(c.req.param('id')).first();if(!b)return c.notFound();if(b.payment_status==='paid')return c.html(adminEl(AdminMessage,{title:'Payment received',message:'Thank you. Your booking payment has been recorded.',siteUrl:c.env.SITE_URL,href:'/'}));return c.html(adminEl(PaymentSummary,{siteUrl:c.env.SITE_URL,title:b.service_name,reference:b.id,amount:b.amount_cents,settings:c.get('siteConfig').settings,stripe:!!c.env.STRIPE_SECRET_KEY,back:'/book?service='+b.service_id,payAction:'/booking/'+b.id+'/pay'}));});
app.post('/booking/:id/pay',async c=>{const b=await c.env.DB.prepare('SELECT * FROM bookings WHERE id=?').bind(c.req.param('id')).first();if(!b||b.payment_status==='paid')return c.notFound();if(!c.env.STRIPE_SECRET_KEY)return c.redirect('/booking/'+b.id+'/payment',303);try{if(b.stripe_session_id){const r=await fetch('https://api.stripe.com/v1/checkout/sessions/'+encodeURIComponent(b.stripe_session_id),{headers:{Authorization:'Bearer '+c.env.STRIPE_SECRET_KEY}});if(!r.ok)return c.text('Could not check payment status.',502);const old=await r.json();if(old.status==='open')return c.redirect(old.url,303);if(old.status==='complete')return c.text('Payment confirmation is processing.');}const base=new URL(c.req.url).origin,session=await createCheckoutSession({secretKey:c.env.STRIPE_SECRET_KEY,currency:c.env.CURRENCY||'usd',amountCents:onlineTotal(b.amount_cents),serviceAmountCents:b.amount_cents,idempotencyKey:'booking-'+b.id+'-'+(b.stripe_session_id||'initial'),productName:b.service_name+' — DJ Chan',description:b.event_date?usDate(b.event_date):'Event booking',customerEmail:b.email,bookingId:b.id,successUrl:base+'/booking/'+b.id+'/payment',cancelUrl:base+'/booking/'+b.id+'/payment'});await c.env.DB.prepare('UPDATE bookings SET stripe_session_id=? WHERE id=?').bind(session.id,b.id).run();return c.redirect(session.url,303);}catch(e){console.error('Booking checkout failed',e);return c.text('Could not start payment. Please try again.',502);}});
app.get('/invoice/:token/payment',async c=>{c.header('Cache-Control','no-store');c.header('X-Robots-Tag','noindex, nofollow');await ensureInvoiceTables(c.env.DB);const inv=await getInvoice(c.env.DB,c.req.param('token'));if(!inv||inv.token!==c.req.param('token')||inv.status!=='sent')return c.notFound();const amount=Math.max(0,inv.total_cents-inv.paid_cents);if(!amount)return c.redirect('/invoice/'+inv.token,303);return c.html(adminEl(PaymentSummary,{siteUrl:c.env.SITE_URL,title:'Invoice '+inv.number,reference:inv.number,amount,settings:c.get('siteConfig').settings,stripe:!!c.env.STRIPE_SECRET_KEY,back:'/invoice/'+inv.token,payAction:'/invoice/'+inv.token+'/pay'}));});

function validOrigin(c){const origin=c.req.header('Origin');return !!origin && origin===new URL(c.req.url).origin;}
function textField(form,key,max=2000){const raw=String(form.get(key)||'').trim();if(['event_date','due_date','review_date','paid_date'].includes(key))return isoDate(raw);return raw.slice(0,max);}
function safeUrl(value){if(value==='#')return value;if(/^\/(?!\/)/.test(value)&&!value.includes('\\'))return value;try{const u=new URL(value);return u.protocol==='https:'?u.href:null;}catch{return null;}}
app.post('/admin/save/:section',async c=>{
 if(!await isAdmin(c))return c.redirect('/admin',303);
 if(!validOrigin(c))return c.text('Invalid request origin',403);
 const form=await c.req.formData(),config=structuredClone(c.get('siteConfig')),section=c.req.param('section');
 const err=message=>c.html(jsxDEV(AdminMessage,{siteUrl:c.env.SITE_URL,title:'Changes not saved',message,href:'/admin?tab='+section}),400);
 if(section==='settings'){
  const email=textField(form,'CONTACT_EMAIL',254);if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return err('Enter a valid email address.');
  config.settings.CONTACT_EMAIL=email;
  for(const key of ['CASHAPP_URL','VENMO_URL','PAYPAL_URL']){if(form.has(key)){const url=paymentProfile(key,textField(form,key,500));if(url===null)return err('Use a valid payment-app handle or its official HTTPS link.');config.settings[key]=url;}}
  if(form.has('ZELLE_PAY_TO'))config.settings.ZELLE_PAY_TO=textField(form,'ZELLE_PAY_TO',150);
  for(const key of ['INSTAGRAM_URL','TIKTOK_URL']){const url=safeUrl(textField(form,key));if(!url)return err('Use a full HTTPS social link, or #.');config.settings[key]=url;}
 }else if(section==='homepage'||section==='about'){
  const keys=section==='homepage'?['eyebrow','headline','highlight','intro']:['aboutTitle','aboutBody','aboutDetail'];
  for(const key of keys){const value=textField(form,key);if(!value)return err('Please complete all content fields.');config.content[key]=value;}
  if(section==='about')config.stats=config.stats.map((item,i)=>({n:textField(form,'stat_'+i,30),l:item.l}));
 }else if(section==='calendar'){
  const raw=textField(form,'CALENDAR_URL',2000),url=calendarAddress(raw);if(raw&&!url)return err('Use a Google Calendar, Outlook, or iCloud ICS subscription URL.');config.settings.CALENDAR_URL=url||'';
 }else if(section==='packages'){
  for(const pkg of config.packages){
   for(const key of ['name','tagline','occasion','experienceTitle','experience']){const value=textField(form,pkg.id+'_'+key);if(!value)return err('Complete every package field.');pkg[key]=value;}
   if(form.has(pkg.id+'_details'))pkg.details=textField(form,pkg.id+'_details',4000);
   const price=Number(form.get(pkg.id+'_price')),deposit=Number(form.get(pkg.id+'_deposit'));
   if(!Number.isFinite(price)||!Number.isFinite(deposit)||price<=0||deposit<=0||deposit>price||price>100000)return err('Use positive prices and a deposit no greater than the package price.');
   pkg.priceCents=Math.round(price*100);pkg.depositCents=Math.round(deposit*100);
   pkg.features=textField(form,pkg.id+'_features').split('\n').map(x=>x.trim()).filter(Boolean).slice(0,12);if(!pkg.features.length)return err('Add at least one included service.');
  }
 }else if(section==='package-new'){
  const pkg={id:'pkg_'+crypto.randomUUID().replaceAll('-','').slice(0,16)};
  for(const key of ['name','tagline','occasion','experienceTitle','experience']){pkg[key]=textField(form,key);if(!pkg[key])return err('Please complete every package field.');}
  pkg.details=textField(form,'details',4000);
  const price=Number(form.get('price')),deposit=Number(form.get('deposit'));
  if(!Number.isFinite(price)||!Number.isFinite(deposit)||price<=0||deposit<=0||deposit>price||price>100000)return err('Use a positive price and a deposit no greater than the price.');
  pkg.priceCents=Math.round(price*100);pkg.depositCents=Math.round(deposit*100);pkg.features=textField(form,'features').split('\n').map(x=>x.trim()).filter(Boolean).slice(0,12);if(!pkg.features.length)return err('Add at least one included service.');config.packages.push(pkg);
 }else if(section==='media'){
  for(const group of ['heroSlides','aboutSlides']){config[group]=[];for(let i=0;i<6;i++){const value=textField(form,group+'_'+i+'_src',1500);if(!value)continue;const url=safeUrl(value);if(!url)return err('Use an HTTPS image link or a site image path.');config[group].push({src:url,alt:textField(form,group+'_'+i+'_alt',250)||'DJ Chan'});}if(!config[group].length)return err('Keep at least one image in each gallery.');}
 }else return c.notFound();
 await c.env.DB.prepare('CREATE TABLE IF NOT EXISTS site_config (key TEXT PRIMARY KEY,value TEXT NOT NULL)').run();
 await c.env.DB.prepare('INSERT INTO site_config (key,value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind('site',JSON.stringify(config)).run();
 return c.redirect('/admin?tab='+(section==='package-new'?'packages':section==='calendar'?'events':section)+'&saved=1',303);
});
async function ensureInvoiceTables(db){
 await db.prepare("CREATE TABLE IF NOT EXISTS invoices (id TEXT PRIMARY KEY,token TEXT NOT NULL UNIQUE,number TEXT NOT NULL,client_name TEXT NOT NULL,client_email TEXT NOT NULL,event_date TEXT,venue TEXT,due_date TEXT NOT NULL,items TEXT NOT NULL,total_cents INTEGER NOT NULL,currency TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'draft',notes TEXT,created_at TEXT DEFAULT CURRENT_TIMESTAMP,stripe_session_id TEXT)").run();
 await db.prepare('CREATE TABLE IF NOT EXISTS invoice_payments (id TEXT PRIMARY KEY,invoice_id TEXT NOT NULL,amount_cents INTEGER NOT NULL,note TEXT,created_at TEXT DEFAULT CURRENT_TIMESTAMP)').run();
}
async function invoiceList(db,includeDeleted=false){await ensureInvoiceTables(db);return (await db.prepare('SELECT i.*, COALESCE((SELECT SUM(amount_cents) FROM invoice_payments p WHERE p.invoice_id=i.id),0) AS paid_cents FROM invoices i'+(includeDeleted?'':" WHERE i.status!='deleted'")+' ORDER BY created_at DESC').all()).results;}
async function getInvoice(db,id){return db.prepare('SELECT i.*, COALESCE((SELECT SUM(amount_cents) FROM invoice_payments p WHERE p.invoice_id=i.id),0) AS paid_cents FROM invoices i WHERE i.id=? OR i.token=?').bind(id,id).first();}
app.post('/admin/invoices',async c=>{
 if(!await isAdmin(c))return c.redirect('/admin',303);if(!validOrigin(c))return c.text('Invalid request origin',403);
 const form=await c.req.formData(),items=[];
 for(let i=0;i<6;i++){const description=textField(form,'description_'+i,300);if(!description)continue;const quantity=Number(form.get('quantity_'+i)),rate=Number(form.get('rate_'+i));if(!Number.isFinite(quantity)||!Number.isFinite(rate)||quantity<=0||rate<0||quantity>10000||rate>100000)return c.text('Invalid quantity or rate',400);items.push({description,quantity,rate:Math.round(rate*100)});}
 const total=items.reduce((sum,i)=>sum+Math.round(i.quantity*i.rate),0),name=textField(form,'client_name',200),email=textField(form,'client_email',254),due=textField(form,'due_date',10);
 if(!name||!/^\S+@\S+\.\S+$/.test(email)||!/^\d{4}-\d{2}-\d{2}$/.test(due)||!items.length||total<=0||total>10000000)return c.text('Complete the client, due date and at least one valid line item.',400);
 await ensureInvoiceTables(c.env.DB);
 const existingId=textField(form,'invoice_id',80);
 if(existingId){const old=await getInvoice(c.env.DB,existingId);if(!old||old.status!=='draft'||total<old.paid_cents||old.stripe_session_id)return c.text('Only drafts can be edited, and their total cannot be less than payments already received.',409);await c.env.DB.prepare('UPDATE invoices SET client_name=?,client_email=?,event_date=?,venue=?,due_date=?,items=?,total_cents=?,notes=? WHERE id=? AND status=\'draft\'').bind(name,email,textField(form,'event_date',10),textField(form,'venue',250),due,JSON.stringify(items),total,textField(form,'notes'),existingId).run();return c.redirect('/admin/invoices/'+existingId,303);}
 const id='inv_'+crypto.randomUUID().replaceAll('-',''),token=crypto.randomUUID().replaceAll('-','')+crypto.randomUUID().replaceAll('-',''),number='DJ-'+new Date().getUTCFullYear()+'-'+id.slice(-8).toUpperCase();
 await c.env.DB.prepare('INSERT INTO invoices (id,token,number,client_name,client_email,event_date,venue,due_date,items,total_cents,currency,notes) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)').bind(id,token,number,name,email,textField(form,'event_date',10),textField(form,'venue',250),due,JSON.stringify(items),total,'usd',textField(form,'notes')).run();
 return c.redirect('/admin/invoices/'+id,303);
});
app.get('/admin/invoices/:id',async c=>{
 if(!await isAdmin(c))return c.redirect('/admin',303);await ensureInvoiceTables(c.env.DB);const invoice=await getInvoice(c.env.DB,c.req.param('id'));if(!invoice)return c.notFound();const payments=(await c.env.DB.prepare('SELECT * FROM invoice_payments WHERE invoice_id=? ORDER BY created_at DESC').bind(invoice.id).all()).results;
 return c.html(jsxDEV(InvoiceView,{invoice,payments,admin:true,settings:c.get('siteConfig').settings,siteUrl:new URL(c.req.url).origin,email:c.get('siteConfig').settings.CONTACT_EMAIL,stripe:!!c.env.STRIPE_SECRET_KEY}));
});
app.post('/admin/invoices/:id/:action',async c=>{
 if(!await isAdmin(c))return c.redirect('/admin',303);if(!validOrigin(c))return c.text('Invalid request origin',403);await ensureInvoiceTables(c.env.DB);
 const inv=await getInvoice(c.env.DB,c.req.param('id'));if(!inv)return c.notFound();const action=c.req.param('action');
 if(action==='sent'){await c.env.DB.prepare("UPDATE invoices SET status='sent' WHERE id=? AND status='draft'").bind(inv.id).run();}
 else if(action==='void'){if(inv.paid_cents>0||inv.stripe_session_id)return c.text('An invoice with a payment or open Stripe session cannot be voided here.',409);await c.env.DB.prepare("UPDATE invoices SET status='void' WHERE id=?").bind(inv.id).run();}
 else if(action==='payment'){
  if(inv.stripe_session_id)return c.text('This invoice has an online payment session. Check its status in Stripe before recording an offline payment.',409);
  const form=await c.req.formData(),amount=Math.round(Number(form.get('amount'))*100),paymentId=textField(form,'payment_id',80);
  if(inv.status!=='sent'||!Number.isFinite(amount)||amount<=0||amount>inv.total_cents-inv.paid_cents||!/^manual_[a-f0-9-]{36}$/.test(paymentId))return c.text('Invalid payment amount or already settled invoice.',400);
  await c.env.DB.prepare("INSERT OR IGNORE INTO invoice_payments (id,invoice_id,amount_cents,note) SELECT ?,?,?,? WHERE ? <= (SELECT total_cents-COALESCE((SELECT SUM(amount_cents) FROM invoice_payments WHERE invoice_id=?),0) FROM invoices WHERE id=? AND status='sent')").bind(paymentId,inv.id,amount,textField(form,'note',250)||'Manual payment',amount,inv.id,inv.id).run();
 }else return c.notFound();return c.redirect('/admin/invoices/'+inv.id,303);
});
app.get('/invoice/:token',async c=>{
 c.header('Cache-Control','no-store');c.header('X-Robots-Tag','noindex, nofollow');c.header('Referrer-Policy','no-referrer');await ensureInvoiceTables(c.env.DB);const inv=await getInvoice(c.env.DB,c.req.param('token'));if(!inv||inv.token!==c.req.param('token')||(inv.status==='draft'||inv.status==='deleted'))return c.notFound();
 return c.html(jsxDEV(InvoiceView,{invoice:inv,admin:false,settings:c.get('siteConfig').settings,siteUrl:new URL(c.req.url).origin,email:c.get('siteConfig').settings.CONTACT_EMAIL,stripe:!!c.env.STRIPE_SECRET_KEY}));
});
app.post('/invoice/:token/pay',async c=>{
 await ensureInvoiceTables(c.env.DB);const inv=await getInvoice(c.env.DB,c.req.param('token'));if(!inv||inv.token!==c.req.param('token')||inv.status!=='sent')return c.notFound();if(!c.env.STRIPE_SECRET_KEY)return c.text('Online payment is not configured. Contact DJ Chan to arrange payment.',503);
 const amount=inv.total_cents-inv.paid_cents;if(amount<=0)return c.redirect('/invoice/'+inv.token,303);
 try{
 if(inv.stripe_session_id){const res=await fetch('https://api.stripe.com/v1/checkout/sessions/'+encodeURIComponent(inv.stripe_session_id),{headers:{Authorization:'Bearer '+c.env.STRIPE_SECRET_KEY}});if(!res.ok)return c.text('Could not check payment status. Please try again.',502);const old=await res.json();if(old.status==='open')return c.redirect(old.url,303);if(old.status==='complete')return c.text('Your payment is being confirmed. Please refresh this invoice shortly.');}
 const base=new URL(c.req.url).origin;const session=await createCheckoutSession({secretKey:c.env.STRIPE_SECRET_KEY,currency:inv.currency,amountCents:onlineTotal(amount),serviceAmountCents:amount,idempotencyKey:'invoice-'+inv.id+'-'+inv.paid_cents+'-'+(inv.stripe_session_id||'initial'),productName:'DJ Chan invoice '+inv.number,description:inv.event_date||'Event services',customerEmail:inv.client_email,bookingId:inv.id,successUrl:base+'/invoice/'+inv.token+'?payment=processing',cancelUrl:base+'/invoice/'+inv.token});await c.env.DB.prepare('UPDATE invoices SET stripe_session_id=? WHERE id=?').bind(session.id,inv.id).run();return c.redirect(session.url,303);}catch(e){console.error('Invoice checkout failed',e);return c.text('Could not start payment. Please try again or contact DJ Chan.',502);}
});
async function ensureEventPages(db){await db.prepare('CREATE TABLE IF NOT EXISTS event_pages (id TEXT PRIMARY KEY,slug TEXT NOT NULL UNIQUE,title TEXT NOT NULL,event_date TEXT NOT NULL,venue TEXT NOT NULL,description TEXT NOT NULL,image_url TEXT,ticket_url TEXT NOT NULL,published INTEGER NOT NULL DEFAULT 0)').run();}
app.post('/admin/event-pages',async c=>{
 if(!await isAdmin(c))return c.redirect('/admin',303);if(!validOrigin(c))return c.text('Invalid request origin',403);
 const f=await c.req.formData(),id=textField(f,'id',80)||'event_'+crypto.randomUUID(),slug=textField(f,'slug',100),title=textField(f,'title',200),date=textField(f,'event_date',10),venue=textField(f,'venue',250),description=textField(f,'description',5000),ticket=safeUrl(textField(f,'ticket_url',1500)),rawImage=textField(f,'image_url',1500),image=rawImage?safeUrl(rawImage):'';
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)||!title||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!venue||!description||!ticket?.startsWith('https:')||(rawImage&&!image))return c.text('Complete the event fields and use an HTTPS ticket URL and valid image URL.',400);
 await ensureEventPages(c.env.DB);
 try{await c.env.DB.prepare('INSERT INTO event_pages (id,slug,title,event_date,venue,description,image_url,ticket_url,published) VALUES (?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET slug=excluded.slug,title=excluded.title,event_date=excluded.event_date,venue=excluded.venue,description=excluded.description,image_url=excluded.image_url,ticket_url=excluded.ticket_url,published=excluded.published').bind(id,slug,title,date,venue,description,image,ticket,f.get('published')==='1'?1:0).run();}catch(e){if(String(e).includes('UNIQUE'))return c.text('That URL name is in use. Please choose another.',409);throw e;}
 return c.redirect('/admin?tab=eventpages&saved=1',303);
});
app.get('/events',async c=>{
 await ensureEventPages(c.env.DB);const events=(await c.env.DB.prepare("SELECT * FROM event_pages WHERE published=1 AND event_date>=? ORDER BY event_date ASC").bind(new Date().toISOString().slice(0,10)).all()).results,config=c.get('siteConfig');return c.html(jsxDEV(PublicEvents,{events,siteUrl:c.env.SITE_URL,email:config.settings.CONTACT_EMAIL,instagram:config.settings.INSTAGRAM_URL,tiktok:config.settings.TIKTOK_URL}));
});
app.get('/events/:slug',async c=>{
 await ensureEventPages(c.env.DB);const event=await c.env.DB.prepare('SELECT * FROM event_pages WHERE slug=? AND published=1').bind(c.req.param('slug')).first();if(!event)return c.notFound();const config=c.get('siteConfig');return c.html(jsxDEV(PublicEvents,{event,siteUrl:c.env.SITE_URL,email:config.settings.CONTACT_EMAIL,instagram:config.settings.INSTAGRAM_URL,tiktok:config.settings.TIKTOK_URL}));
});

app.get("/logo.svg", (c) => c.body("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><defs><linearGradient id=\"gold\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#f6e6b4\"/><stop offset=\".48\" stop-color=\"#d4af57\"/><stop offset=\"1\" stop-color=\"#a67c32\"/></linearGradient></defs><rect width=\"512\" height=\"512\" rx=\"64\" fill=\"#08090e\"/><rect x=\"22\" y=\"22\" width=\"468\" height=\"468\" rx=\"48\" fill=\"none\" stroke=\"url(#gold)\" stroke-width=\"3\"/><path d=\"M96 344h320\" stroke=\"url(#gold)\" stroke-width=\"2\"/><text x=\"256\" y=\"285\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"900\" font-size=\"208\" letter-spacing=\"-12\" fill=\"url(#gold)\">DJ</text><text x=\"260\" y=\"404\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"56\" letter-spacing=\"16\" fill=\"url(#gold)\">CHAN</text></svg>", 200, { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=3600" }));
var ADMIN_COOKIE = "dj_admin";
function sessionSecret(env2) {
  return env2.SESSION_SECRET || "dev-insecure-session-secret-change-me";
}
__name(sessionSecret, "sessionSecret");
function adminPassword(env2) {
  return env2.ADMIN_PASSWORD || "djchan-admin";
}
__name(adminPassword, "adminPassword");
async function isAdmin(c) {
  const val = await getSignedCookie(c, sessionSecret(c.env), ADMIN_COOKIE);
  return val === "ok";
}
__name(isAdmin, "isAdmin");
async function ensureEventForBooking(db, bookingId) {
  const b = await db.prepare(`SELECT * FROM bookings WHERE id=?`).bind(bookingId).first();
  if (!b) return;
  const existing = await db.prepare(`SELECT id FROM events WHERE booking_id=?`).bind(bookingId).first();
  if (existing) return;
  await db.prepare(
    `INSERT INTO events (id, title, event_date, venue, status, notes, booking_id)
       VALUES (?,?,?,?,'confirmed',?,?)`
  ).bind(
    "evt_" + crypto.randomUUID().replace(/-/g, "").slice(0, 18),
    `${b.service_name} \u2014 ${b.customer_name}`,
    b.event_date,
    b.venue,
    `${b.payment_type} \xB7 ${b.email}`,
    bookingId
  ).run();
}
__name(ensureEventForBooking, "ensureEventForBooking");
app.get("/", async (c) => {
  const e = { ...c.env, ...c.get("siteConfig").settings };
  return c.html(
    /* @__PURE__ */ jsxDEV(
      Landing,
      {
        siteUrl: e.SITE_URL,
        googleReviewUrl: e.GOOGLE_REVIEW_URL,
        reviews: await optionalRows(e.DB,"SELECT * FROM reviews WHERE published=1 ORDER BY review_date DESC"),
        contactEmail: e.CONTACT_EMAIL,
        config: c.get("siteConfig"),
        instagram: e.INSTAGRAM_URL,
        tiktok: e.TIKTOK_URL,
        currency: e.CURRENCY
      }
    )
  );
});
app.get("/book", (c) => {
  const e = { ...c.env, ...c.get("siteConfig").settings };
  return c.html(
    /* @__PURE__ */ jsxDEV(
      BookingPage,
      {
        siteUrl: e.SITE_URL,
        contactEmail: e.CONTACT_EMAIL,
        config: c.get("siteConfig"),
        instagram: e.INSTAGRAM_URL,
        tiktok: e.TIKTOK_URL,
        currency: e.CURRENCY,
        selectedServiceId: c.req.query("service")
      }
    )
  );
});
app.post("/book", async (c) => {
  const e = { ...c.env, ...c.get("siteConfig").settings };
  const form2 = await c.req.formData();
  const serviceId = String(form2.get("service_id") || "");
  const service = getService(serviceId, c.get("siteConfig").packages);
  const name = String(form2.get("customer_name") || "").trim();
  const email = String(form2.get("email") || "").trim();
  const phone = String(form2.get("phone") || "").trim() || null;
  const eventDate = isoDate(String(form2.get("event_date") || "")) || null;
  const venue = String(form2.get("venue") || "").trim() || null;
  const message = String(form2.get("message") || "").trim() || null;
  const paymentType = form2.get("payment_type") === "full" ? "full" : "deposit";
  const renderErr = /* @__PURE__ */ __name((msg) => c.html(
    /* @__PURE__ */ jsxDEV(
      BookingPage,
      {
        siteUrl: e.SITE_URL,
        contactEmail: e.CONTACT_EMAIL,
        config: c.get("siteConfig"),
        instagram: e.INSTAGRAM_URL,
        tiktok: e.TIKTOK_URL,
        currency: e.CURRENCY,
        selectedServiceId: serviceId,
        error: msg
      }
    ),
    400
  ), "renderErr");
  if (form2.get("event_date") && !eventDate) return renderErr("Use a valid event date in MM/DD/YYYY format.");
  if (!service) return renderErr("Please choose a valid package.");
  if (!name || !email) return renderErr("Name and email are required.");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return renderErr("Please enter a valid email address.");
  const amount = paymentType === "full" ? service.priceCents : service.depositCents;
  const id = "bk_" + crypto.randomUUID().replace(/-/g, "").slice(0, 20);
  await e.DB.prepare(
    `INSERT INTO bookings (id, service_id, service_name, customer_name, email, phone, event_date, venue, message, amount_cents, total_cents, payment_type, payment_status)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,'pending')`
  ).bind(
    id,
    service.id,
    service.name,
    name,
    email,
    phone,
    eventDate,
    venue,
    message,
    amount,
    service.priceCents,
    paymentType
  ).run();
  return c.redirect("/booking/"+id+"/payment",303);
});
app.get("/success", (c) => {
  const e = { ...c.env, ...c.get("siteConfig").settings };
  return c.html(
    /* @__PURE__ */ jsxDEV(
      ResultPage,
      {
        siteUrl: e.SITE_URL,
        contactEmail: e.CONTACT_EMAIL,
        config: c.get("siteConfig"),
        instagram: e.INSTAGRAM_URL,
        tiktok: e.TIKTOK_URL,
        ok: true,
        heading: "You're booked!",
        body: "Thank you. Your payment is being confirmed. Contact us if you need a receipt or have any questions."
      }
    )
  );
});
app.post("/webhook/stripe", async (c) => {
  const e = { ...c.env, ...c.get("siteConfig").settings };
  const sig = c.req.header("stripe-signature");
  const raw2 = await c.req.text();
  if (!e.STRIPE_WEBHOOK_SECRET || !sig) return c.text("Webhook not configured", 400);
  const valid = await verifyStripeSignature(raw2, sig, e.STRIPE_WEBHOOK_SECRET);
  if (!valid) return c.text("Invalid signature", 400);
  const event = JSON.parse(raw2);
  if (event.type === "checkout.session.completed") {
    const obj = event.data.object;
    const bookingId = obj?.metadata?.booking_id || obj?.client_reference_id;
    if (bookingId && bookingId.startsWith("inv_") && obj.payment_status === "paid") {
      await ensureInvoiceTables(e.DB);
      const inv = await e.DB.prepare("SELECT * FROM invoices WHERE id=? AND stripe_session_id=?").bind(bookingId,obj.id).first();
      const serviceAmount = obj.metadata?.service_amount_cents ? Number(obj.metadata.service_amount_cents) : obj.amount_total;
      if (inv && obj.currency === inv.currency && Number.isInteger(serviceAmount) && serviceAmount > 0 && (!obj.metadata?.service_amount_cents || obj.amount_total === onlineTotal(serviceAmount))) {
        await e.DB.prepare("INSERT OR IGNORE INTO invoice_payments (id,invoice_id,amount_cents,note) VALUES (?,?,?,?)").bind("stripe_"+obj.id,bookingId,serviceAmount,"Stripe payment (service amount)").run();
      }
    } else if (bookingId && obj.payment_status === "paid") {
      await e.DB.prepare(`UPDATE bookings SET payment_status='paid' WHERE id=?`).bind(bookingId).run();
      await ensureEventForBooking(e.DB, bookingId);
      await ensureInvoiceForPaidBooking(e.DB,bookingId);
    }
  }
  return c.json({ received: true });
});
app.get("/admin", async (c) => {
  const e = { ...c.env, ...c.get("siteConfig").settings };
  if (!await isAdmin(c)) return c.html(/* @__PURE__ */ jsxDEV(AdminLogin, { siteUrl: e.SITE_URL }));
  const bookings = (await e.DB.prepare(`SELECT * FROM bookings ORDER BY created_at DESC`).all()).results;
  const events = (await e.DB.prepare(`SELECT * FROM events ORDER BY event_date IS NULL, event_date ASC`).all()).results;
  const invoices = await invoiceList(e.DB);
  await ensureInvoiceTrash(e.DB);
  const trash=await optionalRows(e.DB,"SELECT i.id,i.number,i.client_name,t.deleted_at FROM invoice_trash t JOIN invoices i ON i.id=t.invoice_id WHERE i.status='deleted' ORDER BY t.deleted_at DESC");
  const totalInvoicePaid=Number((await e.DB.prepare('SELECT COALESCE(SUM(amount_cents),0) total FROM invoice_payments').first()).total);
  await ensureEventPages(e.DB);
  const eventPages=(await e.DB.prepare('SELECT * FROM event_pages ORDER BY event_date DESC').all()).results;
  await ensureExtras(e.DB);
  const uploads=await optionalRows(e.DB,'SELECT id,name,mime FROM uploads ORDER BY created_at DESC LIMIT 60'),gallery=await optionalRows(e.DB,'SELECT * FROM event_gallery ORDER BY event_date DESC'),reviews=await optionalRows(e.DB,'SELECT * FROM reviews ORDER BY review_date DESC'),ledger=await staffLedger(e.DB),calendar=['dashboard','events'].includes(c.req.query('tab')||'dashboard')?await calendarData(c,events,eventPages):null;
  return c.html(jsxDEV(AdminDashboard, { siteUrl:e.SITE_URL, currency:e.CURRENCY, bookings, events, invoices, trash, totalInvoicePaid, eventPages, uploads, gallery, reviews, ledger, calendar, config:c.get("siteConfig"), tab:c.req.query("tab") || "dashboard", saved:c.req.query("saved"), stripe:!!e.STRIPE_SECRET_KEY }));
});
app.post("/admin/login", async (c) => {
  const e = { ...c.env, ...c.get("siteConfig").settings };
  const form2 = await c.req.formData();
  const password = String(form2.get("password") || "");
  if (password !== adminPassword(e)) {
    return c.html(/* @__PURE__ */ jsxDEV(AdminLogin, { siteUrl: e.SITE_URL, error: "Incorrect password." }), 401);
  }
  await setSignedCookie(c, ADMIN_COOKIE, "ok", sessionSecret(e), {
    httpOnly: true,
    secure: e.SITE_URL.startsWith("https"),
    sameSite: "Lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });
  return c.redirect("/admin", 303);
});
app.post("/admin/logout", (c) => {
  deleteCookie(c, ADMIN_COOKIE, { path: "/" });
  return c.redirect("/admin", 303);
});
app.post("/admin/events", async (c) => {
  const e = { ...c.env, ...c.get("siteConfig").settings };
  if (!await isAdmin(c)) return c.redirect("/admin", 303);
  const form2 = await c.req.formData();
  const title3 = String(form2.get("title") || "").trim();
  if (!title3) return c.redirect("/admin", 303);
  await e.DB.prepare(
    `INSERT INTO events (id, title, event_date, venue, status, notes) VALUES (?,?,?,?,?,?)`
  ).bind(
    "evt_" + crypto.randomUUID().replace(/-/g, "").slice(0, 18),
    title3,
    isoDate(String(form2.get("event_date") || "")) || null,
    String(form2.get("venue") || "").trim() || null,
    String(form2.get("status") || "confirmed"),
    String(form2.get("notes") || "").trim() || null
  ).run();
  return c.redirect("/admin", 303);
});
app.post("/admin/events/:id/delete", async (c) => {
  const e = { ...c.env, ...c.get("siteConfig").settings };
  if (!await isAdmin(c)) return c.redirect("/admin", 303);
  await e.DB.prepare(`DELETE FROM events WHERE id=?`).bind(c.req.param("id")).run();
  return c.redirect("/admin", 303);
});
app.post("/admin/bookings/:id/paid", async (c) => {
  const e = { ...c.env, ...c.get("siteConfig").settings };
  if (!await isAdmin(c)) return c.redirect("/admin", 303);
  const id = c.req.param("id");
  await e.DB.prepare(`UPDATE bookings SET payment_status='paid' WHERE id=?`).bind(id).run();
  await ensureEventForBooking(e.DB, id);
  const invoiceId=await ensureInvoiceForPaidBooking(e.DB,id);
  return c.redirect(invoiceId?"/admin/invoices/"+invoiceId:"/admin?tab=bookings",303);
});
app.post("/admin/bookings/:id/delete", async (c) => {
  const e = { ...c.env, ...c.get("siteConfig").settings };
  if (!await isAdmin(c)) return c.redirect("/admin", 303);
  const id = c.req.param("id");
  await e.DB.prepare(`DELETE FROM events WHERE booking_id=?`).bind(id).run();
  await e.DB.prepare(`DELETE FROM bookings WHERE id=?`).bind(id).run();
  return c.redirect("/admin", 303);
});
app.get(
  "/robots.txt",
  (c) => c.text(`User-agent: *
Allow: /
Disallow: /admin
Sitemap: ${c.env.SITE_URL.replace(/\/$/, "")}/sitemap.xml
`)
);
app.get("/sitemap.xml", (c) => {
  const base = c.env.SITE_URL.replace(/\/$/, "");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${base}/</loc><priority>1.0</priority></url>
  <url><loc>${base}/book</loc><priority>0.8</priority></url>
</urlset>`;
  return c.body(xml, 200, { "Content-Type": "application/xml" });
});
var index_default = app;
export {
  index_default as default
};
//# sourceMappingURL=index.js.map





