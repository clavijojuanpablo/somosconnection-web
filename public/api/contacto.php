<?php
/**
 * Contact form endpoint for Hostinger (PHP + mail()).
 *
 * The static site posts here with fetch(); this script validates the message again on the server
 * (the browser checks can be skipped by any bot) and emails it to FORM_TO.
 *
 * Responses are JSON: { ok: true } or { ok: false, error: "<code>" }. The page maps each code to
 * a visible message in its own language, so this file holds no user-facing text.
 *
 * Deliverability: FORM_FROM must be a mailbox of a domain hosted in this Hostinger account
 * (hPanel → Emails). If the domain's mail lives elsewhere (Google Workspace, Microsoft 365…),
 * add Hostinger to its SPF record: include:_spf.mail.hostinger.com
 */

declare(strict_types=1);

const FORM_TO = 'juan.clavijo@somosconnection.com';
const FORM_FROM = 'web@somosconnection.com';
const FORM_FROM_NAME = 'Web Somos Connection';

const ALLOWED_HOSTS = ['somosconnection.com', 'www.somosconnection.com', 'localhost', '127.0.0.1'];
const MIN_FILL_SECONDS = 3;
const MAX_LINKS = 2;
const RATE_LIMIT_SECONDS = 60;
const BLOCKED_PHRASES = [
    'viagra', 'casino', 'bitcoin', 'crypto', 'forex', 'backlinks', 'seo services', 'guest post',
    'buy followers', 'make money', 'porn', 'loan offer',
];

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function reply(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

function field(string $name, int $max): string
{
    $value = isset($_POST[$name]) && is_string($_POST[$name]) ? trim($_POST[$name]) : '';
    // Strip control characters except line breaks and tabs.
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value) ?? '';
    return mb_substr($value, 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, ['ok' => false, 'error' => 'method']);
}

// Only accept posts coming from our own pages.
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$originHost = $origin !== '' ? (parse_url($origin, PHP_URL_HOST) ?: '') : '';
if ($originHost === '' || !in_array(strtolower($originHost), ALLOWED_HOSTS, true)) {
    reply(403, ['ok' => false, 'error' => 'origin']);
}

// 1. Honeypot: a person never sees it. Pretend success so the bot moves on.
if (field('_honey', 200) !== '') {
    reply(200, ['ok' => true]);
}

$name = field('nombre', 80);
$email = field('email', 120);
$whatsapp = field('whatsapp', 30);
$message = field('mensaje', 2000);
$lang = field('lang', 5) === 'en' ? 'en' : 'es';
$page = field('pagina', 200);
$elapsed = (int) field('_t', 12);

// 2. Required fields and formats.
if (mb_strlen($name) < 2 || mb_strlen($message) < 10 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    reply(422, ['ok' => false, 'error' => 'invalid']);
}
if (preg_match('/[\r\n]/', $name . $email . $whatsapp)) {
    reply(422, ['ok' => false, 'error' => 'invalid']);
}

// 3. Too fast to have been typed by a person.
if ($elapsed < MIN_FILL_SECONDS * 1000) {
    reply(422, ['ok' => false, 'error' => 'fast']);
}

// 4. Links and blocked phrases.
if (preg_match_all('~https?://|www\.~i', $message) > MAX_LINKS) {
    reply(422, ['ok' => false, 'error' => 'links']);
}
$haystack = mb_strtolower($name . ' ' . $message);
foreach (BLOCKED_PHRASES as $phrase) {
    if (str_contains($haystack, $phrase)) {
        reply(200, ['ok' => true]);
    }
}

// 5. One message per minute per IP (hashed, kept in the system temp dir).
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$stamp = sys_get_temp_dir() . '/somos-form-' . hash('sha256', $ip . __FILE__);
if (is_file($stamp) && time() - (int) @filemtime($stamp) < RATE_LIMIT_SECONDS) {
    reply(429, ['ok' => false, 'error' => 'rate']);
}

$subject = 'Nuevo mensaje desde somosconnection.com: ' . $name;
$lines = [
    'Nombre: ' . $name,
    'Correo: ' . $email,
    'WhatsApp: ' . ($whatsapp !== '' ? $whatsapp : '-'),
    'Idioma de la web: ' . ($lang === 'en' ? 'inglés' : 'español'),
    'Página: ' . ($page !== '' ? $page : '-'),
    'Fecha: ' . gmdate('Y-m-d H:i') . ' UTC',
    '',
    'Mensaje:',
    $message,
];
$body = implode("\r\n", $lines);

$headers = [
    'From: ' . mb_encode_mimeheader(FORM_FROM_NAME, 'UTF-8') . ' <' . FORM_FROM . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: somosconnection.com',
];

$sent = mail(
    FORM_TO,
    mb_encode_mimeheader($subject, 'UTF-8'),
    $body,
    implode("\r\n", $headers),
    '-f' . FORM_FROM
);

if (!$sent) {
    reply(500, ['ok' => false, 'error' => 'send']);
}

@touch($stamp);
reply(200, ['ok' => true]);
