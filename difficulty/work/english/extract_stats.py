import sys, json, re, os
sys.path.insert(0, os.path.dirname(__file__))
from parse_tables import walk
D = '/Users/TianYu/Documents/GitHub/jq website maxing/helix-revise/difficulty/reports/english/'
files = sys.argv[1:]
recs = []
for fn in files:
    seq = walk(D + fn)
    label = None; section = None; pending = []
    for i, (kind, val) in enumerate(seq):
        if kind == 'p':
            if re.match(r'^Section [ABC]\b', val): section = val
            if re.match(r'^Question \d', val): label = val
            pending.append(val)
            continue
        rows = val
        hdr = next((r for r in rows if r and r[0].strip() == 'Marks'), None)
        pct = next((r for r in rows if r and r[0].strip() in ('%',)), None)
        if not hdr or not pct: 
            pending = []; continue
        marks = hdr[1:]
        # 'Average' is last header cell
        if marks[-1] != 'Average': 
            print('ODD', fn, hdr, file=sys.stderr); pending=[]; continue
        vals = pct[1:]
        # answer text: paragraphs after this table until next label
        after = []
        for kind2, v2 in seq[i+1:i+8]:
            if kind2 == 'p':
                if re.match(r'^(Question|Section) ', v2): break
                after.append(v2)
            else: break
        if label and re.match(r'^Question', label) and section is None or label:
            ctx = label
        else:
            ctx = section
        recs.append({'file': fn, 'label': label, 'section': section,
                     'context': ctx, 'marks': [m for m in marks[:-1]], 'pct': vals[:-1], 'average': vals[-1],
                     'answer': after[:6], 'prev': pending[-2:]})
        pending = []
json.dump(recs, open('/Users/TianYu/Documents/GitHub/jq website maxing/helix-revise/difficulty/work/english/raw_stats.json', 'w'), ensure_ascii=False, indent=1)
print(len(recs))
for r in recs:
    print(r['file'][:22], '|', r['context'][:45] if r['context'] else None, '|max', r['marks'][-1], '| avg', r['average'], '| n', len(r['marks']))
