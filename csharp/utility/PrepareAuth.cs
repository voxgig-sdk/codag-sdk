// Codag SDK utility: prepareAuth - shape the authorization header
// from the client options.

using Voxgig.Struct;

namespace CodagSdk.Util;

public static partial class SdkUtility
{
    private const string HeaderAuth = "authorization";
    private const string OptionApikey = "apikey";
    private const string NotFound = "__NOTFOUND__";

    // The client's auth.name option, when set, replaces the name the API declares.
    private static string PrepareAuthName(object? options) =>
        StructUtils.GetPath(options, StructUtils.Jt("auth", "name")) is string name && name != ""
            ? name.ToLowerInvariant() : HeaderAuth;

    // A header the caller set under the scheme's name in another case is not
    // cleared, and goes out.
    private static bool OwnSpelled(IDictionary<string, object?>? headers, object? options)
    {
        var named = new[] { HeaderAuth.ToLowerInvariant(), PrepareAuthName(options) };
        return headers != null && headers.Keys.Any(key => named.Contains(key.ToLowerInvariant()));
    }

    // Whether a credential went onto this request under the scheme's name, kept on
    // the call's context for the error a 401 or 403 becomes. None where the secrets
    // feature places the credential, later and perhaps on another thread.
    private static void CredentialMark(Context ctx, Dictionary<string, object?> options, bool sent)
    {
        if (ctx.Out == null || SecretsActive(options))
        {
            return;
        }
        if (!sent && OwnSpelled(ctx.Spec?.Headers, options))
        {
            return;
        }
        if (sent)
        {
            ctx.Out["credential"] = new Dictionary<string, object?> { ["sent"] = sent };
            return;
        }
        var needs = StructUtils.GetPath(options, StructUtils.Jt("__derived__", "scheme", "needs")) as System.Collections.IList
            ?? ctx.Config?.GetValueOrDefault("needs") as System.Collections.IList;
        var listed = null == needs ? new List<object?>() : needs.Cast<object?>().ToList();
        ctx.Out["credential"] = new Dictionary<string, object?>
        {
            ["sent"] = sent,
            ["off"] = !options.TryGetValue("auth", out var auth) || auth == null,
            ["needs"] = listed,
            ["unset"] = listed.Where(need =>
                !(options.GetValueOrDefault(need?.ToString() ?? "") is string value && 0 < value.Length)).ToList(),
        };
    }

    internal static Spec PrepareAuthUtil(Context ctx)
    {
        var spec = ctx.Spec ?? throw ctx.MakeError("auth_no_spec",
            "Expected context spec property to be defined.");

        var headers = spec.Headers;
        var options = ctx.Client!.OptionsMap();

        // A call passing the credential header as an argument its operation
        // declares sends that value, under the declared or the run-time name.
        var declared = PrepareAuthName(options);
        var own = false;
        foreach (var arg in CallArgs(ctx, "header"))
        {
            var wire = arg.Wire.ToLowerInvariant();
            if (arg.Val != null && (wire == HeaderAuth.ToLowerInvariant() || wire == declared))
            {
                // A redirect to another origin drops what the registry knows.
                ctx.Utility!.CleanAdd(ctx, StructUtils.Stringify(arg.Val));
                own = true;
            }
        }
        if (own)
        {
            CredentialMark(ctx, options, true);
            return spec;
        }

        // Public APIs that need no auth omit the options.auth block entirely.
        if (!options.TryGetValue("auth", out var auth) || auth == null)
        {
            headers.Remove(HeaderAuth);
            CredentialMark(ctx, options, false);
            return spec;
        }

        var name = PrepareAuthName(options);

        // A credential left under the declared name would travel beside the renamed one.
        if (name != HeaderAuth)
        {
            headers.Remove(HeaderAuth);
        }

        var apikey = StructUtils.GetProp(options, OptionApikey, NotFound);

        var skip = apikey == null ||
            (apikey is string apikeyStr && (apikeyStr == NotFound || apikeyStr == ""));

        if (skip)
        {
            headers.Remove(name);
        }
        else
        {
            var authPrefix = "";
            if (StructUtils.GetPath(options, StructUtils.Jt("auth", "prefix")) is string ap)
            {
                authPrefix = ap;
            }
            var apikeyVal = apikey as string ?? "";
            // Empty prefix (raw apiKey credential) must not add a leading space.
            headers[name] = authPrefix == ""
                ? apikeyVal
                : authPrefix + " " + apikeyVal;
        }

        CredentialMark(ctx, options, !skip);
        return spec;
    }
}
