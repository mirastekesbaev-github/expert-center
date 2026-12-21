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
$problem = $problem === '' ? 'Не указано' : $problem;
$plainText = "Имя: $name\nНомер: $phone\nСообщение: $problem\n";
$htmlName = htmlspecialchars($name, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$htmlPhone = htmlspecialchars($phone, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$htmlProblem = nl2br(htmlspecialchars($problem, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'), false);

$html = <<<HTML
<!doctype html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Expert Center: Новая заявка</title>
</head>
<body style="margin:0;background:#f3ede4;color:#252322;font-family:Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#f3ede4" style="background:#f3ede4;">
    <tr>
      <td align="center" style="padding:24px 12px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#ffffff" style="max-width:560px;background:#ffffff;border:1px solid #e2dfdb;border-top:4px solid #f7a548;border-radius:16px;">
          <tr>
            <td bgcolor="#fdfbf8" style="padding:25px 20px 20px;background:#fdfbf8;border-radius:12px 12px 0 0;">
              <p style="margin:0 0 8px;color:#985226;font-size:14px;font-weight:bold;letter-spacing:0.06em;">Expert Center</p>
              <h1 style="margin:0;color:#252322;font-size:28px;line-height:1.25;">Новая заявка</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 20px 20px;">
              <table aria-label="Данные заявки" width="100%" cellspacing="0" cellpadding="0" style="table-layout:fixed;font-size:16px;line-height:1.5;">
                <tr>
                  <th scope="row" width="96" align="left" valign="top" style="padding:14px 10px 14px 0;border-bottom:1px solid #e9e6e1;color:#625b54;">Имя</th>
                  <td style="padding:14px 0;border-bottom:1px solid #e9e6e1;overflow-wrap:anywhere;word-break:break-word;">$htmlName</td>
                </tr>
                <tr>
                  <th scope="row" align="left" valign="top" style="padding:14px 10px 14px 0;border-bottom:1px solid #e9e6e1;color:#625b54;">Номер</th>
                  <td style="padding:14px 0;border-bottom:1px solid #e9e6e1;"><a href="tel:$htmlPhone" style="color:#985226;font-weight:bold;text-decoration:underline;">$htmlPhone</a></td>
                </tr>
                <tr>
                  <th scope="row" align="left" valign="top" style="padding:14px 10px 6px 0;color:#625b54;">Сообщение</th>
                  <td style="padding:14px 0 6px;overflow-wrap:anywhere;word-break:break-word;">$htmlProblem</td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
HTML;

$boundary = 'expert-center-' . bin2hex(random_bytes(16));
$message = "--$boundary\r\n"
    . "Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($plainText))
    . "--$boundary\r\n"
    . "Content-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($html))
    . "--$boundary--\r\n";
$headers = [
    'From' => 'Expert Center <no-reply@expert-center.kz>',
    'MIME-Version' => '1.0',
    'Content-Type' => 'multipart/alternative; boundary="' . $boundary . '"',
];
$queued = @mail(
    $recipient,
    $subject,
    $message,
    $headers
);
if (!$queued) {
    error_log('Expert Center request: the mail transport rejected the message.');
}
http_response_code($queued ? 204 : 502);
