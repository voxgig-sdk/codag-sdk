package voxgig.codagsdk.utility;

import java.util.Map;

import voxgig.codagsdk.core.Context;
import voxgig.codagsdk.core.Feature;

final class FeatureInit {

  private FeatureInit() {}

  static void featureInit(Context ctx, Feature f) {
    Map<String, Object> fopts = Option.featureOptions(ctx, f.getName());
    if (Boolean.TRUE.equals(fopts.get("active"))) {
      f.init(ctx, fopts);
    }
  }
}
