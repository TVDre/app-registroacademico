<?php
header('Content-Type: application/json');
require_once '../config/conexion.php';

$query = "SELECT id_seccion, nombre FROM seccion";
$result = $mysqli->query($query);

$secciones = [];
if ($result) {
    while ($row = $result->fetch_assoc()) {
        $secciones[] = $row;
    }
}

echo json_encode($secciones);
$mysqli->close();
?>