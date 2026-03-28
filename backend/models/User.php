<?php
require_once 'config/config.php';

class User {
    private $conn;
    private $table = "users";
    
    public $id;
    public $username;
    public $email;
    public $password;
    public $role;
    public $status;
    public $two_factor_secret;
    public $two_factor_enabled;
    public $email_verified;
    
    public function __construct() {
        $this->conn = config::getConnexion();
    }
    
    // TODO: Implement create user
    // TODO: Implement find by email/username
    // TODO: Implement find by ID
    // TODO: Implement update user
    // TODO: Implement delete user
    // TODO: Implement update status (ban/activate)
    // TODO: Implement 2FA methods
}
?>