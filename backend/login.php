<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$servername = "192.168.0.170";
$username = "root"; // default XAMPP MySQL user
$password = ""; // default password
$dbname = "student_discipline";

// Connect to database
$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "Connection failed: " . $conn->connect_error]);
    exit;
}

// Get JSON input
$rawInput = file_get_contents("php://input");
$data = json_decode($rawInput, true);

// Validate input
if (!is_array($data) || !isset($data["email"]) || !isset($data["password"])) {
    echo json_encode(["success" => false, "message" => "Missing email or password"]);
    exit;
}

$email = $conn->real_escape_string($data["email"]);
$password = $data["password"];

// Use prepared statements to avoid SQL injection
$stmt = $conn->prepare("SELECT * FROM users WHERE email = ? AND password = MD5(?)");
$stmt->bind_param("ss", $email, $password);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    echo json_encode(["success" => true, "message" => "Login successful"]);
} else {
    echo json_encode(["success" => false, "message" => "Invalid credentials"]);
}

$stmt->close();
$conn->close();
?>
