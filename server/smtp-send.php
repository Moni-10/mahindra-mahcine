<?php

// =========================================================
// FAST SMTP MAIL SENDER
// Pure PHP - No external library required
//
// Port 465 = Implicit SSL
// Port 587 = STARTTLS
//
// Returns:
// true   = Email sent
// string = Error message
// =========================================================


function smtp_read_response($fp)
{
    $data = '';

    while (($line = fgets($fp, 515)) !== false) {

        $data .= $line;

        // Final SMTP response line
        if (isset($line[3]) && $line[3] === ' ') {
            break;
        }
    }

    return $data;
}


function smtp_write_command($fp, $cmd)
{
    return fwrite($fp, $cmd . "\r\n");
}


function smtp_response_code($response)
{
    return (int) substr($response, 0, 3);
}


function smtp_send(
    $host,
    $port,
    $username,
    $password,
    $from,
    $from_name,
    $to_emails,
    $subject,
    $html_body,
    $text_body,
    $reply_to = ''
) {

    // =====================================================
    // BASIC SETTINGS
    // =====================================================

    $errno  = 0;
    $errstr = '';

    $port = (int) $port;

    // Port 465 uses implicit SSL
    $use_ssl = ($port === 465);


    // =====================================================
    // SMTP SERVER ADDRESS
    // =====================================================

    $remote_socket =
        ($use_ssl ? 'ssl://' : 'tcp://') .
        $host .
        ':' .
        $port;


    // =====================================================
    // CONNECT TO SMTP
    //
    // FAST TIMEOUT:
    // Previously 30 seconds
    // Now 8 seconds
    // =====================================================

    $fp = @stream_socket_client(
        $remote_socket,
        $errno,
        $errstr,
        10
    );


    if (!$fp) {

        return
            'SMTP connection failed: ' .
            $errstr .
            ' (' .
            $errno .
            ')';
    }


    // SMTP read/write timeout
    stream_set_timeout($fp, 10);


    // =====================================================
    // SMTP GREETING
    // =====================================================

    $resp = smtp_read_response($fp);


    if (smtp_response_code($resp) !== 220) {

        fclose($fp);

        return
            'SMTP greeting failed: ' .
            trim($resp);
    }


    // =====================================================
    // EHLO
    // =====================================================

    $server_name =
        $_SERVER['SERVER_NAME'] ?? 'localhost';


    // Sanitize server name
    $server_name = preg_replace(
        '/[^a-zA-Z0-9.\-]/',
        '',
        $server_name
    );


    if ($server_name === '') {
        $server_name = 'localhost';
    }


    $helo = 'EHLO ' . $server_name;


    smtp_write_command(
        $fp,
        $helo
    );


    $resp = smtp_read_response($fp);


    if (smtp_response_code($resp) !== 250) {

        fclose($fp);

        return
            'EHLO failed: ' .
            trim($resp);
    }


    // =====================================================
    // STARTTLS
    //
    // Used for port 587.
    // Port 465 is already SSL.
    // =====================================================

    if (!$use_ssl) {

        smtp_write_command(
            $fp,
            'STARTTLS'
        );


        $resp = smtp_read_response($fp);


        if (smtp_response_code($resp) !== 220) {

            fclose($fp);

            return
                'STARTTLS failed: ' .
                trim($resp);
        }


        $crypto = @stream_socket_enable_crypto(
            $fp,
            true,
            STREAM_CRYPTO_METHOD_TLS_CLIENT
        );


        if ($crypto !== true) {

            fclose($fp);

            return 'TLS negotiation failed';
        }


        // EHLO again after STARTTLS
        smtp_write_command(
            $fp,
            $helo
        );


        $resp = smtp_read_response($fp);


        if (smtp_response_code($resp) !== 250) {

            fclose($fp);

            return
                'EHLO after STARTTLS failed: ' .
                trim($resp);
        }
    }


    // =====================================================
    // AUTH LOGIN
    // =====================================================

    smtp_write_command(
        $fp,
        'AUTH LOGIN'
    );


    $resp = smtp_read_response($fp);


    if (smtp_response_code($resp) !== 334) {

        fclose($fp);

        return
            'AUTH LOGIN not supported: ' .
            trim($resp);
    }


    // =====================================================
    // SMTP USERNAME
    // =====================================================

    smtp_write_command(
        $fp,
        base64_encode($username)
    );


    $resp = smtp_read_response($fp);


    if (smtp_response_code($resp) !== 334) {

        fclose($fp);

        return
            'AUTH username rejected: ' .
            trim($resp);
    }


    // =====================================================
    // SMTP PASSWORD
    // =====================================================

    smtp_write_command(
        $fp,
        base64_encode($password)
    );


    $resp = smtp_read_response($fp);


    if (smtp_response_code($resp) !== 235) {

        fclose($fp);

        return
            'AUTH password rejected: ' .
            trim($resp);
    }


    // =====================================================
    // MAIL FROM
    // =====================================================

    smtp_write_command(
        $fp,
        'MAIL FROM:<' . $from . '>'
    );


    $resp = smtp_read_response($fp);


    if (smtp_response_code($resp) !== 250) {

        fclose($fp);

        return
            'MAIL FROM rejected: ' .
            trim($resp);
    }


    // =====================================================
    // RECIPIENTS
    // =====================================================

    $accepted = [];
    $rejected = [];


    foreach ($to_emails as $to) {

        $to = trim($to);


        // Skip invalid email
        if (
            !filter_var(
                $to,
                FILTER_VALIDATE_EMAIL
            )
        ) {

            continue;
        }


        smtp_write_command(
            $fp,
            'RCPT TO:<' . $to . '>'
        );


        $resp = smtp_read_response($fp);

        $code = smtp_response_code($resp);


        // 250 / 251 means recipient accepted
        if (
            $code === 250 ||
            $code === 251
        ) {

            $accepted[] = $to;
        } else {
            $rejected[] = $to;

            // Log rejected recipient
            $log_file =
                (defined('MMW_PRIVATE_DIR') ? MMW_PRIVATE_DIR : __DIR__) .
                '/sendmail-log.txt';


            $line =
                '[' .
                date('Y-m-d H:i:s') .
                '] SMTP RCPT TO rejected for ' .
                $to .
                ': ' .
                trim($resp) .
                PHP_EOL;


            @file_put_contents(
                $log_file,
                $line,
                FILE_APPEND | LOCK_EX
            );
        }
    }


    // Require every configured recipient to be accepted before sending.
    // This allows the caller to try its fallback for the full recipient list.
    if (!empty($rejected)) {
        smtp_write_command($fp, 'QUIT');
        fclose($fp);
        return 'SMTP rejected recipient(s): ' . implode(', ', $rejected);
    }

    // No recipient accepted
    if (empty($accepted)) {

        smtp_write_command(
            $fp,
            'QUIT'
        );

        fclose($fp);

        return 'All recipients rejected';
    }


    // =====================================================
    // DATA
    // =====================================================

    smtp_write_command(
        $fp,
        'DATA'
    );


    $resp = smtp_read_response($fp);


    if (smtp_response_code($resp) !== 354) {

        fclose($fp);

        return
            'DATA rejected: ' .
            trim($resp);
    }


    // =====================================================
    // MIME BOUNDARY
    // =====================================================

    $boundary =
        'MMWB_' .
        md5(
            uniqid('', true)
        );


    // =====================================================
    // ENCODE SUBJECT
    // =====================================================

    $subject_encoded =
        '=?UTF-8?B?' .
        base64_encode($subject) .
        '?=';


    // =====================================================
    // ENCODE FROM NAME
    // =====================================================

    $from_name_encoded =
        '=?UTF-8?B?' .
        base64_encode($from_name) .
        '?=';


    // =====================================================
    // REPLY TO
    // =====================================================

    if (
        $reply_to === '' ||
        !filter_var(
            $reply_to,
            FILTER_VALIDATE_EMAIL
        )
    ) {

        $reply_to = $from;
    }


    // =====================================================
    // EMAIL HEADERS
    // =====================================================

    $headers = [

        'MIME-Version: 1.0',

        'Date: ' . date(DATE_RFC2822),

        'Message-ID: <' . bin2hex(random_bytes(16)) . '@' .
            preg_replace('/^www\./i', '', $server_name) . '>',

        'Content-Type: multipart/alternative; boundary="' .
            $boundary .
            '"',

        'From: ' .
            $from_name_encoded .
            ' <' .
            $from .
            '>',

        'To: ' .
            implode(', ', $accepted),

        'Subject: ' .
            $subject_encoded,

        // Reply directly to customer
        'Reply-To: ' .
            $reply_to,

        'X-Mailer: MMW-SMTP/1.1'
    ];


    // =====================================================
    // START MESSAGE
    // =====================================================

    $data =
        implode(
            "\r\n",
            $headers
        ) .
        "\r\n\r\n";


    // =====================================================
    // TEXT VERSION
    // =====================================================

    $data .=
        '--' .
        $boundary .
        "\r\n";


    $data .=
        "Content-Type: text/plain; charset=UTF-8\r\n";


    $data .=
        "Content-Transfer-Encoding: 8bit\r\n\r\n";


    $data .=
        $text_body .
        "\r\n\r\n";


    // =====================================================
    // HTML VERSION
    // =====================================================

    $data .=
        '--' .
        $boundary .
        "\r\n";


    $data .=
        "Content-Type: text/html; charset=UTF-8\r\n";


    $data .=
        "Content-Transfer-Encoding: 8bit\r\n\r\n";


    $data .=
        $html_body .
        "\r\n\r\n";


    // Close MIME boundary
    $data .=
        '--' .
        $boundary .
        "--\r\n";


    // =====================================================
    // SMTP DOT STUFFING
    // =====================================================

    $data = preg_replace(
        '/^\./m',
        '..',
        $data
    );


    // =====================================================
    // SEND EMAIL DATA
    // =====================================================

    $written = fwrite(
        $fp,
        $data .
            "\r\n.\r\n"
    );


    if ($written === false) {

        fclose($fp);

        return 'Unable to write message to SMTP server';
    }


    // =====================================================
    // SMTP SEND RESPONSE
    // =====================================================

    $resp = smtp_read_response($fp);


    if (smtp_response_code($resp) !== 250) {

        fclose($fp);

        return
            'Message not accepted: ' .
            trim($resp);
    }


    // =====================================================
    // QUIT
    // =====================================================

    smtp_write_command(
        $fp,
        'QUIT'
    );


    // We don't need to wait for QUIT response.
    // Message is already accepted by SMTP server.

    fclose($fp);


    // =====================================================
    // SUCCESS
    // =====================================================

    return true;
}
