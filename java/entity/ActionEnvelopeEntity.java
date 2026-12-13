package voxgig.codagsdk.entity;

import java.util.LinkedHashMap;
import java.util.Map;

import voxgig.codagsdk.core.Context;
import voxgig.codagsdk.core.Entity;
import voxgig.codagsdk.core.Helpers;
import voxgig.codagsdk.core.SdkClient;
import voxgig.codagsdk.utility.struct.Struct;

/** ActionEnvelope entity client for the Codag SDK. */
@SuppressWarnings({"unchecked", "unused"})
public class ActionEnvelopeEntity extends EntityBase {

  public ActionEnvelopeEntity(SdkClient client, Map<String, Object> entopts) {
    super("action_envelope", client, entopts);
  }

  @Override
  public Entity make() {
    Map<String, Object> opts = new LinkedHashMap<>(this.entopts);
    return new ActionEnvelopeEntity(this.client, opts);
  }





  @Override
  public Object load(Map<String, Object> req, Map<String, Object> ctrl) {
    throw Helpers.unsupportedOp("load", this.name);
  }


  @Override
  public Object list(Map<String, Object> req, Map<String, Object> ctrl) {
    throw Helpers.unsupportedOp("list", this.name);
  }



  @Override
  public Object create(Map<String, Object> reqdata, Map<String, Object> ctrl) {
    Map<String, Object> ctxmap = new LinkedHashMap<>();
    ctxmap.put("opname", "create");
    ctxmap.put("ctrl", ctrl);
    ctxmap.put("match", this.match);
    ctxmap.put("data", this.data);
    ctxmap.put("reqdata", reqdata);
    Context ctx = this.utility.makeContext.apply(ctxmap, this.entctx);

    return runOp(ctx, () -> {
      if (ctx.result != null) {
        if (ctx.result.resdata != null) {
          Map<String, Object> d = Helpers.toMapAny(Struct.clone(ctx.result.resdata));
          this.data = d == null ? new LinkedHashMap<>() : d;
        }
      }
    });
  }



  @Override
  public Object update(Map<String, Object> req, Map<String, Object> ctrl) {
    throw Helpers.unsupportedOp("update", this.name);
  }


  @Override
  public Object patch(Map<String, Object> req, Map<String, Object> ctrl) {
    throw Helpers.unsupportedOp("patch", this.name);
  }


  @Override
  public Object remove(Map<String, Object> req, Map<String, Object> ctrl) {
    throw Helpers.unsupportedOp("remove", this.name);
  }

}
