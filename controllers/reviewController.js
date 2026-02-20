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
const { Op } = require("sequelize");   // add this at top

exports.getCompanyReviews = async (req, res) => {
  try {

    const companyName = req.query.search || "";

    const reviews = await Review.findAll({
      where: {
        company: {
          [Op.like]: `%${companyName}%`
        }
      }
    });

    if (reviews.length === 0) {
      return res.json([]);
    }

    // Group reviews by company
    const grouped = {};

    reviews.forEach(r => {
      if (!grouped[r.company]) {
        grouped[r.company] = [];
      }
      grouped[r.company].push(r);
    });

    const result = Object.keys(grouped).map(company => {

      const companyReviews = grouped[company];

      let total = 0;
      companyReviews.forEach(r => total += r.rating);

      const avg = total / companyReviews.length;

      return {
        company: company,
        averageRating: avg.toFixed(1),
        reviews: companyReviews
      };
    });

    res.json(result);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
   
