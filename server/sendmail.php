<?php
// =========================================================
// WEBSITE ENQUIRY -> email to every address in MMW_MAIL_TO
// Called by the site's enquiry forms (popup, product pages,
// contact and home page) with fetch(), Accept: application/json.
// =========================================================

require_once __DIR__ . '/mail-config.php';
require_once __DIR__ . '/smtp-send.php';

// Defaults for settings mail-config.php may leave out.
if (!defined('MMW_GOOGLE_RELAY_URL')) define('MMW_GOOGLE_RELAY_URL', '');
if (!defined('MMW_SMTP_HOST')) define('MMW_SMTP_HOST', '');   // empty = use the server's own mail()
if (!defined('MMW_SMTP_PORT')) define('MMW_SMTP_PORT', 465);
if (!defined('MMW_SMTP_USER')) define('MMW_SMTP_USER', '');
if (!defined('MMW_SMTP_PASS')) define('MMW_SMTP_PASS', '');
// Leads log and flood-protection counters: outside the web folder when the host
// allows it (one level above public_html), else in ./cache.
if (!defined('MMW_PRIVATE_DIR')) {
    $mmw_outside = dirname(__DIR__) . '/mmw-private';
    if (!is_dir($mmw_outside) && !@mkdir($mmw_outside, 0750, true)) {
        $mmw_outside = __DIR__ . '/cache';
        if (!is_dir($mmw_outside)) @mkdir($mmw_outside, 0750, true);
    }
    define('MMW_PRIVATE_DIR', $mmw_outside);
}

header('Content-Type: application/json; charset=UTF-8');
header('X-Robots-Tag: noindex, nofollow');

// Indian time in the log and in the mails.
date_default_timezone_set('Asia/Kolkata');

function clean_header($value)
{
    return trim(preg_replace('/[\r\n]+/', ' ', (string) $value));
}

function escape_html($value)
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

/**
 * Writes one line to sendmail-log.txt in two places:
 *  - next to this file, easy to open in the File Manager. Only when .htaccess is there,
 *    because .htaccess is what stops strangers from opening the log in a browser;
 *  - in the private folder, as a backup when the website files are replaced.
 */
function log_mail($message)
{
    $line = '[' . date('Y-m-d H:i:s') . '] ' . clean_header($message) . PHP_EOL;
    $folders = [MMW_PRIVATE_DIR];
    // Not in the local preview: a test log in /out would overwrite the live one on upload.
    if (PHP_SAPI !== 'cli-server' && is_file(__DIR__ . '/.htaccess')) $folders[] = __DIR__;
    foreach ($folders as $folder) {
        @file_put_contents($folder . '/sendmail-log.txt', $line, FILE_APPEND | LOCK_EX);
    }
}

$wants_json = stripos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;

/** Ends the request with an error for the visitor. */
function mmw_fail(int $status, string $msg, bool $wants_json): void
{
    http_response_code($status);
    if ($wants_json) {
        exit(json_encode(['success' => false, 'message' => $msg]));
    }
    header('Content-Type: text/html; charset=UTF-8');
    exit('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Please check the form</title>'
        . '<div style="font-family:Arial,sans-serif;max-width:520px;margin:60px auto;padding:24px;border:1px solid #ddd;border-radius:8px">'
        . '<h2 style="color:#402515;margin-top:0">Please check the form</h2><p>' . escape_html($msg) . '</p>'
        . '<p><a href="javascript:history.back()" style="color:#A87C0C;font-weight:bold">&larr; Go back and correct it</a></p></div>');
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    mmw_fail(405, 'Invalid request method.', $wants_json);
}

// =========================================================
// FORM VALUES
// =========================================================

$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$phone = trim($_POST['phone_full'] ?? $_POST['phone'] ?? '');
$country_code = trim($_POST['country_code'] ?? '+91');
$company = trim($_POST['company'] ?? '');
$location = trim($_POST['location'] ?? '');
$product = trim($_POST['product_name'] ?? $_POST['product'] ?? '');
$product_url = trim($_POST['product_url'] ?? '');
$message = trim($_POST['message'] ?? '');
$subject = trim($_POST['subject'] ?? '');

// Only keep a page address of this website.
if ($product_url !== '' && !preg_match('#^https?://(www\.)?mahindramachine\.com(/|$)#i', $product_url)) {
    $product_url = '';
}

$client_ip = trim((string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown'));
if (!filter_var($client_ip, FILTER_VALIDATE_IP)) {
    $client_ip = 'unknown';
}

// Flood protection: at most 5 enquiries per IP address in 10 minutes.
$mmw_rate_dir = MMW_PRIVATE_DIR . '/form-rate';
if (is_dir($mmw_rate_dir) || @mkdir($mmw_rate_dir, 0750, true)) {
    $mmw_rate_file = $mmw_rate_dir . '/' . hash('sha256', $client_ip) . '.txt';
    $mmw_now = time();
    $mmw_hits = array_filter(
        array_map('intval', explode(',', (string) @file_get_contents($mmw_rate_file))),
        static fn ($t) => $t > $mmw_now - 600
    );
    if (count($mmw_hits) >= 5) {
        log_mail('Rate limited: IP ' . $client_ip);
        header('Retry-After: 600');
        mmw_fail(429, 'Too many enquiries from your connection. Please wait a few minutes and try again, or call +91 99884 40777.', $wants_json);
    }
    $mmw_hits[] = $mmw_now;
    @file_put_contents($mmw_rate_file, implode(',', $mmw_hits), LOCK_EX);
}

// =========================================================
// VALIDATION
// =========================================================

// Spam trap: visitors never see the hidden "website" field, bots fill every field.
if (trim((string) ($_POST['mmw_contact_url'] ?? '')) !== '') {
    log_mail('Spam blocked (hidden field filled): ' . $name . ' <' . $email . '> | IP: ' . $client_ip);
    if ($wants_json) exit(json_encode(['success' => true, 'message' => 'Enquiry sent successfully.']));
    header('Location: /thank-you', true, 303);
    exit;
}

if ($location === '') $location = 'Not specified';
if ($product === '') $product = 'General Enquiry';
if ($message === '') $message = 'No message entered.';

if ($name === '' || $email === '' || $phone === '') {
    log_mail('Rejected (missing name/email/phone): ' . $name . ' <' . $email . '> | Phone: ' . $phone . ' | IP: ' . $client_ip);
    mmw_fail(422, 'Please fill all required fields.', $wants_json);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    log_mail('Rejected (invalid email): ' . $name . ' <' . $email . '> | IP: ' . $client_ip);
    mmw_fail(422, 'Please enter a valid email address.', $wants_json);
}

$phone_digits = preg_replace('/\D+/', '', $phone);
if (!preg_match('/^[0-9]{6,15}$/', $phone_digits)) {
    log_mail('Rejected (invalid phone): ' . $name . ' <' . $email . '> | Phone: ' . $phone . ' | IP: ' . $client_ip);
    mmw_fail(422, 'Please enter a valid mobile number.', $wants_json);
}
$country_code = '+' . preg_replace('/\D+/', '', $country_code);
$full_phone = $country_code . ' ' . $phone_digits;

/** True when a word looks like random keyboard typing (e.g. "vbjaidsnchsdfhikaw"). */
function mmw_is_gibberish_word(string $word): bool
{
    $w = mb_strtolower(preg_replace('/[^\p{L}]/u', '', $word));
    if ($w === '' || !preg_match('/^[a-z]+$/', $w)) return false;
    if (preg_match('/(.)\1{3,}/', $w)) return true;
    if (preg_match('/[bcdfghjklmnpqrstvwxz]{5,}/', $w)) return true;
    if (strlen($w) >= 4 && !preg_match('/[aeiouy]/', $w)) return true;
    if (strlen($w) > 22) return true;
    return false;
}

$mmw_detail = $name . ' <' . $email . '> | Phone: ' . $full_phone . ' | IP: ' . $client_ip;
function mmw_reject(string $reason, string $msg, bool $wants_json, string $detail): void
{
    log_mail('Rejected (' . $reason . '): ' . $detail);
    mmw_fail(422, $msg, $wants_json);
}

// Name
$name = preg_replace('/\s+/u', ' ', $name);
if (mb_strlen($name) < 2 || mb_strlen($name) > 60 || !preg_match("/^[\p{L}][\p{L}\p{M} .'\-]*$/u", $name)) {
    mmw_reject('name format', 'Please enter your real name using letters only (2 to 60 characters).', $wants_json, $mmw_detail);
}
foreach (explode(' ', $name) as $mmw_word) {
    if (mmw_is_gibberish_word($mmw_word)) {
        mmw_reject('name gibberish', 'Please enter your real name.', $wants_json, $mmw_detail);
    }
}

// Mobile: national number, without the country code
$mmw_national = $phone_digits;
$mmw_cc = preg_replace('/\D+/', '', $country_code);
if ($mmw_cc !== '' && strpos($mmw_national, $mmw_cc) === 0 && strlen($mmw_national) > strlen($mmw_cc) + 6) {
    $mmw_national = substr($mmw_national, strlen($mmw_cc));
}
$mmw_national = ltrim($mmw_national, '0');
if ($mmw_cc === '91') {
    if (!preg_match('/^[6-9][0-9]{9}$/', $mmw_national)) {
        mmw_reject('phone india', 'Please enter a valid 10-digit Indian mobile number (starting with 6, 7, 8 or 9).', $wants_json, $mmw_detail);
    }
} elseif (!preg_match('/^[0-9]{6,14}$/', $mmw_national)) {
    mmw_reject('phone length', 'Please enter a valid mobile number (6 to 14 digits, without the country code).', $wants_json, $mmw_detail);
}
if (preg_match('/^(\d)\1+$/', $mmw_national) || in_array($mmw_national, ['1234567890', '0123456789', '9876543210', '1234567', '12345678', '123456789'], true)) {
    mmw_reject('phone fake', 'Please enter your real mobile number.', $wants_json, $mmw_detail);
}
$full_phone = '+' . $mmw_cc . ' ' . $mmw_national;

// Email
$email = mb_strtolower($email);
if (mb_strlen($email) > 100) {
    mmw_reject('email length', 'Please enter a valid email address.', $wants_json, $mmw_detail);
}
$mmw_domain = substr(strrchr($email, '@') ?: '', 1);
$mmw_typos = ['gmial.com' => 'gmail.com', 'gmai.com' => 'gmail.com', 'gamil.com' => 'gmail.com', 'gmil.com' => 'gmail.com', 'gmail.co' => 'gmail.com',
    'gmail.con' => 'gmail.com', 'gmail.cm' => 'gmail.com', 'gnail.com' => 'gmail.com', 'yaho.com' => 'yahoo.com', 'yahoo.co' => 'yahoo.com',
    'yahooo.com' => 'yahoo.com', 'hotmial.com' => 'hotmail.com', 'hotmai.com' => 'hotmail.com', 'outlok.com' => 'outlook.com', 'rediffmial.com' => 'rediffmail.com'];
if (isset($mmw_typos[$mmw_domain])) {
    mmw_reject('email typo', 'Please check your email address. Did you mean ' . $mmw_typos[$mmw_domain] . '?', $wants_json, $mmw_detail);
}
$mmw_disposable = ['mailinator.com', 'yopmail.com', 'guerrillamail.com', 'sharklasers.com', '10minutemail.com', 'tempmail.com', 'temp-mail.org',
    'trashmail.com', 'getnada.com', 'dispostable.com', 'maildrop.cc', 'throwawaymail.com', 'fakeinbox.com', 'mintemail.com', 'emailondeck.com', 'mohmal.com'];
if (in_array($mmw_domain, $mmw_disposable, true)) {
    mmw_reject('email disposable', 'Please use your regular email address (temporary email addresses are not accepted).', $wants_json, $mmw_detail);
}
if ($mmw_domain === '' || (function_exists('checkdnsrr') && !checkdnsrr($mmw_domain, 'MX') && !checkdnsrr($mmw_domain, 'A'))) {
    mmw_reject('email domain', 'This email address cannot receive mail. Please check the spelling.', $wants_json, $mmw_detail);
}

// =========================================================
// THE EMAIL (plain text + HTML: mail with both parts scores better with spam filters)
// =========================================================

if ($subject === '') {
    $subject = 'mahindramachine.com Enquiry: ' . $product . ' - ' . $name;
}
$safe_subject = clean_header(mb_substr($subject, 0, 150));

$rows = [
    'Name' => $name,
    'Email' => $email,
    'Phone' => $full_phone,
    'Machine' => $product,
    'Company' => $company !== '' ? $company : '-',
    'Location' => $location,
    'Message' => $message,
];
if ($product_url !== '') $rows['Page'] = $product_url;

$text_body = "New Website Enquiry - Mohindra Machine\n\n";
foreach ($rows as $label => $value) {
    $text_body .= $label . ': ' . $value . "\n";
}
$text_body .= "\nReply to this email to answer the customer directly.\nEnquiry received from the Mohindra Machine website (www.mahindramachine.com)";

$html_rows = '';
foreach ($rows as $label => $value) {
    $html_value = $label === 'Message' ? nl2br(escape_html($value)) : escape_html($value);
    if ($label === 'Email') $html_value = '<a href="mailto:' . escape_html($value) . '" style="color:#A87C0C">' . escape_html($value) . '</a>';
    if ($label === 'Phone') $html_value = '<a href="tel:' . escape_html(str_replace(' ', '', $value)) . '" style="color:#A87C0C">' . escape_html($value) . '</a>';
    if ($label === 'Page') $html_value = '<a href="' . escape_html($value) . '" style="color:#A87C0C">' . escape_html($value) . '</a>';
    $html_rows .= '<strong>' . $label . ':</strong> ' . $html_value . "<br>\n";
}
$html_body = '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">'
    . '<title>' . escape_html($safe_subject) . '</title></head>'
    . '<body style="margin:0;padding:0;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#222222;">'
    . '<div style="padding:24px 28px;">'
    . '<h2 style="margin:0 0 18px;color:#402515;font-size:22px;border-bottom:3px solid #D4A017;padding-bottom:10px;">New Website Enquiry - Mohindra Machine</h2>'
    . '<div style="font-size:16px;line-height:2;color:#222222;">' . $html_rows . '</div>'
    . '<p style="margin-top:22px;font-size:12px;color:#777777;">Reply to this email to answer the customer directly. Enquiry received from the <strong>Mohindra Machine</strong> website (www.mahindramachine.com).</p>'
    . '</div></body></html>';

$recipients = array_values(array_unique(array_filter(MMW_MAIL_TO, static function ($address) {
    return is_string($address) && filter_var($address, FILTER_VALIDATE_EMAIL);
})));

// Save the lead first, so it can be recovered even if every delivery method fails.
log_mail('Received: ' . $name . ' <' . $email . '> | Phone: ' . $full_phone . ' | Company: ' . ($company !== '' ? $company : '-') . ' | Machine: ' . $product
    . ' | Location: ' . $location . ' | Page: ' . $product_url
    . ' | Message: ' . str_replace(["\r", "\n"], ' ', mb_substr($message, 0, 500)));

// =========================================================
// DELIVERY
// =========================================================

/** Sends the visitor their reply now and closes the connection; the mail is sent afterwards. */
function mmw_answer_visitor(bool $wants_json): void
{
    ignore_user_abort(true);
    @set_time_limit(60);
    if ($wants_json) {
        $reply = json_encode(['success' => true, 'message' => 'Enquiry sent successfully.']);
    } else {
        $reply = '';
        header('Location: /thank-you', true, 303);
    }
    header('Content-Length: ' . strlen($reply));
    header('Connection: close');
    echo $reply;
    if (function_exists('litespeed_finish_request')) {
        litespeed_finish_request();
    } elseif (function_exists('fastcgi_finish_request')) {
        fastcgi_finish_request();
    } else {
        while (ob_get_level() > 0) @ob_end_flush();
        flush();
    }
}

/** Google Apps Script relay over HTTPS. Returns true or an error string. */
function mmw_google_relay_send(array $payload)
{
    if (!function_exists('curl_init')) {
        return 'curl not available';
    }
    $ch = curl_init(MMW_GOOGLE_RELAY_URL);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode($payload),
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true,   // Apps Script answers with a redirect
        CURLOPT_MAXREDIRS => 3,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 20,
    ]);
    $body = curl_exec($ch);
    $error = curl_error($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    if ($body === false) {
        return 'curl error: ' . $error;
    }
    $result = json_decode((string) $body, true);
    if ($status === 200 && is_array($result) && !empty($result['ok'])) {
        return true;
    }
    return 'HTTP ' . $status . ': ' . substr(trim(strip_tags((string) $body)), 0, 150);
}

/**
 * The server's own mail(), in the same format that delivers the mmwmachine.com
 * enquiries to Gmail (HTML mail, envelope sender set with -f).
 * Returns the number of recipients the mail queue accepted.
 */
function mmw_server_mail(array $recipients, string $subject, string $html_body, string $name, string $email): int
{
    $headers = [
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8',
        'From: ' . clean_header(MMW_MAIL_FROM_NAME) . ' <' . MMW_MAIL_FROM . '>',
        'Reply-To: ' . clean_header($name) . ' <' . clean_header($email) . '>',
        'Date: ' . date(DATE_RFC2822),
        'Message-ID: <' . bin2hex(random_bytes(16)) . '@mmwmachine.com>',
        'X-Mailer: MMW-Website/2.0',
    ];
    $head = implode("\r\n", $headers);

    // One mail() call for all recipients: each call takes a few seconds on the server.
    if ($recipients && @mail(implode(', ', $recipients), $subject, $html_body, $head, '-f' . MMW_MAIL_FROM)) {
        return count($recipients);
    }
    $err = error_get_last();
    log_mail('mail() to all failed' . ($err ? ': ' . $err['message'] : '') . ' - trying one by one');
    $ok = 0;
    foreach ($recipients as $recipient) {
        $sent = @mail($recipient, $subject, $html_body, $head, '-f' . MMW_MAIL_FROM);
        if (!$sent) {
            $sent = @mail($recipient, $subject, $html_body, $head);
        }
        if ($sent) $ok++;
        else { $err = error_get_last(); log_mail('mail() failed for ' . $recipient . ($err ? ': ' . $err['message'] : '')); }
    }
    return $ok;
}

// =========================================================
// SEND
// Answer the visitor at once, then deliver: Google relay first when it is
// set up, else SMTP when it is set up; the server's mail() is the backup.
// =========================================================

mmw_answer_visitor($wants_json);

$relay_result = 'not configured';
$smtp_result = 'not configured';
$mail_success = 0;
if (defined('MMW_GOOGLE_RELAY_URL') && MMW_GOOGLE_RELAY_URL !== '') {
    $payload = [
        'secret' => defined('MMW_GOOGLE_RELAY_SECRET') ? MMW_GOOGLE_RELAY_SECRET : '',
        'subject' => $safe_subject,
        'text' => $text_body,
        'html' => $html_body,
        'from_name' => MMW_MAIL_FROM_NAME,
        'reply_to' => $email,
    ];
    $relay_result = mmw_google_relay_send($payload);
    if ($relay_result !== true) {
        log_mail('Google relay attempt 1 failed: ' . $relay_result);
        $relay_result = mmw_google_relay_send($payload);
    }
}
if ($relay_result !== true && MMW_SMTP_HOST !== '') {
    $smtp_result = smtp_send(MMW_SMTP_HOST, MMW_SMTP_PORT, MMW_SMTP_USER, MMW_SMTP_PASS, MMW_MAIL_FROM, MMW_MAIL_FROM_NAME,
        $recipients, $safe_subject, $html_body, $text_body, $email);
    if ($smtp_result !== true) log_mail('SMTP failed: ' . $smtp_result);
}
$sent_online = ($relay_result === true || $smtp_result === true);
if (!$sent_online) {
    $mail_success = mmw_server_mail($recipients, $safe_subject, $html_body, $name, $email);
}

log_mail('Enquiry from ' . $name . ' <' . $email . '> | Machine: ' . $product . ' | IP: ' . $client_ip
    . ' | Google: ' . ($relay_result === true ? 'sent to ' . implode(' + ', $recipients) : (string) $relay_result)
    . ' | SMTP: ' . ($smtp_result === true ? 'sent to ' . implode(' + ', $recipients) : (string) $smtp_result)
    . ' | PHP mail: ' . ($sent_online ? 'not needed' : $mail_success . '/' . count($recipients)));
if (!$sent_online && $mail_success === 0) {
    log_mail('NOT DELIVERED - copy this lead by hand: ' . $name . ' <' . $email . '> | Phone: ' . $full_phone . ' | Machine: ' . $product);
}
exit;
