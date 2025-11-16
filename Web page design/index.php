<?php
session_start();

// Add these headers at the very top of your PHP file
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST');
header('Access-Control-Allow-Headers: Content-Type');

$db_host = 'localhost';
$db_user = 'root';
$db_pass = '';
$db_name = 'travel_with_agni';

$conn = mysqli_connect($db_host, $db_user, $db_pass, $db_name);

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}

if ($conn) {
    echo "<script>console.log('Database connected successfully')</script>";
} else {
    echo "<script>console.log('Database connection failed')</script>";
}

// Handle signup form submission
if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST['signup'])) {
    $response = array();
    
    try {
        $name = mysqli_real_escape_string($conn, $_POST['name']);
        $email = mysqli_real_escape_string($conn, $_POST['email']);
        
        // Check if email already exists
        $check_email = "SELECT * FROM users WHERE email = '$email'";
        $result = mysqli_query($conn, $check_email);
        
        if (mysqli_num_rows($result) > 0) {
            $response['status'] = 'error';
            $response['message'] = 'Email already exists!';
        } else {
            $sql = "INSERT INTO users (name, email) VALUES ('$name', '$email')";
            
            if (mysqli_query($conn, $sql)) {
                $response['status'] = 'success';
                $response['message'] = 'Registration successful!';
            } else {
                $response['status'] = 'error';
                $response['message'] = 'Database error: ' . mysqli_error($conn);
            }
        }
    } catch (Exception $e) {
        $response['status'] = 'error';
        $response['message'] = 'An error occurred: ' . $e->getMessage();
    }
    
    // Send JSON response with proper headers
    header('Content-Type: application/json');
    header('Access-Control-Allow-Origin: *');
    echo json_encode($response);
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Travel_With_Agni</title>
    <link rel="stylesheet" href="Stylesheet.css">
</head>
<body>
    <div class="signup-popup" id="signupPopup">
        <div class="popup-content">
            <span class="close-popup">&times;</span>
            <h2>🎉 Get Exclusive Discounts!</h2>
            <p>Join us today and receive special offers on your dream destinations.</p>
            <form id="signupForm" class="signup-form" action="index.php" method="POST">
                <input type="text" name="name" placeholder="Your Name" required>
                <input type="email" name="email" placeholder="Your Email" required>
                <button type="submit" name="signup" class="signup-btn">Sign Up Now</button>
            </form>
            <div class="popup-footer">
                <label>
                    <input type="checkbox" id="dontShowAgain">
                    Don't show this again
                </label>
            </div>
        </div>
    </div>

    <div class="login-popup" id="loginPopup">
        <div class="popup-content">
            <span class="close-popup" id="closeLoginPopup">&times;</span>
            <h2>👋 Welcome Back!</h2>
            <p>Login to access your account</p>
            <form id="loginForm" class="login-form" method="POST">
                <input type="email" name="email" placeholder="Your Email" required>
                <input type="password" name="password" placeholder="Password" required>
                <button type="submit" name="login" class="login-btn">Login</button>
                <p class="signup-link">Don't have an account? <a href="#" id="showSignupBtn">Sign Up</a></p>
            </form>
        </div>
    </div>

    <!-- Rest of your existing HTML content -->

    <script>
    document.addEventListener('DOMContentLoaded', function() {
        const signupForm = document.getElementById('signupForm');
        const signupPopup = document.getElementById('signupPopup');
        const closePopup = document.querySelector('.close-popup');

        // Close button functionality
        closePopup.addEventListener('click', function() {
            signupPopup.style.display = 'none';
        });

        // Form submission handling
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(this);
            formData.append('signup', 'true');

            fetch('index.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                alert(data.message);
                if (data.status === 'success') {
                    signupPopup.style.display = 'none';
                    signupForm.reset();
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            });
        });
    });

    document.querySelector('.scroll-down-btn').addEventListener('click', function() {
        window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth'
        });
    });
    </script>
</body>
</html> 