<?php
use PHPMailer\PHPMailer\PHPMailer;

require '../vendor/autoload.php';
require 'env.php';

function mailer() {
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $_ENV['EMAIL_HOST'];
    $mail->SMTPAuth = true;
    $mail->Username = $_ENV['EMAIL_USER'];
    $mail->Password = $_ENV['EMAIL_PASSWORD'];
    $mail->SMTPSecure = 'ssl';
    $mail->Port = $_ENV['EMAIL_PORT'];
    return $mail;
}
