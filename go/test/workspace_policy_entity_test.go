package sdktest

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"testing"
	"time"

	sdk "github.com/voxgig-sdk/codag-sdk/go"
	"github.com/voxgig-sdk/codag-sdk/go/core"

	vs "github.com/voxgig-sdk/codag-sdk/go/utility/struct"
)

// main.kit.test.live.strict is true (the default is true): a live
// request that fails, or a live test missing an input it needs,
// fails the test.
// An account with no record for a test to read skips it either way.
const workspace_policyEntityLiveStrict = true


func TestWorkspacePolicyEntity(t *testing.T) {
	t.Run("instance", func(t *testing.T) {
		testsdk := sdk.TestSDK(nil, nil)
		ent := testsdk.WorkspacePolicy(nil)
		if ent == nil {
			t.Fatal("expected non-nil WorkspacePolicyEntity")
		}
	})

	t.Run("validate", func(t *testing.T) {
		if !fhHasFeature("validate") {
			t.Skip("feature not present in this SDK: validate")
		}
		called := 0
		onInvalid := func(map[string]any) { called++; panic("onInvalid failure") }
		client := sdk.TestSDK(nil, atPath(map[string]any{
			"feature": map[string]any{"validate": map[string]any{"active": true, "onInvalid": onInvalid}},
		}))
		_, err := client.WorkspacePolicy(nil).Load(map[string]any{"mode": 1}, nil)
		if sdkerr, ok := err.(*core.CodagError); !ok || "validate_failed" != sdkerr.Code {
			t.Fatalf("expected validate_failed, got %v", err)
		}
		if 1 != called {
			t.Fatalf("expected onInvalid once, got %d call(s)", called)
		}
	})

	t.Run("basic", func(tt *testing.T) {
		var t testing.TB = tt
		setup := workspace_policyBasicSetup(nil)
		// Per-op sdk-test-control.json skip — basic test exercises a flow
		// with multiple ops; skipping any op skips the whole flow.
		_mode := "unit"
		if setup.live {
			_mode = "live"
		}
		for _, _op := range []string{"update", "load"} {
			if _shouldSkip, _reason := isControlSkipped("entityOp", "workspace_policy." + _op, _mode); _shouldSkip {
				if _reason == "" {
					_reason = "skipped via sdk-test-control.json"
				}
				t.Skip(_reason)
				return
			}
		}
		if setup.live && os.Getenv("VOXGIG_GETONLY_GUARD") == "TRUE" {
			t.Log("LIVE STEP {\"id\":\"workspace_policy.update.0\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs PUT /v1/workspace/policy\"}")
		client := setup.client
		_ = client

		// Bootstrap entity data from existing test data (no create step in flow).
		workspacePolicyRef01DataRaw := vs.Items(core.ToMapAny(vs.GetPath(setup.data, "existing.workspace_policy")))
		var workspacePolicyRef01Data map[string]any
		if len(workspacePolicyRef01DataRaw) > 0 {
			workspacePolicyRef01Data = core.ToMapAny(workspacePolicyRef01DataRaw[0][1])
		}
		// Discard guards against Go's unused-var check when the flow's steps
		// happen not to consume the bootstrap data (e.g. list-only flows).
		_ = workspacePolicyRef01Data

		if setup.live {
			livePace()
		}
		// LOAD
		workspacePolicyRef01Ent := client.WorkspacePolicy(nil)
		workspacePolicyRef01MatchDt0 := map[string]any{}
		workspacePolicyRef01DataDt0Loaded, err := workspacePolicyRef01Ent.Load(workspacePolicyRef01MatchDt0, nil)
		if err != nil {
			t.Fatalf("load failed: %v", err)
		}
		if workspacePolicyRef01DataDt0Loaded == nil {
			t.Fatal("expected load result to be non-nil")
		}

		return
		}

		client := setup.client
		_ = client

		// Bootstrap entity data from existing test data (no create step in flow).
		workspacePolicyRef01DataRaw := vs.Items(core.ToMapAny(vs.GetPath(setup.data, "existing.workspace_policy")))
		var workspacePolicyRef01Data map[string]any
		if len(workspacePolicyRef01DataRaw) > 0 {
			workspacePolicyRef01Data = core.ToMapAny(workspacePolicyRef01DataRaw[0][1])
		}
		// Discard guards against Go's unused-var check when the flow's steps
		// happen not to consume the bootstrap data (e.g. list-only flows).
		_ = workspacePolicyRef01Data

		if setup.live {
			livePace()
		}
		// UPDATE
		workspacePolicyRef01Ent := client.WorkspacePolicy(nil)
		workspacePolicyRef01DataUp0Up := map[string]any{
		}

		workspacePolicyRef01MarkdefUp0Name := "mode"
		workspacePolicyRef01MarkdefUp0Value := fmt.Sprintf("Mark01-workspace_policy_ref01_%d", setup.now)
		workspacePolicyRef01DataUp0Up[workspacePolicyRef01MarkdefUp0Name] = workspacePolicyRef01MarkdefUp0Value

		workspacePolicyRef01ResdataUp0Result, err := workspacePolicyRef01Ent.Update(workspacePolicyRef01DataUp0Up, nil)
		if err != nil {
			t.Fatalf("update failed: %v", err)
		}
		workspacePolicyRef01ResdataUp0 := core.ToMapAny(entityData(workspacePolicyRef01ResdataUp0Result))
		if workspacePolicyRef01ResdataUp0 == nil {
			t.Fatal("expected update result to be a map")
		}
		if workspacePolicyRef01ResdataUp0[workspacePolicyRef01MarkdefUp0Name] != workspacePolicyRef01MarkdefUp0Value {
			t.Fatalf("expected %s to be updated, got %v", workspacePolicyRef01MarkdefUp0Name, workspacePolicyRef01ResdataUp0[workspacePolicyRef01MarkdefUp0Name])
		}

		if setup.live {
			livePace()
		}
		// LOAD
		workspacePolicyRef01MatchDt0 := map[string]any{}
		workspacePolicyRef01DataDt0Loaded, err := workspacePolicyRef01Ent.Load(workspacePolicyRef01MatchDt0, nil)
		if err != nil {
			t.Fatalf("load failed: %v", err)
		}
		if workspacePolicyRef01DataDt0Loaded == nil {
			t.Fatal("expected load result to be non-nil")
		}

	})
}

func workspace_policyBasicSetup(extra map[string]any) *entityTestSetup {
	loadEnvLocal()

	_, filename, _, _ := runtime.Caller(0)
	dir := filepath.Dir(filename)

	entityDataFile := filepath.Join(dir, "..", "..", ".sdk", "test", "entity", "workspace_policy", "WorkspacePolicyTestData.json")

	entityDataSource, err := os.ReadFile(entityDataFile)
	if err != nil {
		panic("failed to read workspace_policy test data: " + err.Error())
	}

	var entityData map[string]any
	if err := json.Unmarshal(entityDataSource, &entityData); err != nil {
		panic("failed to parse workspace_policy test data: " + err.Error())
	}

	options := map[string]any{}
	options["entity"] = entityData["existing"]

	client := sdk.TestSDK(options, atPath(extra))

	// Generate idmap via transform, matching TS pattern.
	idmap, _ := vs.Transform(
		[]any{"workspace_policy01", "workspace_policy02", "workspace_policy03"},
		map[string]any{
			"`$PACK`": []any{"", map[string]any{
				"`$KEY`": "`$COPY`",
				"`$VAL`": []any{"`$FORMAT`", "upper", "`$COPY`"},
			}},
		},
	)

	// Whether *_ENTID supplied the idmap, read before envOverride consumes it:
	// without it, the ids a live flow binds are the fixture's synthetic ones.
	entidEnvRaw := os.Getenv("CODAG_TEST_WORKSPACE_POLICY_ENTID")
	idmapOverridden := entidEnvRaw != "" && strings.HasPrefix(strings.TrimSpace(entidEnvRaw), "{")

	env := envOverride(map[string]any{
		"CODAG_TEST_WORKSPACE_POLICY_ENTID": idmap,
		"CODAG_TEST_LIVE":      "FALSE",
		"CODAG_TEST_EXPLAIN":   "FALSE",
		"CODAG_APIKEY":         "",
	})

	idmapResolved := core.ToMapAny(env["CODAG_TEST_WORKSPACE_POLICY_ENTID"])
	if idmapResolved == nil {
		idmapResolved = core.ToMapAny(idmap)
	}

	if env["CODAG_TEST_LIVE"] == "TRUE" {
		// An empty map, not a nil one: Merge returns nil when its last entry
		// is nil, and BasicSetup is normally called with no extras - so a
		// bare nil silently discarded the apikey and server values below.
		extraOpts := extra
		if extraOpts == nil {
			extraOpts = map[string]any{}
		}

		mergedOpts := vs.Merge([]any{
			// liveClientOptions() FIRST, so the generated fields below win:
			// sdk-test-control.json's test.client.options adds to the live
			// client, it does not redirect it.
			liveClientOptions(),
			map[string]any{
				"apikey": env["CODAG_APIKEY"],
			},
			extraOpts,
		})
		client = newClient(atPath(core.ToMapAny(mergedOpts)))
	}

	live := env["CODAG_TEST_LIVE"] == "TRUE"
	return &entityTestSetup{
		client:        client,
		data:          entityData,
		idmap:         idmapResolved,
		env:           env,
		explain:       env["CODAG_TEST_EXPLAIN"] == "TRUE",
		live:          live,
		syntheticOnly: live && !idmapOverridden,
		now:           time.Now().UnixMilli(),
	}
}
