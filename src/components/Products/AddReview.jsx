
import React, { useState } from "react";
import {
    Box,
    Typography,
    Rating,
    TextField,
    Button,
    Alert,
} from "@mui/material";

import useAddReviews from "../../hooks/useAddReviews";

export default function AddReview({ productId }) {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");

    const {
        mutate,
        isPending,
        isError,
        isSuccess,
        reset,
    } = useAddReviews(productId);

    const handleAddReview = () => {
        mutate(
            {
                Rating: rating,
                Comment: comment,
            },
            {
                onSuccess: () => {
                    setRating(0);
                    setComment("");
                },
            }
        );
    };

    return (
        <Box sx={{ mt: 4, p: 3, border: "1px solid", borderColor: "divider", borderRadius: 2 }}>
            <Typography variant="h6" fontWeight={700} mb={2}>
                Write a Review
            </Typography>

            <Typography mb={1}>
                Your Rating
            </Typography>

            <Rating
                value={rating}
                onChange={(event, newValue) => {
                    setRating(newValue);
                    reset();
                }}
                size="large"
            />

            <TextField
                fullWidth
                multiline
                rows={4}
                label="Your Comment"
                value={comment}
                onChange={(event) => {
                    setComment(event.target.value);
                    reset();
                }}
                sx={{ mt: 2, mb: 2 }}
            />

            {isError && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    Failed to submit your review. Please try again.
                </Alert>
            )}

            {isSuccess && (
                <Alert severity="success" sx={{ mb: 2 }}>
                    Your review was submitted successfully!
                </Alert>
            )}

            <Button
                variant="contained"
                onClick={handleAddReview}
                disabled={isPending || rating === 0 || !comment.trim()}
            >
                {isPending ? "Submitting..." : "Submit Review"}
            </Button>
        </Box>
    );
}
