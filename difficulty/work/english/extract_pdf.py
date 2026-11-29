import sys, re, json
D = '/Users/TianYu/Documents/GitHub/jq website maxing/helix-revise/difficulty/reports/english/'
out = []
for year, fn in [('2012','2012english-eal-assessrep'),('2013','2013eal-examrep'),('2014','2014eal-examrep'),('2015','2015eal-examrep'),('2016','2016eal-examrep'),('2017','2017eal-examrep'),('2018', 'eal_examrep18'), ('2019', 'eal_examrep19')]:
    lines = [l.strip() for l in open(D + fn + '.pdftxt').read().split('\n')]
    section = None; label = None
    for i, l in enumerate(lines):
        m = re.match(r'^Section ([ABC])\b', l)
        if m: section = m.group(1); label = None; continue
        q = re.match(r'^Question (\d+[a-z]*)\.?', l)
        if q: label = q.group(1); continue
        pt = re.match(r'^Part (\d)$', l)
        if pt: label = 'part' + pt.group(1); continue
        if l.startswith('Marks') and l.endswith('Average'):
            hdr = l.split()[1:]
            # find the % line
            j = i + 1
            while j < len(lines) and not lines[j].startswith('%'): 
                j += 1
                if j - i > 3: break
            if j >= len(lines) or not lines[j].startswith('%'):
                print('NOPCT', fn, i, l); continue
            vals = lines[j].split()[1:]
            if len(vals) == len(hdr) - 1 and re.match(r'^\d+(\.\d+)?$', lines[j+1]):
                vals = vals + [lines[j+1]]
            if len(vals) != len(hdr):
                print('MISMATCH', fn, label, hdr, vals); continue
            qid = (section or '?') + (label or '')
            out.append({'year': year, 'subj': 'eal', 'nht': False, 'file': fn + '.pdf', 'qid': qid, 'section': section, 'sub': label,
                        'label': label, 'max': int(hdr[-2]), 'marks': hdr[:-1], 'pct': vals[:-1], 'mean': vals[-1],
                        'after': lines[j+1:j+3]})
json.dump(out, open('/Users/TianYu/Documents/GitHub/jq website maxing/helix-revise/difficulty/work/english/raw_pdf.json', 'w'), ensure_ascii=False, indent=1)
for r in out: print(r['year'], r['qid'], 'max', r['max'], 'mean', r['mean'], 'pct', r['pct'], '|', (r['after'][0][:60] if r['after'] else ''))
print(len(out))
