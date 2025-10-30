<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        try {
            $stmt = $pdo->query("SELECT * FROM blogs ORDER BY created_at DESC");
            $blogs = $stmt->fetchAll();
            
            // Convert JSON strings to arrays
            foreach($blogs as &$blog) {
                $blog['tags'] = json_decode($blog['tags'], true);
            }
            
            echo json_encode([
                'success' => true,
                'data' => $blogs
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error fetching blogs: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'POST':
        $input = json_decode(file_get_contents('php://input'), true);
        
        try {
            $stmt = $pdo->prepare("
                INSERT INTO blogs (title, slug, excerpt, content, featured_image, author, tags, published, featured) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            ");
            
            $stmt->execute([
                $input['title'],
                $input['slug'],
                $input['excerpt'] ?? '',
                $input['content'],
                $input['featured_image'] ?? '',
                $input['author'] ?? 'XtarzLab Team',
                json_encode($input['tags'] ?? []),
                $input['published'] ?? false,
                $input['featured'] ?? false
            ]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Blog created successfully',
                'id' => $pdo->lastInsertId()
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error creating blog: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'PUT':
        $input = json_decode(file_get_contents('php://input'), true);
        $id = $input['id'];
        
        try {
            $stmt = $pdo->prepare("
                UPDATE blogs 
                SET title=?, slug=?, excerpt=?, content=?, featured_image=?, author=?, tags=?, published=?, featured=?
                WHERE id=?
            ");
            
            $stmt->execute([
                $input['title'],
                $input['slug'],
                $input['excerpt'] ?? '',
                $input['content'],
                $input['featured_image'] ?? '',
                $input['author'] ?? 'XtarzLab Team',
                json_encode($input['tags'] ?? []),
                $input['published'] ?? false,
                $input['featured'] ?? false,
                $id
            ]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Blog updated successfully'
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error updating blog: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'DELETE':
        $id = $_GET['id'];
        
        try {
            $stmt = $pdo->prepare("DELETE FROM blogs WHERE id = ?");
            $stmt->execute([$id]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Blog deleted successfully'
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error deleting blog: ' . $e->getMessage()
            ]);
        }
        break;
        
    default:
        echo json_encode([
            'success' => false,
            'message' => 'Method not allowed'
        ]);
        break;
}
?>