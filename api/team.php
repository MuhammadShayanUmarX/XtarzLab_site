<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        try {
            $stmt = $pdo->query("SELECT * FROM team_members ORDER BY created_at DESC");
            $teamMembers = $stmt->fetchAll();
            
            // Convert JSON strings to arrays
            foreach($teamMembers as &$member) {
                $member['social_links'] = json_decode($member['social_links'], true);
            }
            
            echo json_encode([
                'success' => true,
                'data' => $teamMembers
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error fetching team members: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'POST':
        $input = json_decode(file_get_contents('php://input'), true);
        
        try {
            $stmt = $pdo->prepare("
                INSERT INTO team_members (name, position, image, bio, social_links, featured) 
                VALUES (?, ?, ?, ?, ?, ?)
            ");
            
            $stmt->execute([
                $input['name'],
                $input['position'],
                $input['image'] ?? '',
                $input['bio'] ?? '',
                json_encode($input['social_links'] ?? []),
                $input['featured'] ?? false
            ]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Team member created successfully',
                'id' => $pdo->lastInsertId()
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error creating team member: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'PUT':
        $input = json_decode(file_get_contents('php://input'), true);
        $id = $input['id'];
        
        try {
            $stmt = $pdo->prepare("
                UPDATE team_members 
                SET name=?, position=?, image=?, bio=?, social_links=?, featured=?
                WHERE id=?
            ");
            
            $stmt->execute([
                $input['name'],
                $input['position'],
                $input['image'] ?? '',
                $input['bio'] ?? '',
                json_encode($input['social_links'] ?? []),
                $input['featured'] ?? false,
                $id
            ]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Team member updated successfully'
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error updating team member: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'DELETE':
        $id = $_GET['id'];
        
        try {
            $stmt = $pdo->prepare("DELETE FROM team_members WHERE id = ?");
            $stmt->execute([$id]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Team member deleted successfully'
            ]);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Error deleting team member: ' . $e->getMessage()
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
