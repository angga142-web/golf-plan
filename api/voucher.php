<?php
/* Parkutut member voucher check. POST JSON {code:"..."} -> {ok:true, valid:true|false}.
   The list lives here because PHP source is never sent to the browser. To add or stop a voucher, edit $CODES (case does not matter). */
$CODES = ['SERAYA'];

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit('{"ok":false,"error":"method"}'); }
$in = json_decode(file_get_contents('php://input', false, null, 0, 2000), true);
$code = is_array($in) && isset($in['code']) && is_string($in['code']) ? strtoupper(trim($in['code'])) : '';
$valid = $code !== '' && in_array($code, $CODES, true);
if (!$valid) sleep(1);   // slows down guessing
echo json_encode(['ok' => true, 'valid' => $valid]);
