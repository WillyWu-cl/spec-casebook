// On Windows, every child process the scripts start (node, adb, git, rsync, powershell…) opens no console window
// (user, 2026-12-22: node / adb / cmd windows kept flashing up during a run and got in the way of using the
// computer). Imported first by every script that uses node:child_process; elsewhere it does nothing. It sets
// `windowsHide: true` as the default of spawn, spawnSync, exec, execSync, execFile, execFileSync and fork; a call
// that passes `windowsHide: false` keeps its window. Calls already written with windowsHide are unchanged.
import { createRequire, syncBuiltinESMExports } from 'node:module';

const MARK = Symbol.for('spec-agent-v2.hide-windows');

if (process.platform === 'win32') {
  const cp = createRequire(import.meta.url)('node:child_process') as Record<string | symbol, any>;
  if (!cp[MARK]) {
    cp[MARK] = true;
    const optionsFirst = new Set(['exec', 'execSync']); // (command, options?, callback?)
    for (const name of ['spawn', 'spawnSync', 'exec', 'execSync', 'execFile', 'execFileSync', 'fork']) {
      const orig = cp[name];
      if (typeof orig !== 'function') continue;
      const wrapped = function (this: unknown, ...a: unknown[]) {
        const i = a.findIndex((x, k) => k > 0 && x !== null && typeof x === 'object' && !Array.isArray(x));
        if (i > 0) a[i] = { windowsHide: true, ...(a[i] as object) };
        else a.splice(optionsFirst.has(name) || !Array.isArray(a[1]) ? 1 : 2, 0, { windowsHide: true });
        return orig.apply(this, a);
      };
      for (const key of Reflect.ownKeys(orig)) {
        if (key === 'length' || key === 'name' || key === 'prototype') continue;
        try { Object.defineProperty(wrapped, key, Object.getOwnPropertyDescriptor(orig, key)!); } catch {}
      }
      cp[name] = wrapped;
    }
    syncBuiltinESMExports();
  }
}
