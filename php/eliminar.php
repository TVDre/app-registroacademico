<?php
header('Content-Type: application/json');
require_once '../config/conexion.php';

$id = $_POST['id'] ?? null;

if ($id) {
    $stmt = $mysqli->prepare("DELETE FROM Alumno WHERE correlativo = ?");
    $stmt->bind_param("i", $id);
    
    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "message" => "Estudiante eliminado correctamente"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Error al eliminar: " . $stmt->error]);
    }
    $stmt->close();
} else {
    echo json_encode(["status" => "error", "message" => "ID no válido"]);
}

$mysqli->close();
?>