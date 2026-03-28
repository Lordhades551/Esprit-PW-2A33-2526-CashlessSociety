<?php
require_once 'routes/user_routes.php';
require_once 'routes/wallet_routes.php';
require_once 'routes/payment_routes.php';
require_once 'routes/merchant_routes.php';
require_once 'routes/blockchain_routes.php';

function route($method, $endpoint) {
    $parts = explode('/', trim($endpoint, '/'));
    $resource = isset($parts[1]) ? $parts[1] : '';
    
    switch($resource) {
        case 'users':
        case 'auth':
            routeUser($method, $endpoint);
            break;
        case 'wallets':
        case 'transactions':
            routeWallet($method, $endpoint);
            break;
        case 'payments':
        case 'qr':
            routePayment($method, $endpoint);
            break;
        case 'merchants':
            routeMerchant($method, $endpoint);
            break;
        case 'blockchain':
        case 'security':
            routeBlockchain($method, $endpoint);
            break;
        default:
            echo json_encode(["message" => "API endpoint not found"]);
    }
}
?>