<?php
require_once 'config/config.php';

class MerchantTransaction {
    private $conn;
    private $table = "merchant_transactions";
    
    public $id;
    public $merchant_id;
    public $transaction_id;
    public $amount;
    public $fee;
    public $net_amount;
    public $status;
    
    public function __construct() {
        $this->conn = config::getConnexion();
    }
    
    // TODO: Implement create merchant transaction
    // TODO: Implement get by merchant ID
    // TODO: Implement settle transactions
    // TODO: Implement sales analytics
}
?>