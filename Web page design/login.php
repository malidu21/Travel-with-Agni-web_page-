<?php
session_start();
header('Content-Type: application/json');

$db_host = 'localhost';
$db_user = 'root';
$db_pass = '';
$db_name = 'travel_with_agni';

$conn = mysqli_connect($db_host, $db_user, $db_pass, $db_name);

if (!$conn) {
    echo json_encode(['status' => 'error', 'message' => 'Database connection failed']);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST['login'])) {
    $email = mysqli_real_escape_string($conn, $_POST['email']);
    $password = mysqli_real_escape_string($conn, $_POST['password']);
    
    // Add your login logic here
    // For now, just return success
    echo json_encode(['status' => 'success', 'message' => 'Login successful']);
    exit;
}

echo json_encode(['status' => 'error', 'message' => 'Invalid request']);
?> 