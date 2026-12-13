<?php
declare(strict_types=1);

// Codag SDK utility: multipart codec

require_once __DIR__ . '/../Binary.php';

class CodagMultipartCodec
{
    public const MEDIA = 'multipart/form-data';
    public const OCTET = 'application/octet-stream';

    /**
     * @param CodagContext $ctx
     * @return string
     */
    public static function boundary(CodagContext $ctx): string
    {
        return bin2hex(random_bytes(16));
    }

    // Inside a quoted header parameter nothing may end the quote or the line.
    /**
     * @param string $text
     * @return string
     */
    public static function quoted(string $text): string
    {
        return strtr($text, ['\\' => '%5C', '"' => '%22', "\r" => '%0D', "\n" => '%0A']);
    }

    // A local path never leaves: only its last segment, and nothing for an empty one.
    /**
     * @param mixed $name
     * @return ?string
     */
    public static function baseName(mixed $name): ?string
    {
        if (!is_string($name)) {
            return null;
        }
        $parts = preg_split('/[\\\\\/]/', $name);
        $base = (string)end($parts);
        return '' === $base ? null : $base;
    }

    private static function filePart(CodagContext $ctx, string $name, array $field, mixed $value): array|CodagError
    {
        $content = $value;
        $filename = null;
        $type = null;
        if (CodagBinaryUtility::isSource($value)) {
            $content = $value instanceof CodagBinarySource ? $value->data : $value;
            $filename = self::baseName($value->name);
            $type = $value->type;
        }
        if (CodagBinaryUtility::isStream($content)) {
            return $ctx->make_error('binary_feature_inactive', "The multipart field \"{$name}\" holds a " .
                'stream, which needs the binary feature: pass bytes, a Blob or a source.');
        }
        return [
            'name' => $name,
            'filename' => $filename,
            'type' => $type ?? $field['media'] ?? self::OCTET,
            'content' => CodagBinaryUtility::isSource($content) ? $content :
                CodagBinaryUtility::toBytes($content),
        ];
    }

    private static function textPart(string $name, array $field, mixed $value): array
    {
        return ['name' => $name, 'filename' => null, 'type' => $field['media'] ?? null,
            'content' => CodagBinaryUtility::toBytes($value)];
    }

    /**
     * @param CodagContext $ctx
     * @param mixed $data
     * @param array<string, mixed> $lifted
     * @return array{type: string, body: string}|CodagError
     */
    public static function encode(CodagContext $ctx, mixed $data, array $lifted): array|CodagError
    {
        $body = \Voxgig\Struct\Struct::getprop($ctx->point, 'body');
        $boundary = (string)($ctx->utility->multipart_boundary)($ctx);
        $out = [];

        foreach (CodagBinaryUtility::bodyItems($body, $data, $lifted) as $item) {
            $part = $item['binary']
                ? self::filePart($ctx, $item['name'], $item['field'], $item['value'])
                : self::textPart($item['name'], $item['field'], $item['value']);
            if ($part instanceof CodagError) {
                return $part;
            }
            if (is_string($part['type']) && 1 === preg_match('/[\r\n]/', $part['type'])) {
                return $ctx->make_error('binary_source_refused',
                    "The media type of the multipart field \"{$item['name']}\" contains a line break.");
            }
            $out[] = "--{$boundary}\r\nContent-Disposition: form-data; name=\"" . self::quoted($part['name']) . '"' .
                (null === $part['filename'] ? '' : '; filename="' . self::quoted($part['filename']) . '"') . "\r\n" .
                (null === $part['type'] ? '' : "Content-Type: {$part['type']}\r\n") . "\r\n";
            $out[] = $part['content'];
            $out[] = "\r\n";
        }
        $out[] = "--{$boundary}--\r\n";

        $media = \Voxgig\Struct\Struct::getprop($body, 'media');
        $declared = is_string($media) ? trim(explode(';', $media)[0]) : '';
        $type = ('' === $declared ? self::MEDIA : $declared) . '; boundary=' . $boundary;
        foreach ($out as $chunk) {
            if (CodagBinaryUtility::isSource($chunk)) {
                return ['type' => $type, 'body' => new CodagBodyPlan($out, $type)];
            }
        }
        return ['type' => $type, 'body' => implode('', $out)];
    }
}
