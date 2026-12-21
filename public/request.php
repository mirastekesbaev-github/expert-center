<?php
declare(strict_types=1);

header('Cache-Control: no-store');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    http_response_code(405);
    return;
}

$contentType = strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0]));
if ($contentType !== 'application/json') {
    http_response_code(415);
    return;
}

$bodyLimit = 16384;
$body = file_get_contents('php://input', false, null, 0, $bodyLimit + 1);
if ($body === false || strlen($body) > $bodyLimit) {
    http_response_code($body === false ? 400 : 413);
    return;
}

$request = json_decode($body, true);
if (json_last_error() !== JSON_ERROR_NONE) {
    http_response_code(400);
    return;
}

$name = is_string($request['name'] ?? null) ? trim($request['name']) : '';
$phone = $request['phone'] ?? '';
$problem = $request['problem'] ?? '';
$locale = $request['locale'] ?? 'ru';
if (
    !preg_match("/^\p{L}[\p{L}\p{M} '’.-]{0,49}$/uD", $name)
    || preg_match_all('/\p{L}/u', $name) < 2
    || !is_string($phone) || !preg_match('/^\+7[0-9]{10}$/D', $phone)
    || !is_string($problem) || !preg_match('/\A.{0,2000}\z/us', $problem)
    || !in_array($locale, ['ru', 'kk'], true)
) {
    http_response_code(422);
    return;
}

$recipient = is_file(__DIR__ . '/stage-auth.config.php')
    ? 'mirastekesbaev@gmail.com'
    : 'expertdysoncenter17@gmail.com';
$subject = '=?UTF-8?B?' . base64_encode('Expert Center: Новая заявка') . '?=';
$problem = trim($problem);
$message = "Имя: $name\nНомер: $phone\nСообщение: " . ($problem === '' ? 'Не указано' : $problem) . "\n";

$headers = [
    'From' => 'Expert Center <no-reply@expert-center.kz>',
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
];
$queued = @mail(
    $recipient,
    $subject,
    chunk_split(base64_encode($message)),
    $headers
);
if (!$queued) {
    error_log('Expert Center request: the mail transport rejected the message.');
}
http_response_code($queued ? 204 : 502);
