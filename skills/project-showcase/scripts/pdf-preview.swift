// Páginas do PDF lado a lado em um PNG, para conferir no macOS sem instalar nada.
// uso: swift pdf-preview.swift <arquivo.pdf> <saida.png> [primeira] [quantas]
import AppKit
import PDFKit

let a = CommandLine.arguments
guard a.count >= 3, let doc = PDFDocument(url: URL(fileURLWithPath: a[1])) else {
  print("uso: swift pdf-preview.swift <arquivo.pdf> <saida.png> [primeira] [quantas]"); exit(1)
}
let first = max(1, a.count > 3 ? Int(a[3]) ?? 1 : 1), count = min(a.count > 4 ? Int(a[4]) ?? 6 : 6, doc.pageCount - first + 1)
guard count > 0 else { print("o PDF tem \(doc.pageCount) página(s)"); exit(1) }
let cols = min(3, count), rows = (count + cols - 1) / cols, w = 620.0, gap = 12.0
let box = doc.page(at: first - 1)!.bounds(for: .mediaBox), h = w * box.height / box.width
let W = Int(Double(cols) * (w + gap) + gap), H = Int(Double(rows) * (h + gap) + gap)
let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: W, pixelsHigh: H, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
NSColor.gray.setFill(); NSRect(x: 0, y: 0, width: W, height: H).fill()
let ctx = NSGraphicsContext.current!.cgContext
for i in 0..<count {
  let page = doc.page(at: first - 1 + i)!, b = page.bounds(for: .mediaBox), s = min(w / b.width, h / b.height)
  ctx.saveGState()
  ctx.translateBy(x: gap + Double(i % cols) * (w + gap), y: Double(H) - Double(i / cols + 1) * (h + gap))
  NSColor.white.setFill(); NSRect(x: 0, y: 0, width: b.width * s, height: b.height * s).fill()
  ctx.scaleBy(x: s, y: s); page.draw(with: .mediaBox, to: ctx)
  ctx.restoreGState()
}
try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: a[2]))
print("\(a[2]): páginas \(first) a \(first + count - 1) de \(doc.pageCount)")
