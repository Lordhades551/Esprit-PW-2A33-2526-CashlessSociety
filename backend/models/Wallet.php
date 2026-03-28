<?php
require_once 'config/config.php';

class Wallet {
    private $conn;
    private $table = "wallets";
    
    public $id;
    public $user_id;
    public $balance;
    public $currency;
    public $is_active;
    
    public function __construct() {
        $this->conn = config::getConnexion();
    }
    
    // TODO: Implement create wallet
    // TODO: Implement get by user ID
    // TODO: Implement update balance (with atomic operation)
    // TODO: Implement freeze/unfreeze wallet
}
?>