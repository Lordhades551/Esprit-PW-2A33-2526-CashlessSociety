<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

require_once 'routes/api.php';

// Simple router
$request_uri = explode('?', $_SERVER['REQUEST_URI'], 2);
$endpoint = rtrim($request_uri[0], '/');
$method = $_SERVER['REQUEST_METHOD'];

route($method, $endpoint);
?>