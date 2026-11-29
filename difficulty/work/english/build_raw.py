import json, re, sys, os
sys.path.insert(0, '/Users/TianYu/Documents/GitHub/jq website maxing/helix-revise/difficulty/work/english')
from parse_tables import walk
W = '/Users/TianYu/Documents/GitHub/jq website maxing/helix-revise/difficulty/work/english/'
D = '/Users/TianYu/Documents/GitHub/jq website maxing/helix-revise/difficulty/reports/english/'
URLS = {
 '2020EAL-exam-report.docx': 'https://vcaa.vic.edu.au/Documents/exams/english/2020/2020EAL-exam-report.docx',
 '2021EAL-exam-report.docx': 'https://vcaa.vic.edu.au/Documents/exams/english/2021/2021EAL-exam-report.docx',
 '2022eal-report.docx': 'https://www.vcaa.vic.edu.au/Documents/exams/english/2022/2022eal-report.docx',
 '2023eal-report.docx': 'https://www.vcaa.vic.edu.au/Documents/exams/english/2023/2023eal-report.docx',
 '2021english-exam-report.docx': 'https://vcaa.vic.edu.au/Documents/exams/english/2021/2021english-exam-report.docx',
 '2022english-report.docx': 'https://www.vcaa.vic.edu.au/Documents/exams/english/2022/2022english-report.docx',
 '2023english-report.docx': 'https://www.vcaa.vic.edu.au/Documents/exams/english/2023/2023english-report.docx',
 '2024english-report.docx': 'https://www.vcaa.vic.edu.au/Documents/exams/english/2024/2024english-report.docx',
 '2012english-eal-assessrep.pdf': 'http://www.vcaa.vic.edu.au:80/Documents/exams/english/2012/English(ESL)_assessrep_12.pdf',
 '2013eal-examrep.pdf': 'http://www.vcaa.vic.edu.au:80/Documents/exams/english/2013/EAL_examrep13.pdf',
 '2014eal-examrep.pdf': 'http://www.vcaa.vic.edu.au:80/Documents/exams/english/2014/eal_examreport14.pdf',
 '2015eal-examrep.pdf': 'http://www.vcaa.vic.edu.au:80/Documents/exams/english/2015/eal_examrep15.pdf',
 '2016eal-examrep.pdf': 'http://www.vcaa.vic.edu.au:80/Documents/exams/english/2016/eal_examrep16.pdf',
 '2017eal-examrep.pdf': 'http://www.vcaa.vic.edu.au:80/Documents/exams/english/2017/eal_examrep17.pdf',
 'eal_examrep18.pdf': 'https://vcaa.vic.edu.au/Documents/exams/english/2018/eal_examrep18.pdf',
 'eal_examrep19.pdf': 'https://www.vcaa.vic.edu.au/Documents/exams/english/2019/eal_examrep19.pdf',
}
recs = json.load(open(W + 'raw2.json')) + json.load(open(W + 'raw_pdf.json'))
# section headings per file
heads = {}
for r in recs:
    fn = r['file']
    if fn in heads: continue
    h = {}
    if fn.endswith('.docx'):
        for k, v in walk(D + fn):
            if k == 'p' and re.match(r'^Section [ABC]\b', v): h.setdefault(v[8], v)
    else:
        for l in open(D + fn.replace('.pdf', '.pdftxt')).read().split('\n'):
            l = l.strip()
            if re.match(r'^Section [ABC]\b', l): h.setdefault(l[8], l)
    heads[fn] = h
entries = []; seen = set()
for r in recs:
    fn = r['file']; year = r['year']; exam = 'eal' if r['subj'] == 'eal' else 'english'
    sec = r['section'] or '?'
    sub = r.get('label') if fn.endswith('.docx') else r.get('sub')
    if exam == 'english':
        q = sec; question = f'Section {sec}'
    else:
        if sub and sub.startswith('part'):
            qn = sec + 'part' + sub[4:]; question = f'Section {sec} Part {sub[4:]}'
        elif sub:
            qn = sec + sub; question = f'Section {sec} Q{sub}'
        else:
            qn = sec; question = f'Section {sec}'
        q = qn
    key = (year, exam, q)
    if key in seen: 
        print('DUP', key, fn); continue
    seen.add(key)
    area = heads.get(fn, {}).get(sec, f'Section {sec}')
    area = re.sub(r'^Section [ABC]\s*[–:-]\s*', '', area).strip()
    entries.append({'eid': f'english-{year}-{exam}-{q}', 'year': int(year), 'exam': exam, 'question': question,
                    'area': area, 'format': 'written', 'marks': r['max'], 'pct_correct': None,
                    'mean_mark': float(r['mean']), 'examiner_note': None, 'url': URLS[fn],
                    '_after': [a for a in r['after'] if a][:3]})
json.dump(entries, open(W + 'entries_raw.json', 'w'), ensure_ascii=False, indent=1)
print(len(entries))
