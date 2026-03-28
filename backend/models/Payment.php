<?php
require_once 'config/config.php';

class Payment {
    private $conn;
    private $table = "payments";
    
    public $id;
    public $user_id;
    public $merchant_id;
    public $amount;
    public $payment_type;
    public $status;
    public $reference;
    
    public function __construct() {
        $this->conn = config::getConnexion();
    }
    
    // TODO: Implement create payment
    // TODO: Implement get by user ID
    // TODO: Implement update status
    // TODO: Implement refund payment
}
?>