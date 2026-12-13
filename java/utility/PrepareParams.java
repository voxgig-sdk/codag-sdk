package voxgig.codagsdk.utility;

import java.util.LinkedHashMap;
import java.util.Map;

import voxgig.codagsdk.core.Context;
import voxgig.codagsdk.core.ParamDef;
import voxgig.codagsdk.core.Utility;

final class PrepareParams {

  private PrepareParams() {}

  static Map<String, Object> prepareParams(Context ctx) {
    Utility utility = ctx.utility;

    Map<String, Object> out = new LinkedHashMap<>();
    for (ParamDef pd : ParamDef.list(ctx.point)) {
      Object val = utility.param.apply(ctx, pd);
      if (val != null && pd.name() != null && !"".equals(pd.name())) {
        out.put(pd.name(), val);
      }
    }

    return out;
  }
}
