<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        try {
            $stmt = $pdo->query("SELECT * FROM services ORDER BY created_at DESC");
            $services = $stmt->fetchAll();
            
            // Convert JSON strings to arrays
            foreach($services as &$service) {
                $service['features'] = json_decode($service['features'], true);
            }
            
            echo json_encode([
                'success' => true,
                'data' => $services
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error fetching services: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'POST':
        $input = json_decode(file_get_contents('php://input'), true);
        
        try {
            $stmt = $pdo->prepare("
                INSERT INTO services (title, description, icon, features, price, featured) 
                VALUES (?, ?, ?, ?, ?, ?)
            ");
            
            $stmt->execute([
                $input['title'],
                $input['description'],
                $input['icon'],
                json_encode($input['features']),
                $input['price'] ?? '',
                $input['featured'] ?? false
            ]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Service created successfully',
                'id' => $pdo->lastInsertId()
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error creating service: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'PUT':
        $input = json_decode(file_get_contents('php://input'), true);
        $id = $input['id'];
        
        try {
            $stmt = $pdo->prepare("
                UPDATE services 
                SET title=?, description=?, icon=?, features=?, price=?, featured=?
                WHERE id=?
            ");
            
            $stmt->execute([
                $input['title'],
                $input['description'],
                $input['icon'],
                json_encode($input['features']),
                $input['price'] ?? '',
                $input['featured'] ?? false,
                $id
            ]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Service updated successfully'
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error updating service: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'DELETE':
        $id = $_GET['id'];
        
        try {
            $stmt = $pdo->prepare("DELETE FROM services WHERE id = ?");
            $stmt->execute([$id]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Service deleted successfully'
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error deleting service: ' . $e->getMessage()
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
