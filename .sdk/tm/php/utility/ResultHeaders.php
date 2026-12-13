<?php
declare(strict_types=1);

// Codag SDK utility: result_headers

class CodagResultHeaders
{
    /**
     * @param CodagContext $ctx
     * @return ?CodagResult
     */
    public static function call(CodagContext $ctx): ?CodagResult
    {
        $response = $ctx->response;
        $result = $ctx->result;
        if ($result) {
            if ($response && is_array($response->headers)) {
                $result->headers = $response->headers;
            } else {
                $result->headers = [];
            }
        }
        return $result;
    }
}
