<?php
header('Content-Type: application/json');
require_once '../config/conexion.php';

$process = $_POST['process'] ?? 'new';
$id = $_POST['id'] ?? null; 
$id_seccion = $_POST['id_seccion'] ?? null;

$nie = $_POST['nie'] ?? null;
$apellidos = $_POST['apellidos'] ?? null;
$nombres = $_POST['nombres'] ?? null;
$genero = $_POST['genero'] ?? null;
$fecha_nacimiento = $_POST['fecha_nacimiento'] ?? null;
$direccion = $_POST['direccion'] ?? null;
$estado = $_POST['estado'] ?? 'Activo';

if ($process === 'new') {
    $stmt = $mysqli->prepare("INSERT INTO Alumno (nie, apellidos, nombres, genero, fecha_nacimiento, direccion, estado, id_seccion) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("issssssi", $nie, $apellidos, $nombres, $genero, $fecha_nacimiento, $direccion, $estado, $id_seccion);
} else {
    $stmt = $mysqli->prepare("UPDATE Alumno SET nie = ?, apellidos = ?, nombres = ?, genero = ?, fecha_nacimiento = ?, direccion = ?, estado = ? WHERE correlativo = ?");
    $stmt->bind_param("issssssi", $nie, $apellidos, $nombres, $genero, $fecha_nacimiento, $direccion, $estado, $id);
}

$response = [];
if ($stmt->execute()) {
    $response = ["status" => "success", "message" => "Registro procesado"];
} else {
    $response = ["status" => "error", "message" => "Error: " . $stmt->error];
}

echo json_encode($response);
$stmt->close();
$mysqli->close();
?>