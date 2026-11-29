import json, sys
sys.path.insert(0, '/Users/TianYu/Documents/GitHub/jq website maxing/helix-revise/difficulty/work/english')
from notes import N
raw = json.load(open('entries_raw.json'))
OUT = '/Users/TianYu/Documents/GitHub/jq website maxing/helix-revise/difficulty/evidence/english.json'
def area_for(e):
    y = int(e['year']); ex = e['exam']; sec = e['question'].split()[1]
    if ex == 'eal':
        if y <= 2016:
            return {'A': 'Text response', 'B': 'Writing in context', 'C': 'Analysis of language use'}[sec]
        if y <= 2019 or y <= 2023:
            return {'A': 'Listening to texts', 'B': 'Analytical interpretation of a text', 'C': 'Argument and persuasive language'}[sec]
    if ex == 'english':
        if y <= 2023:
            return {'A': 'Analytical interpretation of a text', 'B': 'Comparative analysis of texts', 'C': 'Argument and persuasive language'}[sec]
        return {'A': 'Analytical response to a text', 'B': 'Creating a text', 'C': 'Analysis of argument and language'}[sec]
    return e['area']
entries = []; missing = []
for e in raw:
    key = e['eid'].replace('english-', '', 1)
    if key not in N:
        missing.append(key); continue
    skill, note = N[key]
    e = dict(e); e.pop('_after', None)
    e['exam'] = e['exam']
    e['area'] = area_for(e)
    e['skill'] = skill
    e['examiner_note'] = note
    entries.append({k: e[k] for k in ['eid','year','exam','question','area','skill','format','marks','pct_correct','mean_mark','examiner_note','url']})
unused = set(N) - {e['eid'].replace('english-','',1) for e in raw}
print('entries', len(entries), 'missing skill', missing, 'unused', unused)
for x in entries:
    assert len(x['skill'].split()) <= 20, x['eid']
    if x['examiner_note']: assert len(x['examiner_note'].split()) <= 25, x['eid']
gaps = ("Coverage: VCE English and English as an Additional Language (EAL) exam reports from the VCAA /exams/english/ folder. "
 "Question-level statistics (EAL Section A and Section C short-answer items, and Section B/C extended responses) are included for 2012-2020 and 2021-2023 EAL reports, and the 2017-2019 EAL PDF reports. "
 "English (non-EAL) reports 2021-2024 give section-level statistics only (Sections A, B and C, out of 10), so they are recorded per section. "
 "No printed statistics were found in the 2020 English report (docx), the 2012-2017 English PDFs (text-selection averages only), or the 2018-2019 English PDFs. "
 "Not included: Northern Hemisphere (NHT) session reports for 2021-2023 (no statistics printed); the 2024 EAL report (not in the archive); the 2024 English Language and VCE English Language reports (a different study, folder /exams/englishlanguage/). "
 "Current study design: the 2024 English report is the first under the revised study design, so the 2024 English entries are current; 2023 and earlier entries are on the previous design. "
 "Each MCQ-free report reports mean marks only, so pct_correct is null throughout. "
 "Source: Internet Archive copies of vcaa.vic.edu.au URLs (curl). The PDF reports 2012-2019 were read with pypdfium2; EAL 2012-2016 section-level tables only. "
 "Some 2020-2021 English-report stats and a 2024 EAL report could not be recovered; no numbers were estimated.")
out = {'subject': 'english', 'built_by': 'haiku', 'entries': entries, 'gaps': gaps}
json.dump(out, open(OUT, 'w'), ensure_ascii=False, indent=1)
print('written', OUT)
