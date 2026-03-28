<?php
require_once 'controllers/WalletController.php';

function routeWallet($method, $endpoint) {
    $controller = new WalletController();
    $parts = explode('/', trim($endpoint, '/'));
    $id = isset($parts[2]) ? $parts[2] : null;
    
    switch($method) {
        case 'GET':
            if (strpos($endpoint, '/balance') !== false) {
                // TODO: Get wallet balance
            } elseif ($id) {
                // TODO: Get wallet by ID
            } else {
                // TODO: Get all wallets (admin)
            }
            break;
        case 'POST':
            if (strpos($endpoint, '/transfer') !== false) {
                // TODO: Send money transfer
            } else {
                // TODO: Create wallet
            }
            break;
    }
}
?>