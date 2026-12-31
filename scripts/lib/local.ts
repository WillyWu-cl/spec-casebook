// Whether a request comes from the computer running the page: loopback, or one of this computer's own network
// addresses (the page opened through its LAN address on the same Mac, e.g. when another server holds the port on
// 127.0.0.1; user, 2026-11-04). Saving no longer depends on it (user, 2026-12-29: 「save should be made to work on any
// computer like the pm question save, same for other buttons」): it now decides what the owner alone may do (delete
// any To do comment, hand over a run plan, skip the passcode) and whose name a write is recorded under.
import { networkInterfaces } from 'node:os';

const plain = (a: string) => a.replace(/^::ffff:/, '');

export function isLocal(addr = ''): boolean {
  const a = plain(addr);
  if (a === '127.0.0.1' || a === '::1') return true;
  return Object.values(networkInterfaces()).some(list => (list ?? []).some(i => plain(i.address) === a));
}

// A request a page of another site made this computer's browser send (2026-12-28). 「This computer」 is decided by
// address alone, so a page open in the same browser could write as the owner with a plain cross-site POST. A browser
// says where a request comes from: Sec-Fetch-Site (only to localhost and https addresses) and, on every POST, Origin.
// A request is refused when Sec-Fetch-Site names anything but this same address, or when Origin names a host other
// than the one asked (the Host header). Requests with neither (curl, a script, an agent, another server) pass as
// before. Every server checks it on any request that is not a GET or HEAD; pages.ts drops Origin from what it passes
// on to a page's own server, whose Host is its loopback port.
type Asked = { headers: Record<string, string | string[] | undefined> };
export function crossSite(req: Asked): boolean {
  const h = req.headers, site = String(h['sec-fetch-site'] ?? '').toLowerCase(), origin = String(h.origin ?? '');
  if (site === 'same-origin') return false;
  if (site && site !== 'none') return true;
  if (!origin) return false;
  try { return new URL(origin).host.toLowerCase() !== String(h.host ?? '').toLowerCase(); } catch { return true; }   // 「null」: a sandboxed or file page
}
/** whether a body is sent as JSON: a form on another site cannot send that type without the browser asking first */
export const sentAsJson = (req: Asked) => /^application\/json\b/i.test(String(req.headers['content-type']));

// Whether the asker is at this computer (2026-12-29). A request may say it is not (REMOTE: 1): pages.ts sets that on
// what it passes to a page's own server for a reader on another computer, since that server sees every request as
// loopback, and a request that names itself remote only gives rights up, so anyone may send it (the tests do).
export const REMOTE = 'x-spec-agent-v2-remote';
export const atThisComputer = (req: Asked & { socket: { remoteAddress?: string } }) => isLocal(req.socket.remoteAddress) && !req.headers[REMOTE];
/** The name a write is recorded under: the one the reader typed, else who it plainly was not (never the owner by default). */
export const writerName = (typed: unknown, here: boolean, owner = '') => String(typed ?? '').replace(/\s+/g, ' ').trim().slice(0, 60) || (here ? owner : 'someone on another computer');
