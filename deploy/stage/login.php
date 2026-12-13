<?php
// Login for stage.expert-center.kz. The deploy (scripts/stage-gate.ts)
// puts this file next to the site together with stage-auth.config.php
// (login, password hash, session token; denied to visitors by .htaccess)
// and the .htaccess rules that send everyone without the cookie here.
// Production (expert-center.kz) gets none of this.
declare(strict_types=1);

$config = require __DIR__ . '/stage-auth.config.php';
$cookie = 'ec_stage';
$lifetime = 60 * 60 * 24 * 30;
$maxFailures = 10;
$lockSeconds = 15 * 60;

header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');

// Back to the page that was asked for, only within this site.
$next = $_GET['next'] ?? ($_POST['next'] ?? '/');
if (!is_string($next) || !preg_match('#^/(?![/\\\\])[A-Za-z0-9/_.\-]*$#', $next)) {
    $next = '/';
}

// Language: ?lang= from the switcher, else the page that was asked for
// (/kz/… → Kazakh). Switching also moves `next` to that language's page.
$lang = $_GET['lang'] ?? ($_POST['lang'] ?? null);
if ($lang !== 'ru' && $lang !== 'kk') {
    $lang = preg_match('#^/kz(/|$)#', $next) ? 'kk' : 'ru';
}
$nextIn = static function (string $to) use ($next): string {
    $path = (string) preg_replace('#^/kz(/|$)#', '/', $next);
    return $to === 'kk' ? '/kz' . $path : $path;
};
$next = $nextIn($lang);

$texts = [
    'ru' => [
        'title' => 'Вход — тестовая версия | Expert Center',
        'badge' => 'Тестовая версия',
        'heading' => 'Вход для просмотра',
        'lead' => 'Здесь видны изменения до публикации на expert-center.kz. Войдите с логином и паролем, которые вам выдали.',
        'login' => 'Логин',
        'password' => 'Пароль',
        'submit' => 'Войти',
        'wrong' => 'Неверный логин или пароль.',
        'locked' => 'Слишком много попыток. Попробуйте через 15 минут.',
        'switcher' => 'Язык сайта',
    ],
    'kk' => [
        'title' => 'Кіру — тест нұсқасы | Expert Center',
        'badge' => 'Тест нұсқасы',
        'heading' => 'Көру үшін кіру',
        'lead' => 'Мұнда expert-center.kz сайтында жарияланғанға дейінгі өзгерістер көрінеді. Сізге берілген логин мен құпиясөзбен кіріңіз.',
        'login' => 'Логин',
        'password' => 'Құпиясөз',
        'submit' => 'Кіру',
        'wrong' => 'Логин немесе құпиясөз қате.',
        'locked' => 'Әрекет тым көп. 15 минуттан кейін қайталап көріңіз.',
        'switcher' => 'Сайт тілі',
    ],
];
$t = $texts[$lang];
$languages = ['ru' => ['RU', 'Русский'], 'kk' => ['KZ', 'Қазақша']];

function setSessionCookie(string $name, string $value, int $expires): void
{
    setcookie($name, $value, [
        'expires' => $expires,
        'path' => '/',
        'secure' => true,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
}

if (isset($_GET['logout'])) {
    setSessionCookie($cookie, '', 1);
    header('Location: /login.php', true, 303);
    exit;
}

// Already signed in: straight to the site.
if (hash_equals($config['token'], (string) ($_COOKIE[$cookie] ?? ''))) {
    header('Location: ' . $next, true, 303);
    exit;
}

// Failed attempts per address, so a password cannot be guessed by brute force.
$attemptsFile = sys_get_temp_dir() . '/ec-stage-' . hash('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? ''));
$attempts = ['count' => 0, 'since' => time()];
$saved = @file_get_contents($attemptsFile);
if (is_string($saved)) {
    $decoded = json_decode($saved, true);
    if (is_array($decoded) && time() - (int) ($decoded['since'] ?? 0) < $lockSeconds) {
        $attempts = ['count' => (int) ($decoded['count'] ?? 0), 'since' => (int) $decoded['since']];
    }
}
$locked = $attempts['count'] >= $maxFailures;

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if ($locked) {
        http_response_code(429);
        $error = $t['locked'];
    } else {
        $login = (string) ($_POST['login'] ?? '');
        $password = (string) ($_POST['password'] ?? '');
        $hash = hash_pbkdf2('sha256', $password, (string) hex2bin($config['salt']), (int) $config['iterations'], 64);
        // Both are checked every time (&, not &&), so timing tells nothing.
        if (hash_equals($config['login'], $login) & hash_equals($config['hash'], $hash)) {
            @unlink($attemptsFile);
            setSessionCookie($cookie, $config['token'], time() + $lifetime);
            header('Location: ' . $next, true, 303);
            exit;
        }
        $attempts['count']++;
        @file_put_contents($attemptsFile, json_encode($attempts), LOCK_EX);
        usleep(random_int(400000, 900000));
        http_response_code(401);
        $error = $t['wrong'];
    }
}

$e = static fn (string $value): string => htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
$loginUrl = static fn (string $to): string => '/login.php?lang=' . $to . '&next=' . rawurlencode($nextIn($to));
?>
<!doctype html>
<html lang="<?= $lang ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="theme-color" content="#171818">
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <title><?= $e($t['title']) ?></title>
  <style>
    /*@fonts@*/
    :root {
      --ink: #252322;
      --amber: #f7a548;
      --amber-hover: #f39a33;
      font-family: 'Onest Variable', system-ui, -apple-system, 'Segoe UI', sans-serif;
      -webkit-font-smoothing: antialiased;
      -webkit-tap-highlight-color: transparent;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      min-height: 100dvh;
      display: grid;
      place-items: center;
      padding: 96px 20px 48px;
      color: #fff;
      background:
        radial-gradient(640px 420px at 50% 50%, rgb(12 11 10 / 0.72), rgb(12 11 10 / 0.55) 55%, rgb(12 11 10 / 0.4)),
        linear-gradient(180deg, rgb(12 11 10 / 0.6), rgb(12 11 10 / 0.35)),
        url('/media/hero.webp') center / cover no-repeat #171818;
    }
    .top {
      position: absolute;
      top: 16px;
      left: 0;
      right: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      width: calc(min(1288px, 100% - 152px) + 56px);
      margin-inline: auto;
      padding: 10px 10px 10px 28px;
    }
    .logo {
      color: #fff;
      font-size: 25px;
      font-weight: 700;
      letter-spacing: -0.01em;
      text-decoration: none;
    }
    .lang-switch {
      --option: 46px;
      position: relative;
      display: inline-grid;
      grid-auto-flow: column;
      grid-auto-columns: var(--option);
      padding: 4px;
      border-radius: 999px;
      background: linear-gradient(180deg, rgb(255 255 255 / 0.16), rgb(255 255 255 / 0.06)) rgb(255 255 255 / 0.1);
      border: 1px solid rgb(255 255 255 / 0.38);
      box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.2), 0 8px 24px rgb(0 0 0 / 0.18);
      backdrop-filter: blur(14px) saturate(140%);
      isolation: isolate;
    }
    .lang-switch__thumb {
      position: absolute;
      inset: 4px auto 4px 4px;
      width: var(--option);
      z-index: -1;
      border-radius: 999px;
      background: linear-gradient(180deg, rgb(255 255 255 / 0.95), rgb(255 255 255 / 0.82));
      box-shadow: 0 4px 14px rgb(0 0 0 / 0.22), 0 0 0 1px rgb(255 255 255 / 0.4);
      transform: translateX(calc(var(--option) * var(--index, 0)));
      transition: transform 0.55s cubic-bezier(0.34, 1.45, 0.5, 1);
    }
    .lang-switch[data-active='1'] .lang-switch__thumb { --index: 1; }
    .lang-switch__option {
      display: grid;
      place-items: center;
      height: 34px;
      border-radius: 999px;
      color: rgb(255 255 255 / 0.72);
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-decoration: none;
      transition: color 0.35s ease, transform 0.2s ease;
    }
    .lang-switch__option:hover { color: #fff; }
    .lang-switch__option:active { transform: scale(0.94); }
    .lang-switch__option[aria-current='true'] { color: var(--ink); }
    .lang-switch__option:focus-visible { outline: 2px solid var(--amber); outline-offset: 2px; }
    .card {
      width: 100%;
      max-width: 420px;
      padding: 36px 32px 32px;
      border-radius: 32px;
      background: linear-gradient(180deg, rgb(255 255 255 / 0.16), rgb(255 255 255 / 0.06)) rgb(255 255 255 / 0.1);
      border: 1px solid rgb(255 255 255 / 0.38);
      box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.2), 0 8px 24px rgb(0 0 0 / 0.18);
      backdrop-filter: blur(14px) saturate(140%);
      animation: card-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .badge {
      display: inline-block;
      margin: 0 0 16px;
      padding: 6px 12px;
      border-radius: 999px;
      background: rgb(247 165 72 / 0.18);
      color: var(--amber);
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    h1 { margin: 0; font-size: 30px; font-weight: 600; line-height: 1.15; letter-spacing: -0.02em; }
    .lead { margin: 10px 0 26px; font-size: 15px; line-height: 1.5; color: rgb(255 255 255 / 0.75); }
    label { display: grid; gap: 8px; margin-bottom: 16px; font-size: 14px; color: rgb(255 255 255 / 0.85); }
    input {
      height: 52px;
      padding: 0 18px;
      border-radius: 16px;
      border: 1px solid rgb(255 255 255 / 0.3);
      background: rgb(255 255 255 / 0.1);
      color: #fff;
      font: inherit;
      font-size: 16px;
      outline: none;
      transition: border-color 0.2s, background-color 0.2s;
    }
    input:focus { border-color: var(--amber); background: rgb(255 255 255 / 0.16); }
    .error {
      margin: 0 0 16px;
      padding: 12px 16px;
      border-radius: 14px;
      background: rgb(220 70 50 / 0.22);
      border: 1px solid rgb(255 120 100 / 0.45);
      font-size: 14px;
      animation: shake 0.4s ease;
    }
    button {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      width: 100%;
      height: 56px;
      margin-top: 8px;
      border: 0;
      border-radius: 999px;
      background: var(--amber);
      color: var(--ink);
      font: inherit;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 10px 30px rgb(247 165 72 / 0.45), 0 0 0 1px rgb(255 255 255 / 0.25) inset;
      transition: background-color 0.2s, transform 0.2s;
    }
    button:active { transform: translateY(1px); }
    @media (hover: hover) { button:hover { background: var(--amber-hover); } }
    @keyframes card-in { from { opacity: 0; transform: translateY(20px); } }
    @keyframes shake { 20%, 60% { transform: translateX(-5px); } 40%, 80% { transform: translateX(5px); } }
    @media (max-width: 1100px) {
      .top { inset: 10px 12px auto; width: auto; margin-inline: 0; padding-left: 22px; }
    }
    @media (max-width: 700px) {
      .top { inset: 8px 10px auto; padding: 8px 8px 8px 18px; }
      .logo { font-size: 21px; }
      .lang-switch { --option: 40px; }
      .lang-switch__option { height: 32px; font-size: 12px; }
      .card { padding: 28px 22px 24px; border-radius: 28px; }
      h1 { font-size: 26px; }
    }
    @media (prefers-reduced-motion: reduce) { .card, .error { animation: none; } .lang-switch__thumb { transition: none; } }
  </style>
</head>
<body>
  <header class="top">
    <a class="logo" href="<?= $e($loginUrl($lang)) ?>">Expert Center</a>
    <nav class="lang-switch" aria-label="<?= $e($t['switcher']) ?>" data-active="<?= $lang === 'kk' ? '1' : '0' ?>">
      <span class="lang-switch__thumb" aria-hidden="true"></span>
      <?php foreach ($languages as $code => [$label, $name]) : ?>
        <a class="lang-switch__option" href="<?= $e($loginUrl($code)) ?>" hreflang="<?= $code ?>" lang="<?= $code ?>" title="<?= $e($name) ?>" aria-label="<?= $e($name) ?>"<?= $code === $lang ? ' aria-current="true"' : '' ?>><?= $label ?></a>
      <?php endforeach; ?>
    </nav>
  </header>
  <main class="card">
    <p class="badge"><?= $e($t['badge']) ?></p>
    <h1><?= $e($t['heading']) ?></h1>
    <p class="lead"><?= $e($t['lead']) ?></p>
    <?php if ($error !== '') : ?>
      <p class="error" role="alert"><?= $e($error) ?></p>
    <?php endif; ?>
    <form method="post" action="/login.php">
      <input type="hidden" name="next" value="<?= $e($next) ?>">
      <input type="hidden" name="lang" value="<?= $lang ?>">
      <label><?= $e($t['login']) ?>
        <input name="login" autocomplete="username" autocapitalize="none" spellcheck="false" required autofocus>
      </label>
      <label><?= $e($t['password']) ?>
        <input name="password" type="password" autocomplete="current-password" required>
      </label>
      <button type="submit"><?= $e($t['submit']) ?>
        <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 8h13M10 3.5 14.5 8 10 12.5"/></svg>
      </button>
    </form>
  </main>
  <script>
    // The thumb glides to the chosen language before the page reloads in it.
    document.querySelectorAll('.lang-switch__option').forEach(function (link, index) {
      link.addEventListener('click', function (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0 || link.hasAttribute('aria-current')) return;
        event.preventDefault();
        link.parentNode.setAttribute('data-active', String(index));
        setTimeout(function () { location.href = link.href; }, 260);
      });
    });
  </script>
</body>
</html>
