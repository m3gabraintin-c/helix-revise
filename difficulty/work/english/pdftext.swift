import Foundation
import PDFKit
let args = CommandLine.arguments
for path in args.dropFirst() {
    guard let doc = PDFDocument(url: URL(fileURLWithPath: path)) else { print("fail \(path)"); continue }
    var out = ""
    for i in 0..<doc.pageCount { out += (doc.page(at: i)?.string ?? "") + "\n<<PAGE \(i+1)>>\n" }
    let dest = (path as NSString).deletingPathExtension + ".pdftxt"
    try? out.write(toFile: dest, atomically: true, encoding: .utf8)
    print(path, doc.pageCount, out.components(separatedBy: "Average").count - 1)
}
