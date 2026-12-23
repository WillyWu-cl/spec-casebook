# Push run helper (push-notification skill): from a `dumpsys notification --noredact` dump, keep the newest
# notification record of the package and print its title and text. The record id is the app's own counter, not the
# MSR nid. Usage: python read_push.py <dump.txt> <package> <out.txt>
import io, re, sys
dump, pkg, out = sys.argv[1:4]
t = io.open(dump, encoding='utf-8', errors='replace').read()
best = None
for m in re.finditer(r'NotificationRecord\([^:]+: pkg=' + re.escape(pkg) + r' user=UserHandle\{0\} id=(\d+) ', t):
    b = t[m.start():]; b = b[:b.index('mPackageVisibility')]
    when = int(re.search(r'when=(\d+)', b).group(1))
    if not best or when > best[0]: best = (when, m.group(1), b)
if not best: print('NOT FOUND'); sys.exit(1)
io.open(out, 'w', encoding='utf-8').write(best[2])
print('id=' + best[1], 'when=' + str(best[0]))
for f in ['android.title', 'android.bigText']:
    m = re.search(f + r'=String \((.*)\)\n', best[2]); print(m.group(1) if m else f + ' missing')
print('actions' if 'actions=' in best[2] else 'no actions')
