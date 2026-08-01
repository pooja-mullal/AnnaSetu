package dev.pooja.annasetu_server.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;

@Entity

public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private int id;

    private String username;

    private String email;

    private String password;

    private String role;

    private String phone;

    private String address;

    private String bio;

    @Lob
    @Column(columnDefinition = "LONGTEXT")

    private String profileImage;

    // ID

    public int getId() {

        return id;
    }

    public void setId(int id) {

        this.id = id;
    }

    // Username

    public String getUsername() {

        return username;
    }

    public void setUsername(String username) {

        this.username = username;
    }

    // Email

    public String getEmail() {

        return email;
    }

    public void setEmail(String email) {

        this.email = email;
    }

    // Password

    public String getPassword() {

        return password;
    }

    public void setPassword(String password) {

        this.password = password;
    }

    // Role

    public String getRole() {

        return role;
    }

    public void setRole(String role) {

        this.role = role;
    }

    // Phone

    public String getPhone() {

        return phone;
    }

    public void setPhone(String phone) {

        this.phone = phone;
    }

    // Address

    public String getAddress() {

        return address;
    }

    public void setAddress(String address) {

        this.address = address;
    }

    // Bio

    public String getBio() {

        return bio;
    }

    public void setBio(String bio) {

        this.bio = bio;
    }

    // Profile Image

    public String getProfileImage() {

        return profileImage;
    }

    public void setProfileImage(String profileImage) {

        this.profileImage = profileImage;
    }
}