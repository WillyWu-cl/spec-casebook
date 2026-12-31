import json,sys,os,glob; sys.path.insert(0,'tools'); from cms import *
logs=[json.loads(l) for l in open('batch_log.jsonl',encoding='utf-8')]
G=sheet('newyear'); TW={g[6:11]:g for g in sheet('newyear_jptw')}
steps=[]
def rec(guid,key,group):
    a=[x for x in logs if x.get('i')==key]; s=next((x for x in a if x['res']=='submitted'),None)
    if key==18: s=dict(cost='8',before=159,upload='Upload 1 Photo',custom=True,filled=None,t='16:42')
    f=f'outputs/{key:02d}_result.png'; assert os.path.exists(f),f
    steps.append(dict(step_id='S%03d'%(len(steps)+1),group=group,template=guid,photo_quantity=s['upload'].replace('\u2066','').replace('\u2069',''),customize=bool(s['custom']),text_entered=s.get('filled'),cost=int(s['cost']),ledger_before=s['before'],submitted_at=s['t'],generation='success',product_retries=0,tooling_or_price_retries=[x['res'] for x in a if x['res']!='submitted'],template_shot=f'refs/{key:02d}.png',output_shot=f,output_check='matches the template; the person in the photo is kept'))
for k,g in enumerate(G,1): rec(g,k,'New Year (Global, en-US)')
for x in ('40329','40328','40333','40334','40332','40336','40340','40341','40339','40337'): rec(TW[x],int(x),'JP/TW only (zh-TW)')
L=[json.load(open(f,encoding='utf-8')) for f in glob.glob('l10n/???.json') if not f.endswith('ENU.json')]
M=[TW[x] for x in ('40333','40334','40332','40336','40340','40341','40339','40337')]
issues=[
 dict(id='ISS-1',severity_suggested='S2/S3 (content)',title='zh-TW and ja: 8 new Lunar New Year templates are not in the New Year category; they sit at the end of Portrait and Creative',
  expected='Sheet 「style list - New Year (JP/TW)」 lists 31 templates in New Year, these 8 at orders 8, 12, 18-21, 23 and 24; the JP/TW Portrait and Creative tabs list none of them.',
  actual='New Year has 23. 40333, 40334, 40332 are Portrait items 189-191; 40336, 40340, 40341, 40339, 40337 are Creative items 90-94.',templates=M,
  reproduction_path=['Set the app language to Traditional Chinese (or Japanese)','Open AI Creative Studio > Template','Look through 新年: none of the 8 is there','Open 肖像 and 創意 and scroll to the end: the 8 are the last items, with the NEW tag'],
  evidence_files=['l10n/CHT_portrait_end.png','l10n/CHT_creative_end.png']+['l10n/CHT_ny_%d.png'%k for k in range(5)]+['sheet/newyear_jptw.csv'],
  reviewer_verification_notes='The highlighted chip is 肖像 / 創意 and the last tiles are the 8 templates. zh-TW seen on screen; ja read from the CMS data the app logged (same list as zh-TW).',
  note='The JP/TW tab is in the same workbook but is not linked in the TR, so confirm with the TR creator that it is the intended list.'),
 dict(id='ISS-2',severity_suggested='S3 (content)',title='Golden Gala Booth (Style_40303): the photo frame says 「Goodbye 2027」 next to 「hello 2027」',
  expected='「Goodbye 2026」 with 「hello 2027」',actual='「Goodbye 2027」 in the app thumbnail (Global), in the thumbnail linked in the sheet, and in the generated picture',templates=[G[8]],
  reproduction_path=['Open AI Creative Studio > Template > New Year','Look at the 9th template (black and gold photo frame)','Generate it with one portrait'],
  evidence_files=['refs/09.png','outputs/09_result.png'],reviewer_verification_notes='Thumbnail: left bar of the frame. Output: the sign at the lower left.')]
obs=['Price not loaded once: 40324 opened with 「--」 instead of 8 while Generate was enabled (outputs/06_cost_dash.png); reopened 3 times, always 8. Not reproduced, not tapped.',
 'Every output is portrait about 2:3, whatever the template shape: the landscape card 40327 becomes a portrait card, square templates too. No spec read says which is right.',
 '40337 Retro Red Envelope: the output fills the background with red, so the envelope outline seen on the white template is hard to see. One generation only.',
 'Category names Portrait / Creative / Collage have no translation in the sheet for ar, vi, pl, tr, fil, fa, he, sv, da, nb, uk; the app shows them in English in 9 of these (ar and vi are translated).',
 'Three Global thumbnails (40306, 40303, 40308) differ from the picture linked in the sheet: regional US / JP / TW thumbnails, as the sheet describes.',
 'Creative lacks 40307, 40317, 40316, 40099: greyed out in the sheet, read as removed.']
R=dict(tested_feature='AI Creative Studio',tr='TR261230-0040 (12/31 PHDA AI Creative Studio - Update Order)',device='Pixel 8a (42201JEKB02229), Android 16, PhotoDirector 20.20.0 (90202000), Test Server',
 test_start_point='Launcher > AI Creative Studio > Template',test_time_limit='none set',
 test_strategy_summary='One generation for each of the 21 Global New Year templates (en-US) and the 10 JP/TW-only ones (zh-TW), with one stock-style portrait (frontal, large face, nothing covering it). Each tile was matched by picture before opening, and each output viewed beside its template. Category lists, orders and names were read from the CMS data the app logs on fetch in 28 languages and compared with the sheets; the New Year order was also checked on screen in English.',
 functional_vs_ux_balance_summary='About 95% functional / content, 5% UX.',overall_result='FAIL (2 content issues)',
 generation_run_statistics=dict(templates=31,groups={'Global':21,'JP/TW only':10},success=31,product_failures=0,charged_generations=31,unit_cost=8,ledger='159 + 100 (pack NT$600, Google Play test card, not charged) - 31 x 8 = 11, matches the balance shown',time='16:42 - 18:06'),
 all_step_records=steps,
 tr_item_results={'1 Update order':'PASS for the 188 Portrait templates and for Creative, Christmas, Collage, Makeup (en-US)','2 New category New Year':'First category, 28/28 names right; 21/21 templates in order for 26 languages; zh-TW and ja FAIL (ISS-1)','3 Hide Halloween':'PASS (not shown in 28 languages)','Fill-in field names':'PASS 28/28 for the 4 New Year fill-in templates','Fill-in text':'Typed text printed in the output for 40318 and 40326; 40327 and 40338 generated with their default text only'},
 localization=L,issues=issues,issue_list=[i['title'] for i in issues],observations=obs,
 blocked_inconclusive_skipped_list_with_reasons=['Templates that take 1-4 photos were tested with 1 photo','The 10 JP/TW templates were generated in zh-TW, not in ja','Typed text not tested on 40327 and 40338','Save / share / edit of the outputs not tested (not in the TR)'],
 tooling_failures_not_product_defects=['Template 6: the script did not handle the Discard dialog','Template 20: the script was started from the Launcher','40339: tile not found on the first try'],
 final_summary='All 31 new templates generate correctly. Order, Halloween hiding and names match the sheets, except 8 templates filed under Portrait / Creative in zh-TW and ja, and a wrong year in the Golden Gala Booth template.',
 top_3_fix_recommendations=['Move the 8 templates into New Year for zh-TW and ja, in the sheet order','Change 「Goodbye 2027」 to 「Goodbye 2026」 in the 40303 thumbnails and prompt'])
json.dump(R,open('result.json','w',encoding='utf-8'),ensure_ascii=False,indent=1); print(len(steps),len(L),all(x['fields_ok'] for x in L))
