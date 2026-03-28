<?php
require_once 'config/config.php';

class SecurityLog {
    private $conn;
    private $table = "security_logs";
    
    public $id;
    public $user_id;
    public $event_type;
    public $ip_address;
    public $user_agent;
    public $details;
    public $severity;
    
    public function __construct() {
        $this->conn = config::getConnexion();
    }
    
    // TODO: Implement create log entry
    // TODO: Implement get by user ID
    // TODO: Implement get by severity
    // TODO: Implement detect suspicious patterns
}
?>