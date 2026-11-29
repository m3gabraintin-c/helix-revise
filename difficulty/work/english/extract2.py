import sys, json, re, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from parse_tables import walk
D = '/Users/TianYu/Documents/GitHub/jq website maxing/helix-revise/difficulty/reports/english/'
FILES = [
 ('2020', 'eal', False, '2020EAL-exam-report.docx'),
 ('2021', 'eal', False, '2021EAL-exam-report.docx'),
 ('2022', 'eal', False, '2022eal-report.docx'),
 ('2023', 'eal', False, '2023eal-report.docx'),
 ('2021', 'english', False, '2021english-exam-report.docx'),
 ('2022', 'english', False, '2022english-report.docx'),
 ('2023', 'english', False, '2023english-report.docx'),
 ('2024', 'english', False, '2024english-report.docx'),
 ('2021', 'eal', True, '2021NHT-EAL-exam-report.docx'),
 ('2021', 'english', True, '2021NHT-English-exam-report.docx'),
 ('2022', 'eal', True, '2022eal-NHT-report.docx'),
 ('2022', 'english', True, '2022english-NHT-report.docx'),
 ('2023', 'eal', True, '2023eal-NHT-report.docx'),
]
recs = []
for year, subj, nht, fn in FILES:
    seq = walk(D + fn)
    section = None; label = None; prev = []; seen_sections = set()
    for i, (kind, val) in enumerate(seq):
        if kind == 'p':
            m = re.match(r'^Section ([ABC])\b', val)
            if m: section = m.group(1); label = None
            q = re.match(r'^Question (\d+[a-z]*\.?)', val)
            if q: label = q.group(1).rstrip('.')
            prev.append(val); prev = prev[-4:]
            continue
        rows = val
        hdr = next((r for r in rows if r and r[0].strip() == 'Marks'), None)
        pct = next((r for r in rows if r and r[0].strip() == '%'), None)
        if not hdr or not pct or hdr[-1] != 'Average':
            continue
        if subj == 'english':
            qid = section + '' if section else '?'
        else:
            qid = (section or '?') + (label or '?')
        # answer snippet: paragraphs after the table until next heading
        after = []
        for kind2, v2 in seq[i+1:i+10]:
            if kind2 != 'p' or re.match(r'^(Question|Section) ', v2): break
            after.append(v2)
        key = (year, subj, nht, qid)
        recs.append({'year': year, 'subj': subj, 'nht': nht, 'file': fn, 'qid': qid, 'section': section,
                     'label': label, 'max': int(hdr[-2]) if hdr[-2].isdigit() else None,
                     'marks': hdr[1:-1], 'pct': pct[1:-1], 'mean': pct[-1], 'context_prev': prev[-2:], 'after': after[:4]})
        if subj == 'english':
            # drop duplicate section tables that repeat the same section
            pass
out = '/Users/TianYu/Documents/GitHub/jq website maxing/helix-revise/difficulty/work/english/raw2.json'
json.dump(recs, open(out, 'w'), ensure_ascii=False, indent=1)
for r in recs:
    print(r['year'], r['subj'], 'NHT' if r['nht'] else '   ', r['qid'], '| max', r['max'], '| mean', r['mean'], '|', (r['after'][0][:50] if r['after'] else ''))
print('total', len(recs))
