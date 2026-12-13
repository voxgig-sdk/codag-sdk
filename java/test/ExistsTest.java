package voxgig.codagsdk.sdktest;

import static org.junit.jupiter.api.Assertions.assertNotNull;

import org.junit.jupiter.api.Test;

import voxgig.codagsdk.core.CodagSDK;

public class ExistsTest {

  @Test
  public void testMode() {
    CodagSDK testsdk = CodagSDK.testSDK();
    assertNotNull(testsdk, "expected non-nil SDK");
  }
}
