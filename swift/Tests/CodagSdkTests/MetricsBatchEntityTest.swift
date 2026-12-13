// metrics_batch entity test (generated from the API model).

import XCTest

@testable import CodagSdk

final class MetricsBatchEntityTest: XCTestCase {
  func testInstance() {
    let sdk = CodagSDK.testSDK(nil, nil)
    let ent = sdk.MetricsBatch()
    XCTAssertEqual(ent.getName(), "metrics_batch")
  }

  func testFreed() throws {
    struct Held { weak var ent: CodagEntityBase? }
    let sdk = CodagSDK.testSDK(vm(("entity", .map(vm(("metrics_batch", .map(vm(
      ("f1", .map(vm(("id", .string("f1"))))),
      ("f2", .map(vm(("id", .string("f2")))))))))))), nil)

    var made = Held()
    do {
      let ent = sdk.MetricsBatch()
      made.ent = ent
    }
    XCTAssertNil(made.ent, "an entity the caller let go outlived its scope")
  }

  // True when this SDK was generated with the named feature.
  static func hasFeature(_ name: String) -> Bool {
    gp(SdkConfig.makeConfig(), "feature").asMap?.entries[name] != nil
  }
}
