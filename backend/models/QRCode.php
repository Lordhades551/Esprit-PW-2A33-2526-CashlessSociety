<?php
require_once 'config/config.php';

class QRCode {
    private $conn;
    private $table = "qr_codes";
    
    public $id;
    public $user_id;
    public $merchant_id;
    public $qr_code;
    public $amount;
    public $expires_at;
    public $is_used;
    
    public function __construct() {
        $this->conn = config::getConnexion();
    }
    
    // TODO: Implement generate QR code
    // TODO: Implement validate QR code
    // TODO: Implement mark as used
    // TODO: Implement clean expired QR codes
}
?>