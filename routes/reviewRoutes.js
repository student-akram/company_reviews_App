const express=require('express');
const router=express.Router();
const controller=require('../controllers/reviewController');
router.post('/reviews',controller.addReview);
router.get('/reviews',controller.getCompanyReviews);
module.exports=router;