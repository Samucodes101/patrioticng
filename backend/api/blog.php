<?php
require_once '../config/database.php';

header('Content-Type: application/json');
$method = $_SERVER['REQUEST_METHOD'];

function json($data, $code = 200) {
    http_response_code($code);
    echo json_encode($data);
    exit;
}

// GET /api/posts
if ($method === 'GET' && !isset($_GET['id'])) {
    $stmt = $db->query("SELECT * FROM blog_posts ORDER BY createdAt DESC");
    json(['success' => true, 'data' => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
}

// GET /api/posts?id=1
if ($method === 'GET' && isset($_GET['id'])) {
    $stmt = $db->prepare("SELECT * FROM blog_posts WHERE id = ?");
    $stmt->execute([$_GET['id']]);
    $post = $stmt->fetch(PDO::FETCH_ASSOC);

    $post ? json(['success'=>true,'data'=>$post])
          : json(['success'=>false,'message'=>'Post not found'],404);
}

// POST /api/posts/create
if ($method === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    if (!$data['title'] || !$data['excerpt'] || !$data['content']) {
        json(['success'=>false,'message'=>'Missing fields'],400);
    }

    $slug = strtolower(preg_replace('/[^a-z0-9]+/','-', $data['title']));
    $date = date('F d, Y');

    $stmt = $db->prepare("
      INSERT INTO blog_posts 
      (title, excerpt, category, readTime, image, content, slug, date)
      VALUES (?,?,?,?,?,?,?,?)
    ");

    $stmt->execute([
      $data['title'],
      $data['excerpt'],
      $data['category'],
      $data['readTime'],
      $data['image'],
      $data['content'],
      $slug,
      $date
    ]);

    json(['success'=>true,'message'=>'Post created']);
}

// DELETE /api/posts/delete?id=1
if ($method === 'DELETE') {
    parse_str(file_get_contents("php://input"), $_DELETE);

    $stmt = $db->prepare("DELETE FROM blog_posts WHERE id = ?");
    $stmt->execute([$_DELETE['id']]);

    json(['success'=>true,'message'=>'Post deleted']);
}
