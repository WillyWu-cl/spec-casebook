// Names what is heard in a song file with macOS's own offline sound classifier (SoundAnalysis, version1), as the agent cannot listen.
// Serves TC-052, TC-053, TC-054, TC-058, TC-060. Usage: swift <run dir>/tools/sound-class.swift <file> [...]
// Prints per file the mean confidence of the top classes over the 3 s windows, and the singing / vocal classes. A hint, not a listening verdict.
import Foundation
import SoundAnalysis
final class Obs: NSObject, SNResultsObserving {
  var sum: [String: Double] = [:], peak: [String: Double] = [:], n = 0
  func request(_ r: SNRequest, didProduce res: SNResult) {
    guard let c = res as? SNClassificationResult else { return }
    n += 1
    for k in c.classifications { sum[k.identifier, default: 0] += k.confidence; peak[k.identifier] = max(peak[k.identifier] ?? 0, k.confidence) }
  }
}
for f in CommandLine.arguments.dropFirst() {
  let a = try SNAudioFileAnalyzer(url: URL(fileURLWithPath: f)), o = Obs()
  try a.add(try SNClassifySoundRequest(classifierIdentifier: .version1), withObserver: o); a.analyze()
  let line = { (k: String) in String(format: "%@ %.2f (max %.2f)", k, (o.sum[k] ?? 0) / Double(max(o.n, 1)), o.peak[k] ?? 0) }
  print(f.split(separator: "/").last!, "\(o.n) windows:", o.sum.sorted { $0.value > $1.value }.prefix(9).map { line($0.key) }.joined(separator: ", "))
  print("   voice:", ["singing", "speech", "choir_singing", "humming", "rapping"].map(line).joined(separator: ", "))
}
