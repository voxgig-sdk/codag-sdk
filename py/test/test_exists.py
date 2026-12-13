# Codag SDK exists test

import pytest
from codag_sdk import CodagSDK


class TestExists:

    def test_should_create_test_sdk(self):
        testsdk = CodagSDK.test(None, None)
        assert testsdk is not None
