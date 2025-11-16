<?php
header('Content-Type: application/json');

// Allow CORS (if needed)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Get the form data
    $data = json_decode(file_get_contents("php://input"), true);
    $name = $data['name'];
    $email = $data['email'];
    
    // Email configuration
    $to = $email;
    $subject = "Welcome to Travel With Agni - Complete Your Registration";
    
    // Create HTML email content
    $message = "
    <html>
    <head>
        <title>Welcome to Travel With Agni</title>
    </head>
    <body>
        <div style='max-width: 600px; margin: 0 auto; padding: 20px;'>
            <h2>Welcome to Travel With Agni, $name!</h2>
            <p>Thank you for your interest in joining our community.</p>
            <p>To complete your registration, please click the link below:</p>
            <p>
                <a href='https://yourwebsite.com/register?email=" . urlencode($email) . "' 
                   style='background-color: #ff0000; color: white; padding: 12px 24px; 
                          text-decoration: none; border-radius: 5px; display: inline-block;'>
                    Complete Registration
                </a>
            </p>
            <p>This link will expire in 24 hours.</p>
            <p>Best regards,<br>Travel With Agni Team</p>
        </div>
    </body>
    </html>
    ";

    // Email headers
    $headers = array(
        'MIME-Version: 1.0',
        'Content-type: text/html; charset=utf-8',
        'From: Travel With Agni <noreply@yourwebsite.com>',
        'Reply-To: support@yourwebsite.com',
        'X-Mailer: PHP/' . phpversion()
    );

    // Send email
    try {
        if (mail($to, $subject, $message, implode("\r\n", $headers))) {
            echo json_encode([
                'success' => true,
                'message' => 'Registration email sent successfully'
            ]);
        } else {
            throw new Exception('Failed to send email');
        }
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => $e->getMessage()
        ]);
    }
} else {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Method not allowed'
    ]);
}
?> 