<?php
require_once 'config/config.php';

class Merchant {
    private $conn;
    private $table = "merchants";
    
    public $id;
    public $user_id;
    public $business_name;
    public $business_type;
    public $tax_id;
    public $status;
    
    public function __construct() {
        $this->conn = config::getConnexion();
    }
    
    // TODO: Implement create merchant
    // TODO: Implement get by user ID
    // TODO: Implement update merchant
    // TODO: Implement update status (approve/suspend)
}
?>