// scripts/music-form.ts for the Samsung A55 (1080 x 2340, font scale 1.15): prepares one form, from My AI Music, the generator,
// its editor or Launcher, in English. Serves TC-068 to TC-119 (R3-d, e, f). Usage, from the repo root:
// node <run dir>/tools/music-form-a55.ts <run dir> TC-068 [--dry-run]
// node <run dir>/tools/music-form-a55.ts <run dir> TC-106 <own QA description.txt> [--dry-run]
// Menu positions measured on 2026-12-24 (screenshots d-lang0 to d-lang5); every value is read back after its tap.
// Replaces the preparation parts of R1 vocal-song.sh and desc-song.sh. Leave Generate to QA.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { readRecords } from '../../../../../../../scripts/lib/csv.ts';

const args = process.argv.slice(2), dry = args.at(-1) === '--dry-run';
if (dry) args.pop();
const [dir, id, file] = args, n = Number(id?.slice(3));
const base = 'library/pdr/ai-music-generator/android';
if (!dir || resolve(dir, '../..') !== resolve(base) || !/^TC-\d{3}$/.test(id) || n < 68 || n > 119 || args.length !== (n < 106 ? 2 : 3)) {
  console.error('Usage: node scripts/music-form.ts <Android run dir> TC-068…105 | TC-106…119 <own QA description.txt> [--dry-run]');
  process.exit(2);
}
const read = (path: string) => readFileSync(path, 'utf8').replace(/\r\n/g, '\n').trimEnd();
if (read(join(dir, '.serial')) !== 'R5CXA1FBTFJ') throw Error('This route requires the QA A55');
const row = readRecords(read(join(base, 'cases.csv'))).find(r => r.ID === id);
const [, instructions, settings] = row?.Precondition.split('\n') ?? [];
const match = /^3\. 「Vocal」 (on|off)(?:, 「Vocal Gender」 (Female|Male))?(?:, 「Language」 ([^,]+))?(?:, length (00:30))?, 1 song$/.exec(settings);
if (!row || (!match && !(n === 119 && settings === '3. length 01:30, 1 song')) ||
    (n < 106 && !(match?.[2] && match[3] && match[4]))) throw Error('Check the approved precondition for ' + id);
const prompt = file ? read(file) : /^2\. Description 「(.+)」 typed$/.exec(instructions)?.[1];
if (!prompt?.trim() || prompt.length > 5000 || prompt.includes(' | ')) throw Error('Missing or unsupported QA description');
const vocal = match?.[1] === 'on', gender = vocal ? match?.[2] ?? 'Female' : '', language = vocal ? match?.[3] ?? 'English' : '';
// R1 kept the default length for eight-line lyrics and the length-conflict row.
const lyrics = instructions.includes('eight lines');
if (lyrics && prompt.split('\n').filter(s => s.trim()).length < 8) throw Error('Supply eight lines of your own QA lyrics for ' + id);
const length = lyrics || n === 119 ? '01:30' : '00:30';

// The dropdown options are absent from UiAutomator: tap by position, then verify the selection. Each scroll is 400 px.
const positions: Record<string, [number, number]> = {
  Japanese: [0, 1002], 'Traditional Chinese': [0, 1116], German: [0, 1228], Spanish: [0, 1342], Persian: [0, 1454],
  French: [1, 1207], Hebrew: [1, 1319], Hindi: [1, 1433], Indonesian: [2, 1187],
  Italian: [3, 940], Korean: [3, 1052], Malay: [3, 1165], Dutch: [5, 947], Polish: [5, 1060],
  Thai: [5, 1173], Ukrainian: [5, 1286], Vietnamese: [5, 1399], Portuguese: [5, 1512],
};
const pick = positions[language];
if (vocal && language !== 'English' && !pick) throw Error('Unknown language ' + language);
const target = { id, vocal, gender, language, length, songs: 1, price: 5 };
if (dry) {
  console.log(JSON.stringify({ ...target, pick, instructions, characters: prompt.length }));
  process.exit(0);
}

function device(...cmd: string[]) {
  return execFileSync(process.execPath, ['scripts/device-android.ts', dir, ...cmd], { encoding: 'utf8', stdio: 'pipe' }).trim();
}
const elements = () => device('els').split('\n').map(line => line.split(' | '));
let page: string[][] = [];
const find = (key: string) => page.find(el => el[1] === key);
function need(key: string, text?: string) {
  const el = find(key);
  if (!el || (text !== undefined && el[2] !== text)) throw Error(`${key}: expected ${text ?? 'visible'}, got ${el?.[2] ?? 'absent'}`);
  return el;
}
function checkForm(on: boolean, duration: string, songs: number) {
  need('tv_credit_hint', 'Charge 5 credits per song');
  need('tv_generate_credit', String(5 * songs));
  need('tv_length_value', duration);
  need('tv_song_count_value', String(songs));
  need('layout_reference_image_empty');
  if (!need('switch_vocal')[5]?.split(' ').includes(on ? 'checked' : 'unchecked') ||
      !!find('tv_language_value') !== on || !!find('tv_vocal_gender_value') !== on) throw Error('Unexpected Vocal controls');
}
function slider(name: string, x: number) {
  const [left, top, width, height] = need('slider_' + name)[4].split(',').map(Number);
  const bar = Number(need('btn_generate')[4].split(',')[1]), y = top + Math.round(height / 2);
  if (!(x >= left && x < left + width && y < bar - 20)) throw Error(name + ' slider is not in view');
  device('do', `fingerdrag ${x} ${y} 30 ${y} ;; wait 1`);
  page = elements();
}
let prefix = id;
for (let i = 2; ['form', 'menu', 'stop'].some(s => existsSync(join(dir, 'screenshots', prefix + '-' + s + '.png'))); i++) prefix = id + '-' + i;
const shot = (suffix: string) => device('shot', prefix + '-' + suffix, '--settle');
try {
  device('case', id);
  page = elements();
  if (find('iv_my_music_back')) { device('do', 'id iv_my_music_back ;; wait 2'); page = elements(); }
  if (find('et_prompt') && !find('btn_generate')) { device('do', 'hidekb ;; wait 1'); page = elements(); } // the keyboard hides the button
  if (find('btn_generate')) {
    need('et_prompt'); need('switch_vocal'); need('iv_back');
    device('do', 'id iv_back ;; wait 2'); page = elements();
  }
  if (find('btn_home')?.[3] !== '[AID]TimeLine_Home') need('tv_ai_magic', 'AI Magic');
  if (find('btn_home')) device('do', 'id btn_home ;; wait 3 ;; ?tapif Later ;; waitfor "AI Magic" --timeout 10');
  device('do', join(base, 'recipes/open-generator-a55.steps'));
  page = elements();
  checkForm(false, '01:30', 2);
  need('et_prompt', 'Describe the music, Instrumentation, mood, BPM, structure, and lyrics direction');
  // Unlike a recipe argument, setval keeps the QA file's line breaks and treats it entirely as data.
  device('setval', 'et_prompt', prompt);
  device('do', vocal ? 'hidekb ;; id switch_vocal ;; waitfor layout_language_dropdown --timeout 10 ;; wait 1' : 'hidekb ;; wait 1');
  page = elements();
  checkForm(vocal, '01:30', 2);
  if (vocal) { need('tv_vocal_gender_value', 'Female'); need('tv_language_value', 'English'); }
  if (gender === 'Male') {
    device('do', 'id layout_vocal_gender_dropdown ;; wait 1 ;; tap 640 1393 ;; wait 1');
    page = elements(); need('tv_vocal_gender_value', gender);
  }
  if (pick) {
    const [scrolls, y] = pick;
    device('do', 'id layout_language_dropdown ;; wait 1' + ' ;; fingerdrag 700 1500 700 1100 ;; wait 1'.repeat(scrolls));
    shot('menu');
    device('do', `tap 600 ${y} ;; wait 1`);
    page = elements(); need('tv_language_value', language);
  }
  if (length === '00:30') { slider('length', 440); need('tv_length_value', length); }
  // The number slider is under the bottom bar when Vocal is on: scroll in the gap above 「Settings」.
  if (vocal) { device('do', 'fingerdrag 540 1310 540 900 ;; wait 1'); page = elements(); }
  slider('song_count', 270);
  const screenshot = shot('form');
  page = elements();
  checkForm(vocal, length, 1);
  need('et_prompt', prompt.replace(/\n/g, ' '));
  if (vocal) { need('tv_vocal_gender_value', gender); need('tv_language_value', language); }
  const balance = need('tv_credit')[2];
  if (need('btn_generate')[5]?.includes('disabled') || !(Number(balance.replaceAll(',', '')) >= 5)) throw Error('Check button and balance');
  console.log(JSON.stringify({ ...target, balance, screenshot }));
} catch (error) {
  const status = (error as { status?: number }).status || 1;
  if (status !== 75) try { console.error(shot('stop')); } catch {}
  console.error(String(error).split('\n').slice(0, 4).join('\n'));
  process.exitCode = status;
}
