package com.smartserve.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;


import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;



@Document(collection = "reviews")
public class Review {

    @Id
    private String id;

    @NotBlank(message="Reviewer Id is required")
    private String reviewerId;

    @NotBlank(message="Service Id is required")
    private String serviceId;

    @NotBlank(message="Booking Id is required")
    private String bookingId;

    @Min(value=1,message="Rating should be at least 1")
    @Max(value=5,message="Rating should not exceed 5")
    private int rating;

    @NotBlank(message="Comment cannot be empty")
    private String comment;

	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}

	public String getReviewerId() {
		return reviewerId;
	}

	public void setReviewerId(String reviewerId) {
		this.reviewerId = reviewerId;
	}

	public String getServiceId() {
		return serviceId;
	}

	public void setServiceId(String serviceId) {
		this.serviceId = serviceId;
	}

	public String getBookingId() {
		return bookingId;
	}

	public void setBookingId(String bookingId) {
		this.bookingId = bookingId;
	}

	public int getRating() {
		return rating;
	}

	public void setRating(int rating) {
		this.rating = rating;
	}

	public String getComment() {
		return comment;
	}

	public void setComment(String comment) {
		this.comment = comment;
	}
}