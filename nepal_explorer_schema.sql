CREATE DATABASE IF NOT EXISTS nepal_explorer CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE nepal_explorer;

-- 1. USERS
CREATE TABLE users (
 user_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100) NOT NULL, email VARCHAR(150) NOT NULL UNIQUE,
 password VARCHAR(255) NOT NULL, role ENUM('tourist','guide','admin') NOT NULL DEFAULT 'tourist',
 country VARCHAR(100), phone VARCHAR(25), emergency_contact_name VARCHAR(100),
 emergency_contact_phone VARCHAR(25), avatar VARCHAR(500),
 preferred_language VARCHAR(30) DEFAULT 'English', preferred_currency CHAR(3) DEFAULT 'NPR',
 budget_level ENUM('low','medium','high')
) ENGINE=InnoDB;

CREATE TABLE health_conditions (
 health_condition_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE categories (
 category_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE user_health_conditions (
 user_id INT UNSIGNED NOT NULL, health_condition_id INT UNSIGNED NOT NULL,
 PRIMARY KEY(user_id, health_condition_id),
 CONSTRAINT fk_user_health_user FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
 CONSTRAINT fk_user_health_condition FOREIGN KEY(health_condition_id) REFERENCES health_conditions(health_condition_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE user_interests (
 user_id INT UNSIGNED NOT NULL, category_id INT UNSIGNED NOT NULL,
 PRIMARY KEY(user_id, category_id),
 CONSTRAINT fk_user_interests_user FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
 CONSTRAINT fk_user_interests_category FOREIGN KEY(category_id) REFERENCES categories(category_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 2. DESTINATIONS
CREATE TABLE regions (
 region_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL, province VARCHAR(100)
) ENGINE=InnoDB;

CREATE TABLE destinations (
 destination_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 region_id INT UNSIGNED NOT NULL, category_id INT UNSIGNED NOT NULL,
 name VARCHAR(150) NOT NULL, description TEXT, altitude_m INT UNSIGNED, max_altitude_m INT UNSIGNED,
 difficulty ENUM('easy','moderate','challenging','difficult'), price_from DECIMAL(12,2),
 duration_days SMALLINT UNSIGNED, best_season VARCHAR(100), health_risks TEXT, permits_required TEXT,
 latitude DECIMAL(10,7), longitude DECIMAL(10,7), is_high_altitude BOOLEAN NOT NULL DEFAULT FALSE,
 status ENUM('draft','published','inactive') NOT NULL DEFAULT 'draft',
 CONSTRAINT fk_destinations_region FOREIGN KEY(region_id) REFERENCES regions(region_id) ON DELETE RESTRICT ON UPDATE CASCADE,
 CONSTRAINT fk_destinations_category FOREIGN KEY(category_id) REFERENCES categories(category_id) ON DELETE RESTRICT ON UPDATE CASCADE,
 INDEX idx_destinations_name(name), INDEX idx_destinations_status(status)
) ENGINE=InnoDB;

CREATE TABLE destination_photos (
 photo_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, destination_id INT UNSIGNED NOT NULL,
 image_url VARCHAR(500) NOT NULL, caption VARCHAR(255), is_cover BOOLEAN NOT NULL DEFAULT FALSE,
 CONSTRAINT fk_destination_photos_destination FOREIGN KEY(destination_id) REFERENCES destinations(destination_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE destination_tips (
 tip_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, destination_id INT UNSIGNED NOT NULL,
 type VARCHAR(50), title VARCHAR(150) NOT NULL, description TEXT,
 CONSTRAINT fk_destination_tips_destination FOREIGN KEY(destination_id) REFERENCES destinations(destination_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE activities (
 activity_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, destination_id INT UNSIGNED NOT NULL,
 name VARCHAR(150) NOT NULL, difficulty ENUM('easy','moderate','challenging','difficult'), description TEXT,
 CONSTRAINT fk_activities_destination FOREIGN KEY(destination_id) REFERENCES destinations(destination_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE attractions (
 attraction_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, destination_id INT UNSIGNED NOT NULL,
 name VARCHAR(150) NOT NULL, type VARCHAR(80), latitude DECIMAL(10,7), longitude DECIMAL(10,7),
 CONSTRAINT fk_attractions_destination FOREIGN KEY(destination_id) REFERENCES destinations(destination_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE favourites (
 favourite_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, user_id INT UNSIGNED NOT NULL,
 destination_id INT UNSIGNED NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT fk_favourites_user FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
 CONSTRAINT fk_favourites_destination FOREIGN KEY(destination_id) REFERENCES destinations(destination_id) ON DELETE CASCADE ON UPDATE CASCADE,
 UNIQUE KEY uq_favourite_user_destination(user_id,destination_id)
) ENGINE=InnoDB;

-- 3. HOTELS
CREATE TABLE hotels (
 hotel_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, destination_id INT UNSIGNED NOT NULL,
 name VARCHAR(150) NOT NULL, description TEXT, location VARCHAR(255), latitude DECIMAL(10,7),
 longitude DECIMAL(10,7), price_per_night DECIMAL(12,2), star_rating DECIMAL(2,1),
 distance_km DECIMAL(8,2), amenities TEXT, booking_url VARCHAR(500), image_url VARCHAR(500),
 status ENUM('active','inactive') NOT NULL DEFAULT 'active',
 CONSTRAINT fk_hotels_destination FOREIGN KEY(destination_id) REFERENCES destinations(destination_id) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 4. REVIEWS
CREATE TABLE destination_reviews (
 destination_review_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, user_id INT UNSIGNED NOT NULL,
 destination_id INT UNSIGNED NOT NULL, rating TINYINT UNSIGNED NOT NULL, comment TEXT,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT chk_destination_rating CHECK(rating BETWEEN 1 AND 5),
 CONSTRAINT fk_destination_reviews_user FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
 CONSTRAINT fk_destination_reviews_destination FOREIGN KEY(destination_id) REFERENCES destinations(destination_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE hotel_reviews (
 hotel_review_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, user_id INT UNSIGNED NOT NULL,
 hotel_id INT UNSIGNED NOT NULL, rating TINYINT UNSIGNED NOT NULL, comment TEXT,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT chk_hotel_rating CHECK(rating BETWEEN 1 AND 5),
 CONSTRAINT fk_hotel_reviews_user FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
 CONSTRAINT fk_hotel_reviews_hotel FOREIGN KEY(hotel_id) REFERENCES hotels(hotel_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 5. GUIDES
CREATE TABLE guide_profiles (
 guide_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, user_id INT UNSIGNED NOT NULL UNIQUE,
 bio TEXT, languages VARCHAR(500), experience_years TINYINT UNSIGNED DEFAULT 0, specialties TEXT,
 price_per_day DECIMAL(12,2), region VARCHAR(100),
 verification_status ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
 rejection_reason TEXT, approved_by_user_id INT UNSIGNED, verified_at DATETIME,
 CONSTRAINT fk_guide_profiles_user FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
 CONSTRAINT fk_guide_profiles_approved_by FOREIGN KEY(approved_by_user_id) REFERENCES users(user_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE guide_reviews (
 guide_review_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, user_id INT UNSIGNED NOT NULL,
 guide_id INT UNSIGNED NOT NULL, rating TINYINT UNSIGNED NOT NULL, comment TEXT,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT chk_guide_rating CHECK(rating BETWEEN 1 AND 5),
 CONSTRAINT fk_guide_reviews_user FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
 CONSTRAINT fk_guide_reviews_guide FOREIGN KEY(guide_id) REFERENCES guide_profiles(guide_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE guide_documents (
 document_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, guide_id INT UNSIGNED NOT NULL,
 doc_type VARCHAR(80) NOT NULL, file_path VARCHAR(500) NOT NULL, uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT fk_guide_documents_guide FOREIGN KEY(guide_id) REFERENCES guide_profiles(guide_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE guide_certifications (
 certification_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, guide_id INT UNSIGNED NOT NULL,
 title VARCHAR(150) NOT NULL, description TEXT,
 CONSTRAINT fk_guide_certifications_guide FOREIGN KEY(guide_id) REFERENCES guide_profiles(guide_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE guide_availability (
 availability_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, guide_id INT UNSIGNED NOT NULL,
 available_date DATE NOT NULL, status ENUM('available','unavailable','booked') DEFAULT 'available',
 CONSTRAINT fk_guide_availability_guide FOREIGN KEY(guide_id) REFERENCES guide_profiles(guide_id) ON DELETE CASCADE ON UPDATE CASCADE,
 UNIQUE KEY uq_guide_available_date(guide_id,available_date)
) ENGINE=InnoDB;

CREATE TABLE guide_experiences (
 experience_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, guide_id INT UNSIGNED NOT NULL,
 title VARCHAR(150) NOT NULL, treks_count SMALLINT UNSIGNED DEFAULT 0,
 max_altitude_m INT UNSIGNED, duration_days SMALLINT UNSIGNED,
 CONSTRAINT fk_guide_experiences_guide FOREIGN KEY(guide_id) REFERENCES guide_profiles(guide_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 6. CHECKLIST AND HEALTH WARNINGS
CREATE TABLE checklist_templates (
 checklist_template_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, destination_id INT UNSIGNED NOT NULL,
 section VARCHAR(100), item_text VARCHAR(255) NOT NULL, sort_order SMALLINT UNSIGNED DEFAULT 0,
 CONSTRAINT fk_checklist_templates_destination FOREIGN KEY(destination_id) REFERENCES destinations(destination_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE user_checklist_items (
 user_checklist_item_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, user_id INT UNSIGNED NOT NULL,
 checklist_template_id INT UNSIGNED NOT NULL, is_checked BOOLEAN DEFAULT FALSE, checked_at DATETIME,
 CONSTRAINT fk_user_checklist_user FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
 CONSTRAINT fk_user_checklist_template FOREIGN KEY(checklist_template_id) REFERENCES checklist_templates(checklist_template_id) ON DELETE CASCADE ON UPDATE CASCADE,
 UNIQUE KEY uq_user_checklist_template(user_id,checklist_template_id)
) ENGINE=InnoDB;

CREATE TABLE destination_health_warnings (
 warning_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, destination_id INT UNSIGNED NOT NULL,
 health_condition_id INT UNSIGNED NOT NULL, min_altitude_m INT UNSIGNED, warning_message TEXT NOT NULL,
 CONSTRAINT fk_health_warnings_destination FOREIGN KEY(destination_id) REFERENCES destinations(destination_id) ON DELETE CASCADE ON UPDATE CASCADE,
 CONSTRAINT fk_health_warnings_condition FOREIGN KEY(health_condition_id) REFERENCES health_conditions(health_condition_id) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 7. FESTIVALS
CREATE TABLE festivals (
 festival_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, region_id INT UNSIGNED NOT NULL,
 name VARCHAR(150) NOT NULL, type VARCHAR(100), start_date DATE, end_date DATE,
 location VARCHAR(255), description TEXT, traditions TEXT, visitor_tips TEXT, image_url VARCHAR(500),
 CONSTRAINT fk_festivals_region FOREIGN KEY(region_id) REFERENCES regions(region_id) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 8. PHRASEBOOK AND QUIZ
CREATE TABLE phrase_categories (
 phrase_category_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE phrases (
 phrase_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, phrase_category_id INT UNSIGNED NOT NULL,
 english VARCHAR(255) NOT NULL, nepali VARCHAR(255) NOT NULL, romanised VARCHAR(255), audio_url VARCHAR(500),
 CONSTRAINT fk_phrases_category FOREIGN KEY(phrase_category_id) REFERENCES phrase_categories(phrase_category_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE favourite_phrases (
 user_id INT UNSIGNED NOT NULL, phrase_id INT UNSIGNED NOT NULL, PRIMARY KEY(user_id,phrase_id),
 CONSTRAINT fk_favourite_phrases_user FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
 CONSTRAINT fk_favourite_phrases_phrase FOREIGN KEY(phrase_id) REFERENCES phrases(phrase_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE quiz_questions (
 question_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, type VARCHAR(80), question_text TEXT NOT NULL, image_url VARCHAR(500)
) ENGINE=InnoDB;

CREATE TABLE quiz_options (
 option_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, question_id INT UNSIGNED NOT NULL,
 option_text VARCHAR(255) NOT NULL, is_correct BOOLEAN DEFAULT FALSE,
 CONSTRAINT fk_quiz_options_question FOREIGN KEY(question_id) REFERENCES quiz_questions(question_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE quiz_attempts (
 attempt_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, user_id INT UNSIGNED NOT NULL,
 score SMALLINT UNSIGNED DEFAULT 0, total_questions SMALLINT UNSIGNED NOT NULL,
 taken_at DATETIME DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT fk_quiz_attempts_user FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE quiz_attempt_answers (
 attempt_answer_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, attempt_id INT UNSIGNED NOT NULL,
 question_id INT UNSIGNED NOT NULL, selected_option_id INT UNSIGNED, is_correct BOOLEAN DEFAULT FALSE,
 CONSTRAINT fk_quiz_answers_attempt FOREIGN KEY(attempt_id) REFERENCES quiz_attempts(attempt_id) ON DELETE CASCADE ON UPDATE CASCADE,
 CONSTRAINT fk_quiz_answers_question FOREIGN KEY(question_id) REFERENCES quiz_questions(question_id) ON DELETE CASCADE ON UPDATE CASCADE,
 CONSTRAINT fk_quiz_answers_option FOREIGN KEY(selected_option_id) REFERENCES quiz_options(option_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 9. PACKAGES
CREATE TABLE packages (
 package_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, destination_id INT UNSIGNED NOT NULL,
 created_by_user_id INT UNSIGNED NOT NULL, title VARCHAR(150) NOT NULL, duration_days SMALLINT UNSIGNED NOT NULL,
 price DECIMAL(12,2) NOT NULL, difficulty ENUM('easy','moderate','challenging','difficult'),
 inclusions TEXT, exclusions TEXT, status ENUM('draft','published','inactive') DEFAULT 'draft',
 CONSTRAINT fk_packages_destination FOREIGN KEY(destination_id) REFERENCES destinations(destination_id) ON DELETE RESTRICT ON UPDATE CASCADE,
 CONSTRAINT fk_packages_created_by FOREIGN KEY(created_by_user_id) REFERENCES users(user_id) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE package_itinerary_days (
 itinerary_day_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, package_id INT UNSIGNED NOT NULL,
 day_number SMALLINT UNSIGNED NOT NULL, title VARCHAR(150), description TEXT,
 CONSTRAINT fk_itinerary_package FOREIGN KEY(package_id) REFERENCES packages(package_id) ON DELETE CASCADE ON UPDATE CASCADE,
 UNIQUE KEY uq_package_day(package_id,day_number)
) ENGINE=InnoDB;

-- 10. BOOKINGS AND PAYMENTS
CREATE TABLE bookings (
 booking_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, booking_code VARCHAR(40) NOT NULL UNIQUE,
 user_id INT UNSIGNED NOT NULL, service_type ENUM('guide','package','hotel','destination') NOT NULL,
 guide_id INT UNSIGNED, package_id INT UNSIGNED, hotel_id INT UNSIGNED, destination_id INT UNSIGNED,
 start_date DATE NOT NULL, end_date DATE, travellers_count SMALLINT UNSIGNED DEFAULT 1,
 emergency_contact_name VARCHAR(100), emergency_contact_phone VARCHAR(25),
 subtotal DECIMAL(12,2) DEFAULT 0, service_fee DECIMAL(12,2) DEFAULT 0, total DECIMAL(12,2) DEFAULT 0,
 currency CHAR(3) DEFAULT 'NPR', status ENUM('pending','confirmed','cancelled','completed') DEFAULT 'pending',
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT fk_bookings_user FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE RESTRICT ON UPDATE CASCADE,
 CONSTRAINT fk_bookings_guide FOREIGN KEY(guide_id) REFERENCES guide_profiles(guide_id) ON DELETE SET NULL ON UPDATE CASCADE,
 CONSTRAINT fk_bookings_package FOREIGN KEY(package_id) REFERENCES packages(package_id) ON DELETE SET NULL ON UPDATE CASCADE,
 CONSTRAINT fk_bookings_hotel FOREIGN KEY(hotel_id) REFERENCES hotels(hotel_id) ON DELETE SET NULL ON UPDATE CASCADE,
 CONSTRAINT fk_bookings_destination FOREIGN KEY(destination_id) REFERENCES destinations(destination_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE booking_travellers (
 traveller_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, booking_id INT UNSIGNED NOT NULL,
 full_name VARCHAR(150) NOT NULL, passport_number VARCHAR(50), nationality VARCHAR(100),
 date_of_birth DATE, is_lead BOOLEAN DEFAULT FALSE,
 CONSTRAINT fk_booking_travellers_booking FOREIGN KEY(booking_id) REFERENCES bookings(booking_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE payments (
 payment_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, booking_id INT UNSIGNED NOT NULL,
 method VARCHAR(50) NOT NULL, amount DECIMAL(12,2) NOT NULL, currency CHAR(3) DEFAULT 'NPR',
 status ENUM('pending','successful','failed','refunded') DEFAULT 'pending',
 transaction_ref VARCHAR(150), paid_at DATETIME,
 CONSTRAINT fk_payments_booking FOREIGN KEY(booking_id) REFERENCES bookings(booking_id) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 11. OTHER
CREATE TABLE google_connections (
 connection_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, user_id INT UNSIGNED NOT NULL,
 service VARCHAR(80) NOT NULL, access_token TEXT, refresh_token TEXT, expires_at DATETIME,
 sync_enabled BOOLEAN DEFAULT TRUE, last_synced_at DATETIME,
 CONSTRAINT fk_google_connections_user FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE chat_messages (
 message_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, user_id INT UNSIGNED NOT NULL,
 session_id VARCHAR(100), sender ENUM('user','assistant','system') NOT NULL,
 message TEXT NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT fk_chat_messages_user FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE exchange_rates (
 rate_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, base_currency CHAR(3) NOT NULL,
 target_currency CHAR(3) NOT NULL, rate DECIMAL(18,8) NOT NULL,
 updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
 UNIQUE KEY uq_exchange_currency_pair(base_currency,target_currency)
) ENGINE=InnoDB;

-- End: 40 tables. Passwords must be stored as hashes, and OAuth tokens should be encrypted.
