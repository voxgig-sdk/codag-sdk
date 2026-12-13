# Codag SDK utility: make_context

from __future__ import annotations
from typing import Any

from projectname_sdk.core.context import CodagContext


def make_context_util(ctxmap: dict[str, Any] | None,
                      basectx: CodagContext | None) -> CodagContext:
    return CodagContext(ctxmap, basectx)
