// report entity test (generated from the API model).

import XCTest

@testable import CodagSdk

final class ReportEntityTest: XCTestCase {
  func testInstance() {
    let sdk = CodagSDK.testSDK(nil, nil)
    let ent = sdk.Report()
    XCTAssertEqual(ent.getName(), "report")
  }

  func testFreed() throws {
    struct Held { weak var ent: CodagEntityBase? }
    let sdk = CodagSDK.testSDK(vm(("entity", .map(vm(("report", .map(vm(
      ("f1", .map(vm(("id", .string("f1"))))),
      ("f2", .map(vm(("id", .string("f2")))))))))))), nil)

    var made = Held()
    do {
      let ent = sdk.Report()
      made.ent = ent
    }
    XCTAssertNil(made.ent, "an entity the caller let go outlived its scope")

    var ran = Held()
    do {
      let ent = sdk.Report()
      ran.ent = ent
      _ = try? ent.load(VMap(), nil)
    }
    XCTAssertNil(ran.ent, "an entity that ran load outlived its scope")
  }

  // True when this SDK was generated with the named feature.
  static func hasFeature(_ name: String) -> Bool {
    gp(SdkConfig.makeConfig(), "feature").asMap?.entries[name] != nil
  }
}
