<?php
$host = "localhost";
$user = "root"; 
$password = "root"; 
$database = "RegistroAcademico";

$mysqli = new mysqli($host, $user, $password, $database);

if ($mysqli->connect_error) {
    header('Content-Type: application/json');
    echo json_encode(["status" => "error", "message" => "Conexión fallida: " . $mysqli->connect_error]);
    exit();
}

$mysqli->set_charset("utf8");
?>