import json,glob,os
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
P='17.1.0.2612232_'
def imgs(b): return sorted(f for f in glob.glob(f'screenshots/{P}{b}_*') if f.endswith(('.png','.jpg')))
def row(b,t,res,summary,**k):
    return dict(bug=b,title=t,creator='ETHAN_HSU',result=res,summary=summary,images=k.pop('images',None) or imgs(b),logs=k.pop('logs',[]),**k)
rows=[
 row('DRA262612P0081','PDR-A 17.0.0 - [AIAgent][UI] Launcher/AI Magic: Reel Creator shortcut and card still read 「Cinematic Reel Creator」','OK','the Launcher shortcut and the AI Magic card both read 「Reel Creator」'),
 row('DRA262612P0188','PDR-A 17.0.0 - [AIAgent] Reel Creator: Template preview volume icon and sound disagree after swiping templates','OK','the volume icon matches the real sound after every swipe, muted or not, and one tap changes both at once',logs=[P+'DRA262612P0188_log.txt']),
 row('DRA262612P0144','PDR-A 17.0.0 - [AIAgent][PLK] Reel Creator: 「Przesunięcie podczas chodzenia」 template name is truncated','OK','the Polish template name shows whole on two lines and the buttons keep their places'),
 row('DRA262612P0173','PDR-A 17.0.0 - [AIAgent][ARA] IAP page: badge 「59% إيقاف」','OK','the badge shows 「خصم」 before the number, on the regular and the New Year page'),
 row('DRA262612P0184','PDR-A 17.0.0 - [AIAgent][THA] IAP page: footer links break mid-word','OK','all three Thai footer links show whole on one line, on the regular and the New Year page'),
 row('DRA262611P0117','PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: Fractional source total displays 02:30 instead of 02:31','OK','a 150.033 s video reads 02:31 in the inline preview, Selected Length and the full-screen player; a 90 s video still reads 01:30'),
 row('DRA262611P0433','PDR-A 16.9.0 - [AIAgent][UI] AI Video Enhance: The no-network toast is cut off after two lines','OK','the whole no-network message is readable and no credit is charged'),
 row('DRA262610P0356','PDR-A 16.8.0 - [AIAgent] AI Mini Drama: Download during a scene video update saves the old clips at once','OK','download during a scene update shows 「Your video is still updating. Try again when it\'s done.」 and saves nothing, from the first seconds on, in the chat and in the video room; after the update it saves the new video',logs=[P+'DRA262610P0356_log.txt']),
 row('DRA262612P0176','PDR-A 17.0.0 - [AIAgent][TRK] IAP page: 「59% KAPALI」 and 「Video İyileştir」','Fail','the badge still reads 「59% İNDİRİM」 instead of 「%59 İNDİRİM」; the wrong word and the tile are fixed',
   observed='The wrong word 「KAPALI」 and the tile 「Video İyileştirme」 are fixed, but the badge still reads 「59% İNDİRİM」: the percent sign comes after the number. The New Year page has the same problem (「58% İNDİRİM」).',
   expected='The badge reads 「%59 İNDİRİM」, with the percent sign before the number.'),
 row('DRA262612P0179','PDR-A 17.0.0 - [AIAgent][NOR] IAP page: badge 「59% AV」 and 「Video forbedre」','Fail','the badge still reads 「59% RABATT」 instead of 「59 % RABATT」; the wrong word and both tiles are fixed',
   observed='The wrong word 「AV」 and both tiles are fixed, but the badge still reads 「59% RABATT」: there is no space before the percent sign. The New Year page has the same problem (「58% RABATT」).',
   expected='The badge reads 「59 % RABATT」, with a space before the percent sign.'),
 row('DRA262610P0355','PDR-A 16.8.0 - [AIAgent] AI Mini Drama: Scene video update shows no Updating line and appends a new card','Fail','a scene edit typed in the chat still shows no 「Updating 1 scene...」 and no 「Your video has been updated.」; 「Regenerate Clip」 from Full Edit shows both',
   observed='「Regenerate Clip」 from Full Edit is fixed. But after a scene edit typed in the chat (this eBug\'s steps), the video card shows neither status line, and no new card is added: the old card\'s video is replaced without any message.',
   expected='The card shows 「Updating 1 scene...」, then 「Your video has been updated.」 (or a new video card is added, if that is the design as the resolve note says).',
   images=[f for f in imgs('DRA262610P0355') if any(k in f for k in ('_04_','_05_','_06_','_07_'))],logs=[P+'DRA262610P0355_log.txt']),
]
d=dict(tr='TR261223-0075',product='PowerDirector Mobile for Android',tester='ETHAN_HSU',template='Standard Report',testingDate='2026/12/28',version='17.1.0',build='2612232',buildDay='1223',os='Android 17',
 env=dict(device='Samsung Galaxy A55 (SM-A5560) / Android 17',server='Stage',account='qaapp.pdra@gmail.com (Free; Premium test subscription for the no-network check and AI Mini Drama)',
  testedBy='AI agent (Claude Opus 5.6) driving the phone',
  install='APK from the TR (MD5 checked)',scope="the eBugs created by ETHAN_HSU in this TR's verify list, tested against RD's newest resolve notes"),
 observations=["Launcher ☰ › 「Upgrade」: after a fresh launch the first tap often does nothing; the second opens the Pro page.",
  "New Year Pro page in Turkish and Norwegian: the last line of the renewal text is cut at the footer until the text is scrolled (font scale 1.15).",
  "AI Mini Drama: 「Export Full Video」 in the video room still saves the old video while a scene updates."],
 rows=rows)
if os.path.exists('qr-draft.json'): 
    u=json.load(open('qr-draft.json')).get('uploaded')
    if u: d['uploaded']=u
json.dump(d,open('qr-draft.json','w'),ensure_ascii=False,indent=2)
