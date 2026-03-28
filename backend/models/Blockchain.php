<?php
require_once 'config/config.php';

class Blockchain {
    private $conn;
    private $table = "blocks";
    
    public $id;
    public $block_index;
    public $hash;
    public $previous_hash;
    public $timestamp;
    public $data;
    public $nonce;
    public $verified;
    
    public function __construct() {
        $this->conn = config::getConnexion();
    }
    
    // TODO: Implement create block (with proof of work)
    // TODO: Implement get last block
    // TODO: Implement get all blocks
    // TODO: Implement verify block hash
    // TODO: Implement verify chain integrity
}
?>