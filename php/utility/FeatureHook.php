<?php
declare(strict_types=1);

// Codag SDK utility: feature_hook

class CodagFeatureHook
{
    /**
     * @param CodagContext $ctx
     * @param string $name
     * @return void
     */
    public static function call(CodagContext $ctx, string $name): void
    {
        if (!$ctx->client) {
            return;
        }
        $features = $ctx->client->features ?? null;
        if (!$features) {
            return;
        }
        foreach ($features as $f) {
            if (method_exists($f, $name)) {
                $f->$name($ctx);
            }
        }
    }
}
