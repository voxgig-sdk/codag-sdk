// Codag SDK exists test.

import XCTest

@testable import CodagSdk

final class ExistsTest: XCTestCase {
  func testMode() {
    let testsdk = CodagSDK.testSDK(nil, nil)
    XCTAssertEqual(testsdk.mode, "test")
  }
}
