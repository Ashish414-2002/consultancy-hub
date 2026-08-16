const Review = require('../models/Review');
const College = require('../models/College');

const createReview = async (req, res) => {
  try {
    const { college, rating, comment } = req.body;

    const review = new Review({
      user: req.user._id,
      college,
      rating,
      comment
    });

    const createdReview = await review.save();

    const collegeDoc = await College.findById(college);
    collegeDoc.reviews.push(createdReview._id);
    await collegeDoc.save();

    res.status(201).json(createdReview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getReviewsByCollege = async (req, res) => {
  try {
    const reviews = await Review.find({ college: req.params.collegeId })
      .populate('user', 'name avatar');
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const likeReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (review) {
      const alreadyLiked = review.likes.find(
        like => like.toString() === req.user._id.toString()
      );

      if (alreadyLiked) {
        review.likes = review.likes.filter(
          like => like.toString() !== req.user._id.toString()
        );
      } else {
        review.likes.push(req.user._id);
      }

      const updatedReview = await review.save();
      res.json(updatedReview);
    } else {
      res.status(404).json({ message: 'Review not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createReview,
  getReviewsByCollege,
  likeReview
};
