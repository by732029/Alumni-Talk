package com.alumnitalk.backend.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

/**
 * Payload for PUT /api/users/profile. All fields optional/nullable -
 * only non-null fields are applied (partial update).
 */
@Getter
@Setter
public class UserProfileUpdateRequest {

    @Size(max = 100)
    private String name;

    @Size(max = 1000, message = "Bio must be under 1000 characters")
    private String bio;

    @Min(value = 1950, message = "Graduation year seems invalid")
    @Max(value = 2100, message = "Graduation year seems invalid")
    private Integer graduationYear;

    @Size(max = 100)
    private String branch;

    private String profileImage;
}
