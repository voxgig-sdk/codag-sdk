# Codag SDK feature factory

from codag_sdk.feature.base_feature import CodagBaseFeature
from codag_sdk.feature.debug_feature import CodagDebugFeature
from codag_sdk.feature.idempotency_feature import CodagIdempotencyFeature
from codag_sdk.feature.metrics_feature import CodagMetricsFeature
from codag_sdk.feature.paging_feature import CodagPagingFeature
from codag_sdk.feature.ratelimit_feature import CodagRatelimitFeature
from codag_sdk.feature.retry_feature import CodagRetryFeature
from codag_sdk.feature.secrets_feature import CodagSecretsFeature
from codag_sdk.feature.test_feature import CodagTestFeature
from codag_sdk.feature.timeout_feature import CodagTimeoutFeature


_FEATURES = {
    "base": lambda: CodagBaseFeature(),
    "debug": lambda: CodagDebugFeature(),
    "idempotency": lambda: CodagIdempotencyFeature(),
    "metrics": lambda: CodagMetricsFeature(),
    "paging": lambda: CodagPagingFeature(),
    "ratelimit": lambda: CodagRatelimitFeature(),
    "retry": lambda: CodagRetryFeature(),
    "secrets": lambda: CodagSecretsFeature(),
    "test": lambda: CodagTestFeature(),
    "timeout": lambda: CodagTimeoutFeature(),
}


def _make_feature(name):
    factory = _FEATURES.get(name)
    if factory is not None:
        return factory()
    return _FEATURES["base"]()


# True when this SDK was generated with the named feature class - the
# constructor's tolerance for extend-carried features reads this (an
# active name with no generated class must not become a BaseFeature
# stray when an extend instance carries it).
def _has_feature(name):
    return name in _FEATURES
