<?php
// Procesador simple para diagnósticos CC&A StratEx
$destino = 'info@coachcca.com';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: diagnostico.html'); exit; }
if (!empty($_POST['website'])) { header('Location: gracias-diagnostico.html'); exit; }
function clean($v){ return trim(str_replace(["","
"], ' ', strip_tags((string)$v))); }
$tipo = clean($_POST['tipo_diagnostico'] ?? 'Diagnóstico');
$nombre = clean($_POST['nombre'] ?? '');
$empresa = clean($_POST['empresa'] ?? '');
$correo = filter_var($_POST['correo'] ?? '', FILTER_SANITIZE_EMAIL);
$telefono = clean($_POST['telefono'] ?? '');
$fecha = date('Y-m-d H:i:s');
$lineas = [];
foreach($_POST as $k=>$v){ if($k==='website') continue; $lineas[] = clean($k).': '.clean($v); }
$asunto = 'Nuevo '.$tipo.' desde coachcca.com';
$cuerpo = "Se ha recibido una nueva solicitud de diagnóstico.

".implode("
", $lineas)."

Fecha: $fecha
IP: ".($_SERVER['REMOTE_ADDR'] ?? '');
$headers = "From: CC&A StratEx <info@coachcca.com>
";
if ($correo) { $headers .= "Reply-To: $correo
"; }
@mkdir(__DIR__.'/leads', 0755, true);
$csv = __DIR__.'/leads/diagnosticos.csv';
$exists = file_exists($csv);
$fh = fopen($csv, 'a');
if ($fh) {
  if (!$exists) { fputcsv($fh, ['fecha','tipo','nombre','empresa','correo','telefono','datos_json']); }
  fputcsv($fh, [$fecha,$tipo,$nombre,$empresa,$correo,$telefono,json_encode($_POST, JSON_UNESCAPED_UNICODE)]);
  fclose($fh);
}
@mail($destino, $asunto, $cuerpo, $headers);
header('Location: gracias-diagnostico.html');
exit;
?>