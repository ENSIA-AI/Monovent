# 🎯 MONOVENT - Event Management & Professional Networking Platform

## 📋 Project Overview

**Monovent** is a comprehensive web-based platform designed to connect event organizers with professionals and volunteers. The platform enables users to create accounts, build professional profiles, post events, and participate in event management through a user-friendly interface.

---

## 👤 User Registration & Profile Management

### 1. Account Creation

Users begin their journey by creating an account through the **Sign Up Form** where they provide:

- **Full Name** - User's complete name
- **Date of Birth** - User must be 13+ years old
- **Phone Number** - Format: 05/06/07 + 8 digits (e.g., 0512345678)
- **Email Address** - Unique identifier for the account
- **University** - Educational institution (optional during signup)
- **Qualifications** - Professional certifications or degrees (optional during signup)
- **Password** - Minimum 6 characters for security

### 2. Comprehensive Profile Management

After account creation, users can access their profile to add or edit additional information:

#### Required Information (Already in Profile)
- Full Name
- Email
- Phone Number
- Date of Birth

#### Optional Information (Can be Added Later)
- **Profile Picture** - User photo/avatar
- **About/Bio** - Professional summary and personal description
- **Location** - City/Country where user is based
- **Gender** - Male/Female
- **Years of Experience** - Professional experience in the field
- **Availability** - Full-time, Part-time, Freelance, Contract, or Not Available

### 3. Skills & Languages Management

The platform distinguishes between **Languages** and **Skills**:

| Aspect | Languages | Skills |
|--------|-----------|--------|
| **Definition** | Predefined languages the platform offers | User-defined professional competencies |
| **Quantity** | 8 languages available | User can add unlimited skills |
| **Input Method** | Checkbox selection | Free text input by user |
| **Available Languages** | English, French, Arabic, Spanish, German, Italian, Portuguese, Chinese, Japanese, Russian | User determines (e.g., Web Development, Data Analysis, Leadership, etc.) |

### 4. Social Media Integration

- LinkedIn URL
- Instagram URL
- GitHub URL
- Facebook URL
- Pinterest URL
- Twitter URL

### 5. Ratings & Reviews

Users can view **ratings and reviews** from other professionals they have previously worked with. This builds trust and credibility within the platform community. Each review includes:

- Star rating (1-5 stars)
- Written comment from the reviewer
- Date of the review

---

## 📅 Event Management System

### 1. Creating Events

Event organizers can create events by filling out an event creation form with the following information:

- **Event Name** - Title of the event
- **Description** - Detailed event information
- **Date & Time** - When the event takes place
- **Location** - Physical venue address
- **Event Image** - Promotional image for the event
- **Contact Email** - Organizer's email
- **Contact Phone** - Organizer's phone number
- **Social Media Links** - LinkedIn, Instagram profiles

### 2. Event Roles (Multiple Roles Per Event)

When creating an event, organizers can define **multiple roles** available for that event. This allows flexible event staffing.

> **Important Feature:** The same role can be added multiple times for the same event. For example, an event might have 3 "Coordinator" positions and 2 "Volunteer" positions.

For each role, organizers specify:

- **Role Name** - Title of the position (e.g., Event Coordinator, Volunteer, Speaker)
- **Role Description** - Detailed responsibilities
- **Type** - Either "Paid" or "Volunteer"

### 3. Event Discovery & Details

Events are displayed as cards on the homepage where users can:

- View event preview with image and basic info
- Click to see full event details
- Review all available roles for that event
- Decide whether to apply

---

## 🎯 Event Application & Role Selection

### 1. Joining an Event

When a user wants to participate in an event, they complete a **Join Event Form** that includes:

- **Experience Description** - Relevant past experiences
- **Motivation** - Why they want to join this event
- **Attendance Confirmation** - Yes, Maybe, or No
- **Additional Comments** - Any extra information

### 2. Multiple Role Application

A crucial feature of the platform is that users can **apply for multiple roles** within the same event. This gives them flexibility and increases their chances of being accepted.

> **Example:** A user applying to a conference event can apply for both "Speaker" and "Workshop Facilitator" roles simultaneously.

### 3. Organizer Review & Selection

The event organizer (who posted the event) receives the applications and can:

- Review all applications
- Review the applicant's profile and experience
- Accept or Reject the application
- Choose which role to accept the applicant for (if they applied for multiple roles)

### 4. Email Notifications

Automated email notifications are sent to:

- **Event Organizer:** When a new application is received
- **Applicant:** When their application is accepted or rejected

---

## 📊 User Portfolio & Event History

### 1. Portfolio Section

In a user's profile, there is a dedicated **PORTFOLIO** section that displays:

- All events the user has successfully joined and participated in
- Event details, dates, and roles performed
- A visual record of professional involvement

### 2. History Section

A separate **HISTORY** section shows:

- All events the user has posted/created as an organizer
- Event status and dates
- Number of applications and acceptances for each event

---

## 🔄 User Flow Diagram

```
Sign Up → Create Profile → Explore Events
    ↓
Apply to Event → Organizer Reviews → Accept/Reject
    ↓
Attend Event → Receive Reviews → Build Portfolio
```

---

## 🏗️ Technical Architecture

### Database Structure

The platform uses MySQL database with the following main tables:

- **users** - User account and profile information
- **events** - Event details created by organizers
- **roles** - Job positions/roles for events
- **event_roles** - Linking events with their available roles
- **applications** - User applications to events
- **reviews** - Ratings and reviews from other users
- **user_skills** - Skills associated with users
- **user_languages** - Languages spoken by users
- **notifications** - System notifications for applications and status changes
- **password_resets** - Password recovery functionality

### Technology Stack

| Component | Technology |
|-----------|-----------|
| **Frontend** | HTML5, CSS3, JavaScript |
| **Backend** | PHP |
| **Database** | MySQL / MariaDB |
| **Server** | Apache (via XAMPP) |

---

## ✨ Key Features Summary

- ✅ User registration with validation (age 13+, email format, phone format)
- ✅ Comprehensive profile management with 20+ information fields
- ✅ Language selection (8 predefined languages)
- ✅ Unlimited skill addition by users
- ✅ Event creation with multiple roles per event
- ✅ Multiple role application by users
- ✅ Application review system for event organizers
- ✅ Email notifications for applications and decisions
- ✅ User portfolio (events joined)
- ✅ Event history (events created)
- ✅ Rating and review system
- ✅ Social media profile links
- ✅ Password hashing for security
- ✅ Form validation with error display

---

## 👥 Team Contributions

### Frontend Development

| Developer | Hadjer Benhamou | Senouici Assia | Maatallah |
|-----------|-----------------|----------------|-----------|
| **Home Page** | ✅ | | |
| **Notifications Page** | ✅ | | |
| **Add Event Page** | ✅ | | |
| **Event Details Page** | ✅ | | |
| **Join Event Page** | ✅ | | |
| **Profile Page** | | ✅ | |
| **Edit Profile Page** | | ✅ | |
| **Full Portfolio Page** | | ✅ | |
| **Full History Page** | | ✅ | |
| **Reviews Page** | | ✅ | |
| **Sign In Page** | | | ✅ |
| **Sign Up Page** | | | ✅ |
| **Reset Password Page** | | | ✅ |
| **Edit History Page** | | | ✅ |

---

### Backend Development

| Developer | Hadjer Benhamou | Senouici Assia | Maatallah |
|-----------|-----------------|----------------|-----------|
| **Home Page Logic** | ✅ | | |
| **Notifications Backend** | ✅ | | |
| **Add Event Processing** | ✅ | | |
| **Event Details Logic** | ✅ | | |
| **Join Event Processing** | ✅ | | |
| **Profile Backend** | | ✅ | |
| **Edit Profile Processing** | | ✅ | |
| **Portfolio Logic** | | ✅ | |
| **History Logic** | | ✅ | |
| **Reviews Backend** | | ✅ | |
| **Sign In Processing** | | | ✅ |
| **Sign Up Processing** | | | ✅ |
| **Password Reset Logic** | | | ✅ |
| **Edit History Processing** | | | ✅ |

---

## 🎓 Educational Value

This project demonstrates proficiency in:

- Full-stack web development (Frontend + Backend)
- Database design and SQL
- User authentication and security
- Form validation and error handling
- Email integration and notifications
- Session management
- UI/UX design principles
- Object-oriented programming concepts
- RESTful concepts and HTTP methods
- Team collaboration and version control
- Agile development practices

---

## 📝 Form Validation

### Sign Up Validation

- ✅ Full name: Minimum 3 characters required
- ✅ Email: Valid email format required
- ✅ Password: Minimum 6 characters required
- ✅ Phone: Must start with 05, 06, or 07 and have 10 digits total
- ✅ Date of Birth: User must be 13+ years old
- ✅ Duplicate email: Each email can only be registered once

---

## 🔐 Security Features

- Password hashing using PHP `password_hash()` with PASSWORD_DEFAULT
- SQL injection prevention using prepared statements (PDO)
- HTML special characters encoding to prevent XSS attacks
- Session-based authentication
- Input validation on both frontend and backend

---

## 📧  Notifications

The system sends automated notifications for:

- New application received (to event organizer)
- Application accepted (to applicant)
- Application rejected (to applicant)

---

## 👨‍💻 Team Members

- **Hadjer Benhamou** - Frontend & Backend Developer (Events & Notifications)
- **Senouici Assia** - Frontend & Backend Developer (Profiles & Portfolio)
- **zahra Maatallah** - Frontend & Backend Developer (Authentication & History)






