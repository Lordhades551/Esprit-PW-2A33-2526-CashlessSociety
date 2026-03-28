<?php
require_once 'controllers/MerchantController.php';

function routeMerchant($method, $endpoint) {
    $controller = new MerchantController();
    $parts = explode('/', trim($endpoint, '/'));
    $id = isset($parts[2]) ? $parts[2] : null;
    
    switch($method) {
        case 'POST':
            if (strpos($endpoint, '/register') !== false) {
                // TODO: Register new merchant
            }
            break;
        case 'GET':
            if ($id) {
                // TODO: Get merchant by ID
            } else {
                // TODO: Get all merchants
            }
            break;
        case 'PUT':
            // TODO: Update merchant
            break;
    }
}
?>