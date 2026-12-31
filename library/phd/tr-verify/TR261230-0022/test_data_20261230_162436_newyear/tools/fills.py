import openpyxl,json,collections,sys
sys.stdout.reconfigure(encoding='utf-8')
wb=openpyxl.load_workbook('sheet/order.xlsx')
out={}
for t in('style order_Global (App)','style order_JP (App)'):
    ws=wb[t]; print('##',t,ws.max_row)
    for r in range(1,7): print([(str(c.value)[:24],c.fill.fgColor.rgb if c.fill.fill_type else None) for c in ws[r][:10] if c.value or c.fill.fill_type])
    cnt=collections.Counter(); m={}
    for row in ws.iter_rows(min_row=7,max_col=10):
        if not row[1].value: continue
        f=[c.fill.fgColor.rgb if c.fill.fill_type else None for c in row]; hid=ws.row_dimensions[row[0].row].hidden; st=bool(row[2].font.strike)
        k=(str(f[1]),str(f[2]),hid,st); cnt[k]+=1; m[row[1].value]=[str(row[0].value),str(row[2].value),str(row[4].value),str(row[5].value),*k,str(row[8].value)]
    print(cnt); out[t]=m
    for n in('Bicycle Kick','Team JP','Fairy Me','Haunted Call','Moonlight Doll','Vampire Royalty','Luna Guard','Summer Fireworks','Maple Kaiju','Money Sprouts','Concert','Cyber Breach','Dark Pact','Football Live'): print([v for v in m.values() if v[1].strip()==n])
json.dump(out,open('sheet/fills.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
