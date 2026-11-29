import sys, zipfile, json, re, html
from xml.etree import ElementTree as ET
W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'

def text_of(el):
    return ''.join(t.text or '' for t in el.iter(W + 't')).strip()

def walk(path):
    root = ET.fromstring(zipfile.ZipFile(path).read('word/document.xml'))
    body = root.find(W + 'body')
    out = []  # sequence of ('p', text) or ('tbl', rows)
    for child in body:
        if child.tag == W + 'p':
            t = text_of(child)
            if t: out.append(('p', t))
        elif child.tag == W + 'tbl':
            rows = []
            for tr in child.iter(W + 'tr'):
                cells = [text_of(tc) for tc in tr.findall(W + 'tc')]
                rows.append(cells)
            out.append(('tbl', rows))
    return out

if __name__ == '__main__':
    seq = walk(sys.argv[1])
    last_p = []
    for kind, val in seq:
        if kind == 'p':
            last_p.append(val)
            last_p = last_p[-3:]
        else:
            print('TABLE after:', ' / '.join(x[:70] for x in last_p))
            for r in val: print('   ', r)
