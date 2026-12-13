<?php
declare(strict_types=1);

// Codag SDK exists test

require_once __DIR__ . '/../codag_sdk.php';

use PHPUnit\Framework\TestCase;

class ExistsTest extends TestCase
{
    public function test_create_test_sdk(): void
    {
        $testsdk = CodagSDK::test(null, null);
        $this->assertNotNull($testsdk);
    }
}
