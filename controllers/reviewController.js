const Review = require("../models/review");
exports.addReview=async(req,res)=>{
    try{
        

        const{company,pros,cons,rating}=req.body;
        const review=await  Review.create({
            company,
            pros,
            cons,
            rating
        })
        res.json({message:"Review Added",review})
    }
    catch(err){
        res.status(500).json({message:"Error adding review",error:err.message}) 
    }

};
exports.getCompanyReviews=async(req,res)=>{
    try{
        const companyName=req.params.company;
        const reviews=await Review.findAll({
            where:{company:companyName}
        })
         if(reviews.length===0){
            return res.json({message:"No reviews found for this company"})
        }
        let total=0;
        reviews.forEach(r=>total=total+r.rating);
        const avg=total/reviews.length;
        res.json({
         company: companyName,
         averageRating: avg.toFixed(1),
         reviews: reviews
        });

    } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

   
