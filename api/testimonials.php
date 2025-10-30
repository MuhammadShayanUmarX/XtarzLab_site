<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        try {
            $stmt = $pdo->query("SELECT * FROM testimonials ORDER BY created_at DESC");
            $testimonials = $stmt->fetchAll();
            
            echo json_encode([
                'success' => true,
                'data' => $testimonials
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error fetching testimonials: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'POST':
        $input = json_decode(file_get_contents('php://input'), true);
        
        try {
            $stmt = $pdo->prepare("
                INSERT INTO testimonials (name, position, company, image, rating, review, featured) 
                VALUES (?, ?, ?, ?, ?, ?, ?)
            ");
            
            $stmt->execute([
                $input['name'],
                $input['position'],
                $input['company'] ?? '',
                $input['image'] ?? '',
                $input['rating'] ?? 5,
                $input['review'],
                $input['featured'] ?? false
            ]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Testimonial created successfully',
                'id' => $pdo->lastInsertId()
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error creating testimonial: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'PUT':
        $input = json_decode(file_get_contents('php://input'), true);
        $id = $input['id'];
        
        try {
            $stmt = $pdo->prepare("
                UPDATE testimonials 
                SET name=?, position=?, company=?, image=?, rating=?, review=?, featured=?
                WHERE id=?
            ");
            
            $stmt->execute([
                $input['name'],
                $input['position'],
                $input['company'] ?? '',
                $input['image'] ?? '',
                $input['rating'] ?? 5,
                $input['review'],
                $input['featured'] ?? false,
                $id
            ]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Testimonial updated successfully'
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error updating testimonial: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'DELETE':
        $id = $_GET['id'];
        
        try {
            $stmt = $pdo->prepare("DELETE FROM testimonials WHERE id = ?");
            $stmt->execute([$id]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Testimonial deleted successfully'
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error deleting testimonial: ' . $e->getMessage()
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
