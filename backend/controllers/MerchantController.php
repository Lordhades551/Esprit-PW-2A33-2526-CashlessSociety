<?php
require_once 'models/Merchant.php';
require_once 'models/MerchantTransaction.php';

class MerchantController {
    private $merchant;
    private $merchantTransaction;
    
    public function __construct() {
        $this->merchant = new Merchant();
        $this->merchantTransaction = new MerchantTransaction();
    }
    
    // TODO: Implement merchant registration (pending approval)
    // TODO: Implement merchant profile management
    // TODO: Implement admin merchant approval
    // TODO: Implement merchant dashboard (sales, revenue)
    // TODO: Implement invoice generation
    // TODO: Implement sales analytics with charts
}
?>