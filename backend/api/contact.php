<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");

require_once "../config/env.php";
require_once "../vendor/autoload.php";

use PHPMailer\PHPMailer\PHPMailer;

$data = json_decode(file_get_contents("php://input"), true);

if (
  empty($data["name"]) ||
  empty($data["email"]) ||
  empty($data["subject"]) ||
  empty($data["message"])
) {
  http_response_code(400);
  echo json_encode(["success" => false, "message" => "All fields are required"]);
  exit;
}

try {
  $mail = new PHPMailer(true);
  $mail->isSMTP();
  $mail->Host = $_ENV["EMAIL_HOST"];
  $mail->SMTPAuth = true;
  $mail->Username = $_ENV["EMAIL_USER"];
  $mail->Password = $_ENV["EMAIL_PASSWORD"];
  $mail->SMTPSecure = "ssl";
  $mail->Port = $_ENV["EMAIL_PORT"];

  $mail->setFrom($_ENV["EMAIL_USER"], "Patriotic NG");
  $mail->addAddress($_ENV["EMAIL_TO"]);
  $mail->addReplyTo($data["email"], $data["name"]);

  $mail->Subject = $data["subject"];
  $mail->Body = "
Name: {$data['name']}
Email: {$data['email']}

Message:
{$data['message']}
";

  $mail->send();

  echo json_encode([
    "success" => true,
    "message" => "Message sent successfully",
  ]);
} catch (Exception $e) {
  file_put_contents(
    "../storage/contact-backup.json",
    json_encode($data) . PHP_EOL,
    FILE_APPEND
  );

  echo json_encode([
    "success" => true,
    "message" => "Message saved. We will contact you shortly.",
  ]);
}
