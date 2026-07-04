import ReviewsDAO from '../DAO/reviewsDAO.js';
export default class ReviewsController {

    static async apiUpdateReview(req, res, next) {
        try {
            const reviewId = req.body.review_id;
            const review =
                req.body.review; const
                    date = new Date();
            const ReviewResponse = await ReviewsDAO.updateReview(
                reviewId,
                req.body.user_id, 
                review,
                date
            );
            if (ReviewResponse.modifiedCount === 0) {
                throw new Error("unable to update review. User may not be original poster");
}
            res.json({ status: "success ", ReviewResponse: ReviewResponse });
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    }


   static async apiPostReview(req, res, next) {
    try {
        console.log("POST REVIEW CONTROLLER HIT");
        const movieId = req.body.movie_id;
        const review = req.body.review;

        const userInfo = {
            name: req.body.name,
            _id: req.body.user_id
        };

        const date = new Date();

        const reviewResponse = await ReviewsDAO.addReview(
            movieId,
            userInfo,
            review,
            date
        );

        res.json({
            status: "success",
            review_id: reviewResponse.insertedId
        });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
}

    static async apiDeleteReview(req, res, next) {
        try {
            const reviewId = req.body.review_id;
            const userId = req.body.user_id;
            console.log(reviewId)
            const ReviewResponse = await ReviewsDAO.deleteReview(
                reviewId,
                userId,
            );
            res.json({ status: "success ", ReviewResponse: ReviewResponse
            });
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    }
}

