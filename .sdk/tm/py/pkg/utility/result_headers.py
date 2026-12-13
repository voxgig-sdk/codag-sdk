# Codag SDK utility: result_headers

from __future__ import annotations
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from projectname_sdk.core.context import CodagContext
    from projectname_sdk.core.result import CodagResult


def result_headers_util(ctx: CodagContext) -> CodagResult | None:
    response = ctx.response
    result = ctx.result

    if result is not None:
        if response is not None and response.headers is not None:
            if isinstance(response.headers, dict):
                result.headers = response.headers
            else:
                result.headers = {}
        else:
            result.headers = {}

    return result
