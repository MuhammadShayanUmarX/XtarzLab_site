<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'POST':
        $input = json_decode(file_get_contents('php://input'), true);
        
        if(isset($input['action'])) {
            switch($input['action']) {
                case 'login':
                    $username = $input['username'];
                    $password = $input['password'];
                    
                    try {
                        $stmt = $pdo->prepare("SELECT * FROM admin_users WHERE username = ?");
                        $stmt->execute([$username]);
                        $user = $stmt->fetch();
                        
                        if($user && password_verify($password, $user['password_hash'])) {
                            // Update last login
                            $updateStmt = $pdo->prepare("UPDATE admin_users SET last_login = NOW() WHERE id = ?");
                            $updateStmt->execute([$user['id']]);
                            
                            echo json_encode([
                                'success' => true,
                                'message' => 'Login successful',
                                'user' => [
                                    'id' => $user['id'],
                                    'username' => $user['username'],
                                    'email' => $user['email'],
                                    'role' => $user['role']
                                ]
                            ]);
                        } else {
                            echo json_encode([
                                'success' => false,
                                'message' => 'Invalid credentials'
                            ]);
                        }
                    } catch(PDOException $e) {
                        echo json_encode([
                            'success' => false,
                            'message' => 'Login error: ' . $e->getMessage()
                        ]);
                    }
                    break;
                    
                case 'get_stats':
                    try {
                        // Get counts for dashboard
                        $projectsCount = $pdo->query("SELECT COUNT(*) as count FROM projects")->fetch()['count'];
                        $servicesCount = $pdo->query("SELECT COUNT(*) as count FROM services")->fetch()['count'];
                        $testimonialsCount = $pdo->query("SELECT COUNT(*) as count FROM testimonials")->fetch()['count'];
                        $blogsCount = $pdo->query("SELECT COUNT(*) as count FROM blogs")->fetch()['count'];
                        $messagesCount = $pdo->query("SELECT COUNT(*) as count FROM contact_messages")->fetch()['count'];
                        $newMessagesCount = $pdo->query("SELECT COUNT(*) as count FROM contact_messages WHERE status = 'new'")->fetch()['count'];
                        
                        echo json_encode([
                            'success' => true,
                            'data' => [
                                'projects' => $projectsCount,
                                'services' => $servicesCount,
                                'testimonials' => $testimonialsCount,
                                'blogs' => $blogsCount,
                                'messages' => $messagesCount,
                                'newMessages' => $newMessagesCount
                            ]
                        ]);
                    } catch(PDOException $e) {
                        echo json_encode([
                            'success' => false,
                            'message' => 'Error fetching stats: ' . $e->getMessage()
                        ]);
                    }
                    break;
                    
                case 'get_messages':
                    try {
                        $stmt = $pdo->query("SELECT * FROM contact_messages ORDER BY created_at DESC");
                        $messages = $stmt->fetchAll();
                        
                        echo json_encode([
                            'success' => true,
                            'data' => $messages
                        ]);
                    } catch(PDOException $e) {
                        echo json_encode([
                            'success' => false,
                            'message' => 'Error fetching messages: ' . $e->getMessage()
                        ]);
                    }
                    break;
                    
                case 'update_message_status':
                    $messageId = $input['messageId'];
                    $status = $input['status'];
                    
                    try {
                        $stmt = $pdo->prepare("UPDATE contact_messages SET status = ? WHERE id = ?");
                        $stmt->execute([$status, $messageId]);
                        
                        echo json_encode([
                            'success' => true,
                            'message' => 'Message status updated successfully'
                        ]);
                    } catch(PDOException $e) {
                        echo json_encode([
                            'success' => false,
                            'message' => 'Error updating message status: ' . $e->getMessage()
                        ]);
                    }
                    break;
                    
                default:
                    echo json_encode([
                        'success' => false,
                        'message' => 'Invalid action'
                    ]);
                    break;
            }
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'No action specified'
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
