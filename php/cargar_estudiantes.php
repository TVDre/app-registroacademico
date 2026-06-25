<?php
header('Content-Type: application/json');
require_once '../config/conexion.php';

$id_seccion = $_POST['id_seccion'] ?? null;

if ($id_seccion) {
    $stmt = $mysqli->prepare("SELECT correlativo, nie, apellidos, nombres, genero, fecha_nacimiento, direccion, estado FROM Alumno WHERE id_seccion = ?");
    $stmt->bind_param("i", $id_seccion);
    $stmt->execute();
    
    $result = $stmt->get_result();
    $estudiantes = [];
    
    while ($row = $result->fetch_assoc()) {
        $edad = 0;
        if (!empty($row['fecha_nacimiento'])) {
            $nacimiento = new DateTime($row['fecha_nacimiento']);
            $hoy = new DateTime();
            $edad = $hoy->diff($nacimiento)->y;
        }
        $row['edad'] = $edad;
        
        $estudiantes[] = $row;
    }
    
    echo json_encode($estudiantes);
    $stmt->close();
} else {
    echo json_encode([]);
}

$mysqli->close();
?>