<?php
require_once '../config/conexion.php';

$correlativo = $_POST['correlativo'] ?? $_POST['id_alumno'] ?? $_POST['id'] ?? null;

$nie              = $_POST['nie'] ?? null;
$apellidos        = $_POST['apellidos'] ?? null;
$nombres          = $_POST['nombres'] ?? null;
$genero           = $_POST['genero'] ?? null;
$fecha_nacimiento = !empty($_POST['fecha_nacimiento']) ? $_POST['fecha_nacimiento'] : null;
$direccion        = !empty($_POST['direccion']) ? $_POST['direccion'] : null;
$estado           = $_POST['estado'] ?? 'Activo';
$id_seccion       = $_POST['id_seccion'] ?? null;

if ($correlativo && $nie && $apellidos && $nombres && $genero && $id_seccion) {
    
    $sql = "UPDATE Alumno SET 
                nie = ?, 
                apellidos = ?, 
                nombres = ?, 
                genero = ?, 
                fecha_nacimiento = ?, 
                direccion = ?, 
                estado = ?, 
                id_seccion = ? 
            WHERE correlativo = ?";
            
    $stmt = $mysqli->prepare($sql);
    
    $stmt->bind_param("issssssii", $nie, $apellidos, $nombres, $genero, $fecha_nacimiento, $direccion, $estado, $id_seccion, $correlativo);
    
    if ($stmt->execute()) {
        echo "Correcto";
    } else {
        echo "Error al actualizar en la base de datos: " . $stmt->error;
    }
    $stmt->close();
} else {
    echo "Error: Faltan campos obligatorios para procesar la edición del estudiante.";
}

$mysqli->close();
?>