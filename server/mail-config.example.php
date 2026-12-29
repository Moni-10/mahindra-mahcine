<?php
// Copy this file to mail-config.php and fill in the real values.
// mail-config.php is not in Git because it holds private settings.

const MMW_MAIL_FROM = 'noreply@example.com';
const MMW_MAIL_FROM_NAME = 'Website Enquiry';

// Every enquiry goes to all of these addresses.
const MMW_MAIL_TO = [
    'sales@example.com',
];

// Optional Google Apps Script relay (leave the URL empty to use the server's mail()).
const MMW_GOOGLE_RELAY_URL = '';
const MMW_GOOGLE_RELAY_SECRET = '';
