// The Kanban roadmap reader (lib/roadmap.ts): iOS and Android kept apart (user, 2026-12-03).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseRoadmap } from '../lib/roadmap.ts';

const csv = [
  'GM date,OS,Version,Pri.,Category,Description',
  '01/13/27,iOS,17.2,,,',
  ',,,,Feature,iOS item A',
  ',iOS,,,,',                       // an iOS block not scheduled yet
  ',,,,Feature,iOS backlog item',
  '02/24/27,And,17.2,,,',
  ',,,,Feature,Android item B',
  ',iOS,,,,',                       // the same block again, inside the Android release
  ',,,,Feature,iOS item under Android',
  '02/10/27,iOS,17.1,,,',
  ',,,,Feature,iOS item C',
  '07/28/27,iOS,17.1,,,',            // a placeholder row of the same version, no items
  '03/01/27,And,17.3,,,',
  ',iOS/Android,,,Feature,Both OS item',
  ',iOS,,,MX,iOS-only item',
  ',,,,,Pool',
  ',,,,Feature,Pool item',
].join('\n');

test('iOS blocks and items never land in an Android release', () => {
  const rels = parseRoadmap(csv, ['Pool']);
  const get = (p: string, v: string) => rels.find(r => r.platform === p && r.version === v)!;
  assert.deepEqual(get('android', '17.2.0').items.map(i => i.title), ['Android item B']);
  assert.deepEqual(get('ios', '17.2.0').items.map(i => i.title), ['iOS item A']);
  assert.deepEqual(get('android', '17.3.0').items.map(i => i.title), ['Both OS item']);
});

test('a version listed again with no items keeps its GM date', () => {
  const r = parseRoadmap(csv, ['Pool']).find(x => x.platform === 'ios' && x.version === '17.1.0')!;
  assert.equal(r.gm, '2027-02-10');
  assert.deepEqual(r.items.map(i => i.title), ['iOS item C']);
});

// A title the sheet rewrote is still found (user, 2026-12-09), but only when one item alone fits.
import { findItem } from '../lib/roadmap.ts';
const rel = (version: string, gm: string, ...titles: string[]) => ({ platform: 'android', version, gm, items: titles.map(title => ({ category: 'Feature', title })) });

test('an item the sheet renamed is followed', () => {
  const rels = [rel('20.20.0', '2027-01-13', 'Swipe Collage: support Custom & Cutout when adding image', 'Swipe Collage: support animated thumbnails'),
    rel('20.19.0', '2026-11-25', 'Swipe Collage: support Adjustment & Filter in canvas')];
  assert.equal(findItem('Swipe Collage supports Custom & Cutout', rels, '20.20.0')?.item.title, 'Swipe Collage: support Custom & Cutout when adding image');
});

test('a renamed item is not guessed when two items fit, nor from two shared words', () => {
  const rels = [rel('20.19.0', '2027-04-14', 'Batch editing: AI enhance, crop & rotate, adjustments', 'Batch Editing: AI Enhance, Crop/Rotate, Adjustments, Text, Filter, Backgound, Stickers')];
  assert.equal(findItem('Batch Editing Phase 1: AI enhance, crop & rotate, adjustments', rels, ''), null);
  assert.equal(findItem('Swipe Collage supports video', [rel('20.23.0', '2027-05-12', 'Swipe Collage: support animated thumbnails')], ''), null);
});

// The other Kanbans (user, 2026-12-29): desktop and web products keep their roadmap in tabs laid out in their own ways,
// and one product is read from several tabs, each giving only its own platforms.
import { after } from 'node:test';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { readSources, sourcesOf, updateRoadmap, versionOf, type RoadmapSource } from '../lib/roadmap.ts';
const of = (rels: ReturnType<typeof parseRoadmap>, p: string, v: string) => rels.find(r => r.platform === p && r.version === v);
const titles = (r?: { items: { title: string }[] }) => r?.items.map(i => i.title);

test('a version is read beside its month, padded to three parts, a fourth part kept', () => {
  assert.equal(versionOf('Jul. (25.0.7)'), '25.0.7');
  assert.equal(versionOf('Jan. (25.1)'), '25.1.0');
  assert.equal(versionOf('Dec.(24.0.12)'), '24.0.12');
  assert.equal(versionOf('22.0.11 (Nov.)'), '22.0.11');
  assert.equal(versionOf('Oct. (25.0.10.4)'), '25.0.10.4');
  assert.equal(versionOf('v5.12'), '5.12.0');
  assert.equal(versionOf('8.26'), '8.26.0');
  for (const none of ['Aug.', '-', '', 'v3.9.x', '15', '15 GM2', 'Hotfix', 'RD: 2', 'Q4~', 'XXS']) assert.equal(versionOf(none), '', none);
});

const desktop = [
  'FCS Date,GM Date,Alpha Date,OS,Version,Pri.,Category,Description,Note',
  '11/26/26,11/24/26,10/16/26,PC,Nov. (25.0.11),,,,',
  ',,,,,1,Feature,Item one,',
  ',,,,,2,UX,Item two,kept out',
  '12/11/26,12/11/26,,PC,-,,,,',                 // a dated row with no version: left out with its item
  ',,,,,2,GAI,Model update with no build,',
  '12/20/26,-,,PC,Dec. (25.0.11.4),,,,',          // no GM day: the FCS day, and it says so
  ',,,,,2,GAI,Patch item,',
  '01/06/27,01/04/27,12/15/26,PC,Jan. (25.1),,,,',
  'CNY:2/4~2/10,,,,,1,Feature,Item with a note where the date goes,',
  'TBD,TBD,TBD,PC,Q4~,,,,',                       // not a release: the scheduled part ends
  ',,,,,2,Feature,Not scheduled item,',
  '02/11/27,02/02/27,,PC,Feb. (25.2),,,,',
  ',,,,,2,Feature,Item three,',
  ',,,,,,,這是分隔線 ----> Schedule not arranged for features below this line,',
  ',,,,,3,Feature,Below the line,',
].join('\n');

test('a desktop tab: month beside the version, GM else FCS, rows without a version left out, labels end the schedule', () => {
  const rels = parseRoadmap(desktop, ['這是分隔線*']);
  assert.deepEqual(rels.map(r => `${r.platform} ${r.version} ${r.gm}${r.gm_from ? ' ' + r.gm_from : ''}`),
    ['pc 25.0.11 2026-11-24', 'pc 25.0.11.4 2026-12-20 fcs', 'pc 25.1.0 2027-01-04', 'pc 25.2.0 2027-02-02']);
  assert.deepEqual(titles(of(rels, 'pc', '25.0.11')), ['Item one', 'Item two']);
  assert.deepEqual(titles(of(rels, 'pc', '25.1.0')), ['Item with a note where the date goes']);
  assert.deepEqual(titles(of(rels, 'pc', '25.2.0')), ['Item three']);
  assert.deepEqual(of(rels, 'pc', '25.0.11')!.items[0], { priority: '1', category: 'Feature', title: 'Item one' });
});

test('a tab with no OS column gives every release to each of its platforms, and needs them named', () => {
  const noOs = desktop.split('\n').map(l => { const c = l.split(','); c.splice(3, 1); return c.join(','); }).join('\n');
  const rels = parseRoadmap(noOs, ['這是分隔線*'], { platforms: ['pc', 'mac'] });
  assert.deepEqual(rels.map(r => `${r.platform} ${r.version}`), ['mac 25.0.11', 'mac 25.0.11.4', 'mac 25.1.0', 'mac 25.2.0', 'pc 25.0.11', 'pc 25.0.11.4', 'pc 25.1.0', 'pc 25.2.0']);
  assert.deepEqual(titles(of(rels, 'mac', '25.0.11')), titles(of(rels, 'pc', '25.0.11')));
  assert.notEqual(of(rels, 'mac', '25.0.11')!.items[0], of(rels, 'pc', '25.0.11')!.items[0]);   // each platform its own rows
  assert.deepEqual(titles(of(rels, 'pc', '25.1.0')), ['Item with a note where the date goes']);   // the 「TBD … Q4~」 row still ends it
  assert.throws(() => parseRoadmap(noOs), /lacks a column/);
});

const repeated = [
  'FCS Date,GM Date,RC Date,OS,Version,Category,Description',
  '8/6/26,7/31/26,7/24/26,PC,18.0.8,OEM,First build item',       // the release row carries its first item
  '8/31/26,8/27/26,8/20/26,PC,18.0.8,Feature,Second listing item',  // the version again, later: one release, the later day
  ',,,PC,18.0.8,UI/UX,Under it',
  '5/4/27,4/30/27,4/27/27,PC,18.5,Feature,PC item A',
  ',,,PC,18.5,Feature,PC item B',
  '2024/3/7,,,Mac,17.1,Feature,Old Mac item',                       // a day written year first, in the FCS column only
  '8/4/27,8/2/27,7/28/27,Mac,18.8,Feature,Mac item A',
  ',,,Mac,18.8,Feature,Mac item B',
  ',,,PC,18.5,Feature,PC item listed at the end',                   // its own OS and version: to PC 18.5, not Mac 18.8
  ',,,PC,19.9,Feature,PC item of a release never listed',           // no such release: not the Mac one above it
].join('\n');

test('a tab that repeats OS and version on every row: the release row is an item, an item goes to its own release', () => {
  const rels = parseRoadmap(repeated);
  assert.deepEqual(rels.map(r => `${r.platform} ${r.version} ${r.gm}${r.gm_from ? ' ' + r.gm_from : ''}`),
    ['mac 17.1.0 2024-03-07 fcs', 'mac 18.8.0 2027-08-02', 'pc 18.0.8 2026-08-27', 'pc 18.5.0 2027-04-30']);
  assert.deepEqual(titles(of(rels, 'pc', '18.0.8')), ['First build item', 'Second listing item', 'Under it']);
  assert.deepEqual(titles(of(rels, 'pc', '18.5.0')), ['PC item A', 'PC item B', 'PC item listed at the end']);
  assert.deepEqual(titles(of(rels, 'mac', '18.8.0')), ['Mac item A', 'Mac item B']);
});

const web = [
  ',"Ver.\nEffort",Alpha,GM,FCS,Category,Features/Tasks,Note,Owner',   // the head breaks its line, as the sheet's does
  'Dec,v5.12,2026/12/14,2026/12/28,2026/12/30,,Ann: 2L1M | Bo: 3L,,',   // the release row's note is not an item
  ',S,,,Ann,UX,Web item one,,Ann',
  'P2,XS,engine: M,,Bo,VOL,Web item two,,Bo',
  ',,,,,,(Reserved for the other product),,',
  ',,,2026/12/10,2026/12/10,,,,',                 // a drop with no version: left out with its item
  ',-,,,Ann,MX,Server-side change,,',
  ',5.12.1,,,2027/01/05,POL,Patch item on its own row,,',          // no GM day: its FCS day
  'Jan,v5.12.x,,2027/01/15,2027/01/15,,,,',
  ',S,,,Bo,UX,Item of a row that is no version,,',
  'Jan,v6.1,2027/01/12,2027/01/26,2027/01/28,,,,',
  ',M,,,Ann,Agent,Web item three,,',
  '2027,,,,,,,,',                                  // a label alone in the unnamed first column
  ',S,,,Ann,UX,Pool item,,',
].join('\n');

test('a web tab: year-first days, 「Ver. Effort」 and 「Features/Tasks」, a label in the first column ends the schedule', () => {
  const rels = parseRoadmap(web, [], { platforms: ['pc'] });
  assert.deepEqual(rels.map(r => `${r.version} ${r.gm}${r.gm_from ? ' ' + r.gm_from : ''}`), ['5.12.0 2026-12-28', '5.12.1 2027-01-05 fcs', '6.1.0 2027-01-26']);
  assert.deepEqual(titles(of(rels, 'pc', '5.12.0')), ['Web item one', 'Web item two']);
  assert.deepEqual(of(rels, 'pc', '5.12.0')!.items[1], { category: 'VOL', title: 'Web item two' });   // the first column's flag is not read
  assert.deepEqual(titles(of(rels, 'pc', '5.12.1')), ['Patch item on its own row']);
  assert.deepEqual(titles(of(rels, 'pc', '6.1.0')), ['Web item three']);
});

const fcsOnly = [
  'FCS Date,Version,Type,Pr.,Description,SPEC',
  '12/24/26,8.26,,,,',
  ',,UX,P1,App item one,V',
  ',8.25,AI,P2,App item with an older version in its own cell,V',   // no OS column: its place decides
  '1/21/27,8.27,,,,12/17',
  ',,Feature,P1,App item two,',
  '4/1/27,8.29,UX,P3,App item on the release row,',
  '5/20/27,8.29,,,,',                              // the version again, later
  ',,AI,P1,App item three,',
  '2027 Q3,,,,,',                                  // a label where the date goes
  ',,UX,P1,Not scheduled,',
  'Backlog,,,,,',
  ',,UX,P2,Backlog item,',
].join('\n');

test('a tab with FCS days only: every release says its day is the FCS day; 「P1」 is priority 1', () => {
  const rels = parseRoadmap(fcsOnly, [], { platforms: ['pc'] });
  assert.deepEqual(rels.map(r => `${r.version} ${r.gm} ${r.gm_from}`), ['8.26.0 2026-12-24 fcs', '8.27.0 2027-01-21 fcs', '8.29.0 2027-05-20 fcs']);
  assert.deepEqual(of(rels, 'pc', '8.26.0')!.items, [{ priority: '1', category: 'UX', title: 'App item one' }, { priority: '2', category: 'AI', title: 'App item with an older version in its own cell' }]);
  assert.deepEqual(titles(of(rels, 'pc', '8.27.0')), ['App item two']);
  assert.deepEqual(titles(of(rels, 'pc', '8.29.0')), ['App item on the release row', 'App item three']);
});

test('the first sheet reads as before beside the new rules', () => {
  const rels = parseRoadmap(csv, ['Pool'], { platforms: ['pc'] });   // an OS column: the platforms named for the tab are not used
  assert.deepEqual(rels.map(r => `${r.platform} ${r.version} ${r.gm} ${r.items.length}`),
    ['android 17.2.0 2027-02-24 1', 'android 17.3.0 2027-03-01 1', 'ios 17.2.0 2027-01-13 1', 'ios 17.1.0 2027-02-10 1']);
  assert.ok(rels.every(r => !r.gm_from));
});

const tab = (name: string, platforms?: string[], more = {}) => ({ sheet_id: 'sheet-' + name, tab: name, gid: '0', ...(platforms ? { platforms } : {}), ...more });

test('each tab gives its own platforms: the first tab the ones no other names', () => {
  const plat = (cfg: any) => sourcesOf(cfg).map(s => `${s.tab}: ${s.platforms.join(' ')}`);
  assert.deepEqual(plat(tab('mobile')), ['mobile: ios android pc mac']);
  assert.deepEqual(plat({ ...tab('mobile'), sources: [tab('pc', ['pc']), tab('mac', ['mac'])] }), ['mobile: ios android', 'pc: pc', 'mac: mac']);
  assert.deepEqual(plat({ ...tab('web', ['pc', 'mac']) }), ['web: pc mac']);
  // a platform belongs to the first tab that names it; a tab left with none, or with no sheet, tab id or platform, is left out
  assert.deepEqual(plat({ ...tab('mobile', ['ios', 'android', 'pc']), sources: [tab('desk', ['pc', 'mac']), tab('twice', ['pc']), { tab: 'no sheet', platforms: ['mac'] }, tab('none'), tab('odd', ['web'])] }),
    ['mobile: ios android pc', 'desk: mac']);
  assert.deepEqual(sourcesOf(null), []);
  assert.deepEqual(sourcesOf({ sheet_id: 'x', tab: 't' } as any), []);
  assert.equal(sourcesOf({ ...tab('a'), gid: '0', stop: ['Pool'] })[0].stop![0], 'Pool');
});

const SOURCES: RoadmapSource[] = [{ ...tab('mobile'), platforms: ['ios', 'android'], stop: ['Pool'] }, { ...tab('desk'), platforms: ['pc', 'mac'] }, { ...tab('app'), platforms: ['pc'] }];
const sheets: Record<string, string> = { mobile: csv, desk: repeated, app: fcsOnly };

test('a tab that cannot be read, or gives no release, is named and leaves the others read', async () => {
  const all = await readSources(SOURCES.slice(0, 2), async s => sheets[s.tab]);
  assert.deepEqual([...all.got].sort(), ['android', 'ios', 'mac', 'pc']);
  assert.equal(all.errors.length, 0);
  assert.ok(all.rels.some(r => r.platform === 'pc' && r.version === '18.5.0') && all.rels.some(r => r.platform === 'ios' && r.version === '17.2.0'));
  const part = await readSources(SOURCES.slice(0, 2), async s => { if (s.tab === 'desk') throw new Error('HTTP 500'); return sheets[s.tab]; });
  assert.deepEqual(part.errors, [{ tab: 'desk', platforms: ['pc', 'mac'], error: 'HTTP 500' }]);
  assert.deepEqual([...part.got].sort(), ['android', 'ios']);
  // a tab whose rows are all another platform's gives nothing for its own: not read, so nothing stored is emptied
  const none = await readSources([{ ...tab('app'), platforms: ['mac'] }], async () => csv);
  assert.match(none.errors[0].error, /no release/);
  assert.equal(none.got.size, 0);
  // a tab gives only the platforms it names, whatever its rows say
  const own = await readSources([{ ...tab('desk'), platforms: ['mac'] }], async () => repeated);
  assert.deepEqual([...new Set(own.rels.map(r => r.platform))], ['mac']);
});

// updateRoadmap on a product of its own, library/zzroadmap/ (removed afterwards): three tabs, one of them failing.
const ZZ = join(import.meta.dirname, '..', '..', 'library', 'zzroadmap');
after(() => rmSync(ZZ, { recursive: true, force: true }));

test('several tabs make one releases.json; a failed tab keeps what was stored for its platforms', async () => {
  rmSync(ZZ, { recursive: true, force: true }); mkdirSync(ZZ, { recursive: true });
  writeFileSync(join(ZZ, 'product.json'), JSON.stringify({ name: 'Roadmap test', roadmap: { ...tab('mobile'), stop: ['Pool'], sources: [tab('desk', ['mac']), tab('app', ['pc'])] } }));
  const stored = () => JSON.parse(readFileSync(join(ZZ, 'releases.json'), 'utf8'));
  const first = await updateRoadmap('zzroadmap', { read: async s => sheets[s.tab] });
  assert.deepEqual(first.errors, []);
  assert.equal(first.changed, true);
  assert.deepEqual([...new Set(stored().releases.map((r: any) => r.platform))], ['android', 'ios', 'mac', 'pc']);
  assert.deepEqual(stored().sources.map((s: any) => `${s.tab}: ${s.platforms.join(' ')}`), ['mobile: ios android', 'desk: mac', 'app: pc']);
  assert.ok(stored().releases.filter((r: any) => r.platform === 'pc').every((r: any) => r.gm_from === 'fcs'));
  assert.ok(stored().releases.filter((r: any) => r.platform === 'mac').every((r: any) => /^18\./.test(r.version)), 'the Mac rows come from the tab that gives Mac, not from PC rows in it');
  // the PC tab fails and the Mac tab moved a day: PC stays as stored, Mac and the mobile rows are as just read
  const before = stored().releases.filter((r: any) => r.platform === 'pc');
  const second = await updateRoadmap('zzroadmap', { read: async s => { if (s.tab === 'app') throw new Error('a sign-in page came back'); return s.tab === 'desk' ? sheets.desk.replace('8/2/27', '8/9/27') : sheets[s.tab]; } });
  assert.deepEqual(second.errors, [{ tab: 'app', platforms: ['pc'], error: 'a sign-in page came back' }]);
  assert.deepEqual(second.removed, []);
  assert.deepEqual(second.moved, ['mac 18.8.0: GM 2027-08-02 → 2027-08-09']);
  assert.deepEqual(stored().releases.filter((r: any) => r.platform === 'pc'), before);
  assert.equal(second.failed, false);
  // a dry run writes nothing
  const third = await updateRoadmap('zzroadmap', { dry: true, read: async s => s.tab === 'desk' ? sheets.desk : sheets[s.tab] });
  assert.equal(third.changed, true);
  assert.equal(stored().releases.find((r: any) => r.platform === 'mac' && r.version === '18.8.0').gm, '2027-08-09');
  // nothing read at all: said as that, and every row stays
  const all = stored().releases, fourth = await updateRoadmap('zzroadmap', { read: async () => { throw new Error('HTTP 500'); } });
  assert.equal(fourth.failed, true);
  assert.equal(fourth.errors.length, 3);
  assert.deepEqual(stored().releases, all);
});

test('a tab that still gives one of its platforms and no longer the other keeps the other as stored, and says so', async () => {
  rmSync(ZZ, { recursive: true, force: true }); mkdirSync(ZZ, { recursive: true });
  writeFileSync(join(ZZ, 'product.json'), JSON.stringify({ name: 'Roadmap test', roadmap: tab('desk', ['pc', 'mac']) }));
  const stored = () => JSON.parse(readFileSync(join(ZZ, 'releases.json'), 'utf8')).releases as any[];
  await updateRoadmap('zzroadmap', { read: async () => repeated });
  const mac = stored().filter(r => r.platform === 'mac');
  assert.ok(mac.length > 0);
  // the Mac rows lose their OS (moved to a tab of their own, say) and a PC day moves
  const pcOnly = repeated.split('\n').map(l => l.replace(',Mac,', ',,')).join('\n').replace('4/30/27', '5/3/27');
  const r = await updateRoadmap('zzroadmap', { read: async () => pcOnly });
  assert.deepEqual(r.errors, [{ tab: 'desk', platforms: ['mac'], error: 'no release of mac in the tab any more' }]);
  assert.deepEqual(r.removed, []);
  assert.equal(r.failed, false);
  assert.deepEqual(stored().filter(x => x.platform === 'mac'), mac);
  assert.equal(stored().find(x => x.platform === 'pc' && x.version === '18.5.0').gm, '2027-05-03');
  // a platform a tab names and never gave has nothing stored: no error, it is simply not there
  rmSync(join(ZZ, 'releases.json'));
  assert.deepEqual((await updateRoadmap('zzroadmap', { read: async () => pcOnly })).errors, []);
  assert.deepEqual([...new Set(stored().map(x => x.platform))], ['pc']);
});

// What the last review found (2026-12-29): each is a sheet one edit away from today's.
test('a dated row with no OS in a tab with an OS column is a block of its own, not the release above', () => {
  const rels = parseRoadmap(['FCS Date,GM Date,OS,Version,Pri.,Category,Description',
    '10/06/26,10/05/26,PC,Oct. (25.0.10),,,', ',,,,1,Feature,Release item',
    '10/21/26,10/21/26,,,,,', ',,,,2,GAI,Server-side update',          // a date, no OS, no version: left out with its item
    '11/26/26,11/24/26,PC,Nov. (25.0.11),,,', ',11/30/26,,,1,Feature,Item with a day of its own'].join('\n'));   // an item row may hold a date
  assert.deepEqual(titles(of(rels, 'pc', '25.0.10')), ['Release item']);
  assert.deepEqual(titles(of(rels, 'pc', '25.0.11')), ['Item with a day of its own']);
});

test('an item naming its own OS and version goes to that release or nowhere', () => {
  const rels = parseRoadmap(['FCS Date,GM Date,OS,Version,Category,Description',
    '1/12/27,1/8/27,PC,18.1,UI/UX,Item of 18.1',
    'TBD,TBD,PC,18.2,Feature,First item of a release with no date yet',   // not a release row
    ',,PC,18.2,Feature,Second item of it'].join('\n'));
  assert.deepEqual(rels.map(r => r.version), ['18.1.0']);
  assert.deepEqual(titles(of(rels, 'pc', '18.1.0')), ['Item of 18.1']);
});

test('a half-filled item row is not a label: the release goes on after it', () => {
  const rels = parseRoadmap([',Ver. Effort,Alpha,GM,FCS,Category,Features/Tasks', 'Jan,v6.1,,2027/01/26,2027/01/28,,',
    ',S,,,Ann,UX,Before', ',S,,,Bo,Agent,', ',S,,,Ann,UX,After', ',,,,Server,,', ',S,,,Ann,UX,Past a note where the date goes'].join('\n'), [], { platforms: ['pc'] });
  assert.deepEqual(titles(of(rels, 'pc', '6.1.0')), ['Before', 'After']);
});

test('a stop label is the whole cell unless it is written with a closing *', () => {
  const sheet = (label: string) => ['GM date,OS,Version,Pri.,Category,Description', '01/13/27,iOS,17.2,,,', ',,,,Feature,One', `,,,,,${label}`, ',,,,Feature,Two'].join('\n');
  const n = (label: string, stop: string[]) => parseRoadmap(sheet(label), stop)[0].items.length;
  assert.equal(n('TBD', ['TBD']), 1);
  assert.equal(n('TBD: owner to confirm the two below', ['TBD']), 2);   // a title that starts with the word is no label
  assert.equal(n('Pool party sticker pack', ['Pool']), 2);
  assert.equal(n('Pool ----> not scheduled', ['Pool*']), 1);
  assert.equal(n('Pool', ['Pool*']), 1);
});

test('heads by their other names, the first name winning; a title listed twice is one item; a tab id 0 as a number', () => {
  const rels = parseRoadmap(['GM,GM Date,FCS,Version,Type,Category,P,Priority,Features,Description',
    'not a day,3/1/27,3/3/27,v2.0,,,,,,', ',,,,wrong,Right,P9,2,wrong title,Right title', ',,,,x,Right,,3,y,right  TITLE',
    ',,3/5/27,2.1,,,,,,', ',,,,x,UX,,,y,FCS dated', ',3/8/27,3/9/27,2.1,,,,,,', ',,,,x,UX,,,y,Now with a GM day'].join('\n'), [], { platforms: ['mac'] });
  assert.deepEqual(of(rels, 'mac', '2.0.0'), { platform: 'mac', version: '2.0.0', gm: '2027-03-01', items: [{ priority: '2', category: 'Right', title: 'Right title' }] });
  // the version listed again, later and with a GM day: that day, and no longer dated by its FCS day
  assert.deepEqual(of(rels, 'mac', '2.1.0'), { platform: 'mac', version: '2.1.0', gm: '2027-03-08', items: [{ category: 'UX', title: 'FCS dated' }, { category: 'UX', title: 'Now with a GM day' }] });
  const other = parseRoadmap(['FCS Date,Version,Type,P,Features', '3/3/27,2.0,,,', ',,UX,P2,Other names'].join('\n'), [], { platforms: ['pc'] });
  assert.deepEqual(other[0].items, [{ priority: '2', category: 'UX', title: 'Other names' }]);
  assert.deepEqual(sourcesOf({ sheet_id: 'x', tab: 't', gid: 0, sources: [{ sheet_id: 'y', tab: 'u', gid: 0, platforms: ['pc'] }] } as any).map(s => `${s.tab} ${s.gid}: ${s.platforms.join(' ')}`), ['t 0: ios android mac', 'u 0: pc']);
});

test('the dated rows left out for want of a version number are named', async () => {
  const left: any[] = [];
  parseRoadmap(desktop, ['這是分隔線*'], { left });
  assert.deepEqual(left, [{ platform: 'pc', day: '2026-12-11', text: '-' }]);
  const r = await readSources([{ ...tab('desk'), platforms: ['pc'] }], async () => desktop.replace('12/11/26,12/11/26,,PC,-', '12/11/36,12/11/36,,PC,Dec.'));
  assert.deepEqual(r.left, [{ platform: 'pc', day: '2036-12-11', text: 'Dec.', tab: 'desk' }]);
});
