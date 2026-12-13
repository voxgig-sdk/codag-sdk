<?php
declare(strict_types=1);

// Codag SDK utility: make_context

require_once __DIR__ . '/../core/Context.php';

class CodagMakeContext
{
    /**
     * @param array<string, mixed> $ctxmap
     * @param ?CodagContext $basectx
     * @return CodagContext
     */
    public static function call(array $ctxmap, ?CodagContext $basectx): CodagContext
    {
        return new CodagContext($ctxmap, $basectx);
    }
}
