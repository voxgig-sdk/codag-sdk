<?php
declare(strict_types=1);

// Codag SDK base feature

class CodagBaseFeature
{
    public string $version;
    public string $name;
    public bool $active;

    // Positions this feature when added via the client `extend` option:
    // "__before__" / "__after__" / "__replace__" name an already-added
    // feature (mirrors the ts feature `_options`). Declared so setting it
    // on an extension instance avoids the dynamic-property deprecation.
    public ?array $_options = null;

    public function __construct()
    {
        $this->version = '0.0.1';
        $this->name = 'base';
        $this->active = true;
    }

    public function get_version(): string { return $this->version; }
    public function get_name(): string { return $this->name; }
    public function get_active(): bool { return $this->active; }

    public function init(CodagContext $ctx, array $options): void {}

    // Waits $ms as $sleep would, polling the call's signal; true when it
    // cancelled.
    protected function _wait(mixed $ms, mixed $sleep, array $fetchdef): bool
    {
        $signal = $fetchdef['signal'] ?? null;
        if (CodagControl::cancelled($signal)) {
            return true;
        }
        if (!is_numeric($ms) || $ms <= 0) {
            return false;
        }
        if (is_callable($sleep)) {
            $sleep($ms);
        } else {
            $end = microtime(true) + $ms / 1000.0;
            while (!CodagControl::cancelled($signal)) {
                $left = $end - microtime(true);
                if ($left <= 0) {
                    break;
                }
                usleep((int)(1000000 * (null === $signal ? $left : min($left, 0.01))));
            }
        }
        return CodagControl::cancelled($signal);
    }

    protected function _aborted(CodagContext $ctx): mixed
    {
        return $ctx->make_error('request_aborted', 'request aborted');
    }
    public function PostConstruct(CodagContext $ctx): void {}
    public function PostConstructEntity(CodagContext $ctx): void {}
    public function SetData(CodagContext $ctx): void {}
    public function GetData(CodagContext $ctx): void {}
    public function GetMatch(CodagContext $ctx): void {}
    public function SetMatch(CodagContext $ctx): void {}
    public function PrePoint(CodagContext $ctx): void {}
    public function PreSpec(CodagContext $ctx): void {}
    public function PreRequest(CodagContext $ctx): void {}
    public function PreResponse(CodagContext $ctx): void {}
    public function PreResult(CodagContext $ctx): void {}
    public function PreDone(CodagContext $ctx): void {}
    public function PreUnexpected(CodagContext $ctx): void {}
}
