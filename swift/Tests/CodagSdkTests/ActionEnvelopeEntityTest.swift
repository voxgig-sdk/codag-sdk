// action_envelope entity test (generated from the API model).

import XCTest

@testable import CodagSdk

final class ActionEnvelopeEntityTest: XCTestCase {
  func testInstance() {
    let sdk = CodagSDK.testSDK(nil, nil)
    let ent = sdk.ActionEnvelope()
    XCTAssertEqual(ent.getName(), "action_envelope")
  }

  func testFreed() throws {
    struct Held { weak var ent: CodagEntityBase? }
    let sdk = CodagSDK.testSDK(vm(("entity", .map(vm(("action_envelope", .map(vm(
      ("f1", .map(vm(("id", .string("f1"))))),
      ("f2", .map(vm(("id", .string("f2")))))))))))), nil)

    var made = Held()
    do {
      let ent = sdk.ActionEnvelope()
      made.ent = ent
    }
    XCTAssertNil(made.ent, "an entity the caller let go outlived its scope")
  }

  // An invalid request fails with validate's own error, before it is sent.
  func testValidate() throws {
    try XCTSkipUnless(ActionEnvelopeEntityTest.hasFeature("validate"), "feature not present in this SDK: validate")
    let client = CodagSDK.testSDK(nil, vm(("feature", .map(vm(("validate", .map(vm(("active", .bool(true))))))))))
    var err: Error? = nil
    do { _ = try client.ActionEnvelope().create(vm(("client_version", .int(1)), ("id", .string("x")), ("kind", .string("x")), ("result", .string("x")), ("tool", .string("x"))), nil) } catch { err = error }
    XCTAssertEqual((err as? CodagError)?.code, "validate_failed",
      "expected validate_failed, got \(String(describing: err))")
  }

  // True when this SDK was generated with the named feature.
  static func hasFeature(_ name: String) -> Bool {
    gp(SdkConfig.makeConfig(), "feature").asMap?.entries[name] != nil
  }
}
