<?php
// Copia este archivo como geo-config.php en la carpeta que CONTIENE public_html (nunca dentro de public_html).
// No subas geo-config.php al repositorio.
return [
    'dsn'     => 'mysql:host=127.0.0.1;port=3306;dbname=NOMBRE_BD;charset=utf8mb4',
    'usuario' => 'USUARIO_BD',
    'clave'   => 'CONTRASEÑA_BD',
    'secreto' => 'CADENA_ALEATORIA_DE_64_CARACTERES',   // firma los códigos y anonimiza las IP de los límites
    'origen'  => 'https://geo.jordigomez.es',
    'correo'  => 'hola@jordigomez.es',                  // remitente de los códigos de recuperación
];
