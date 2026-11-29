import sys
sys.path.insert(0, '/Users/TianYu/Library/Python/3.9/lib/python/site-packages')
import pypdfium2 as pdfium
for f in sys.argv[1:]:
    pdf = pdfium.PdfDocument(f)
    out = []
    for i in range(len(pdf)):
        out.append(pdf[i].get_textpage().get_text_range())
    t = '\n'.join(out)
    open(f[:-4] + '.pdftxt', 'w').write(t)
    print(f, len(pdf), t.count('Average'), t.count('Marks'))
