// workspace_policy entity test (generated from the API model).

import XCTest

@testable import CodagSdk

final class WorkspacePolicyEntityTest: XCTestCase {
  func testInstance() {
    let sdk = CodagSDK.testSDK(nil, nil)
    let ent = sdk.WorkspacePolicy()
    XCTAssertEqual(ent.getName(), "workspace_policy")
  }

  func testFreed() throws {
    struct Held { weak var ent: CodagEntityBase? }
    let sdk = CodagSDK.testSDK(vm(("entity", .map(vm(("workspace_policy", .map(vm(
      ("f1", .map(vm(("id", .string("f1"))))),
      ("f2", .map(vm(("id", .string("f2")))))))))))), nil)

    var made = Held()
    do {
      let ent = sdk.WorkspacePolicy()
      made.ent = ent
    }
    XCTAssertNil(made.ent, "an entity the caller let go outlived its scope")

    var ran = Held()
    do {
      let ent = sdk.WorkspacePolicy()
      ran.ent = ent
      _ = try? ent.load(VMap(), nil)
    }
    XCTAssertNil(ran.ent, "an entity that ran load outlived its scope")
  }

  // An invalid request fails with validate's own error, before it is sent.
  func testValidate() throws {
    try XCTSkipUnless(WorkspacePolicyEntityTest.hasFeature("validate"), "feature not present in this SDK: validate")
    let client = CodagSDK.testSDK(nil, vm(("feature", .map(vm(("validate", .map(vm(("active", .bool(true))))))))))
    var err: Error? = nil
    do { _ = try client.WorkspacePolicy().load(vm(("mode", .int(1))), nil) } catch { err = error }
    XCTAssertEqual((err as? CodagError)?.code, "validate_failed",
      "expected validate_failed, got \(String(describing: err))")
  }

  // True when this SDK was generated with the named feature.
  static func hasFeature(_ name: String) -> Bool {
    gp(SdkConfig.makeConfig(), "feature").asMap?.entries[name] != nil
  }
}
