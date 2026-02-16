<?php
$path = $_SERVER['REQUEST_URI'];

if (str_contains($path, '/api/posts')) require 'api/blog.php';
elseif (str_contains($path, '/api/contact')) require 'api/contact.php';
else echo json_encode(['message'=>'API running']);
