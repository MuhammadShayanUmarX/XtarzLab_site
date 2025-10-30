<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        try {
            $stmt = $pdo->query("SELECT * FROM projects ORDER BY created_at DESC");
            $projects = $stmt->fetchAll();
            
            // Convert JSON strings to arrays
            foreach($projects as &$project) {
                $project['technologies'] = json_decode($project['technologies'], true);
            }
            
            echo json_encode([
                'success' => true,
                'data' => $projects
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error fetching projects: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'POST':
        $input = json_decode(file_get_contents('php://input'), true);
        
        try {
            $stmt = $pdo->prepare("
                INSERT INTO projects (title, category, image, description, technologies, live_url, featured, status) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ");
            
            $stmt->execute([
                $input['title'],
                $input['category'],
                $input['image'],
                $input['description'],
                json_encode($input['technologies']),
                $input['live_url'] ?? '',
                $input['featured'] ?? false,
                $input['status'] ?? 'Development'
            ]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Project created successfully',
                'id' => $pdo->lastInsertId()
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error creating project: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'PUT':
        $input = json_decode(file_get_contents('php://input'), true);
        $id = $input['id'];
        
        try {
            $stmt = $pdo->prepare("
                UPDATE projects 
                SET title=?, category=?, image=?, description=?, technologies=?, live_url=?, featured=?, status=?
                WHERE id=?
            ");
            
            $stmt->execute([
                $input['title'],
                $input['category'],
                $input['image'],
                $input['description'],
                json_encode($input['technologies']),
                $input['live_url'] ?? '',
                $input['featured'] ?? false,
                $input['status'] ?? 'Development',
                $id
            ]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Project updated successfully'
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error updating project: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'DELETE':
        $id = $_GET['id'];
        
        try {
            $stmt = $pdo->prepare("DELETE FROM projects WHERE id = ?");
            $stmt->execute([$id]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Project deleted successfully'
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error deleting project: ' . $e->getMessage()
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
