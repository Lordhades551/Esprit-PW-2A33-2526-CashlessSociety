<?php
require_once 'config/config.php';

class Transaction {
    private $conn;
    private $table = "transactions";
    
    public $id;
    public $transaction_hash;
    public $sender_id;
    public $receiver_id;
    public $amount;
    public $status;
    public $type;
    public $description;
    
    public function __construct() {
        $this->conn = config::getConnexion();
    }
    
    // TODO: Implement create transaction
    // TODO: Implement get by user ID
    // TODO: Implement update status
    // TODO: Implement get spending analytics
}
?>