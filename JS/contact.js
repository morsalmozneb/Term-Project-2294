/* <!-- Student info for Term Project --> */
/* <!-- Morsal Mozneb | Student #: A01187092 | Mobile Web MDIA 1472 + Web Scripting 1 MDIA 2294 Term Project --> */
/* <!-- ----------------------------------------------- --> */

// Wait for page to load before running code
document.addEventListener("DOMContentLoaded", function () {
    
    // Mobile menu setup(same as other pages)
    // Get the hamburger button and menu
    const menuToggle = document.querySelector(".js-menu-toggle");
    const menu = document.querySelector(".js-menu");

    // Only run if both elements exist on page
    if (menuToggle && menu) {
        
        // When hamburger button is clicked
        menuToggle.addEventListener("click", function (e) {
            e.preventDefault(); // Stop default link behavior
            
            // Check if menu is currently open
            const isOpen = menu.getAttribute("data-open") === "1";
            
            // Toggle menu open/closed
            menu.setAttribute("data-open", isOpen ? "0" : "1");
            menu.style.height = isOpen ? "0" : "250px"; // Show/hide menu
            menuToggle.classList.toggle("active", !isOpen); // Animate hamburger lines

            // Update accessibility attribute for screen readers
            menuToggle.setAttribute("aria-expanded", String(!isOpen));
        });

        // Close menu when screen gets bigger (desktop view)
        window.addEventListener("resize", function () {
            if (window.innerWidth >= 768) {
                menu.style.height = "auto"; // Reset menu height
                menu.setAttribute("data-open", "0"); // Mark as closed
                menuToggle.classList.remove("active"); // Reset hamburger animation
                
                // Reset accessibility attribute on desktop
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    // Smooth scroll for anchor links
    // Get all links that start with # (like #contact-form)
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    
    // Add smooth scroll to each link
    smoothScrollLinks.forEach(function(link) {
        link.addEventListener("click", function(e) {
            const targetId = link.getAttribute("href").slice(1); // Get target ID (remove #)
            
            if (!targetId) return; // Skip if no target
            
            const targetSection = document.getElementById(targetId); // Find target element
            
            // Scroll to section smoothly
            if (targetSection) {
                e.preventDefault(); // Stop default jump behavior
                targetSection.scrollIntoView({ 
                    behavior: "smooth", // Smooth scrolling
                    block: "start" // Scroll to top of element
                });
                
                // Close mobile menu after clicking (if on mobile)
                if (window.innerWidth < 768 && menu) {
                    menu.style.height = "0";
                    menu.setAttribute("data-open", "0");
                    
                    if (menuToggle) {
                        menuToggle.classList.remove("active");
                        menuToggle.setAttribute("aria-expanded", "false");
                    }
                }
            }
        });
    });

    // FORM FIELD FOCUS EFFECTS
    // Get all form input fields and textareas
    const formFields = document.querySelectorAll(".form-group input, .form-group textarea");
    
    // Add focus and blur effects to each field
    formFields.forEach(function(field) {
        
        // When user clicks in field (focus)
        field.addEventListener("focus", function() {
            this.parentElement.classList.add("focused"); // Add focused style to parent
        });
        
        // When user clicks out of field (blur)
        field.addEventListener("blur", function() {
            this.parentElement.classList.remove("focused"); // Remove focused style
        });
    });

});

// JQUERY CODE, Form validation and interactive features
$(function () {
    
    // Form validation plugin
    // Setup jQuery Validate plugin on contact form
    $("#contact-form").validate({
        
        // Validation rules for each field
        rules: {
            name: { 
                required: true, // Name field is required
                minlength: 2 // Must be at least 2 characters
            },
            email: { 
                required: true, // Email field is required
                email: true // Must be valid email format
            },
            subject: {
                minlength: 3 // If filled, must be at least 3 characters
            },
            message: { 
                required: true, // Message field is required
                minlength: 10 // Must be at least 10 characters
            }
        },
        
        // Custom error messages for each field
        messages: {
            name: { 
                required: "Please enter your full name", 
                minlength: "Name must be at least 2 characters" 
            },
            email: { 
                required: "Please enter your email address", 
                email: "Please enter a valid email address" 
            },
            subject: {
                minlength: "Subject must be at least 3 characters"
            },
            message: { 
                required: "Please enter your message", 
                minlength: "Message must be at least 10 characters" 
            }
        },
        
        // How error messages should look
        errorClass: "error-message", // CSS class for error styling
        errorElement: "span", // HTML element to wrap errors
        
        // What happens when form passes validation and is submitted
        submitHandler: function (form) {
            // Show success message to user
            alert("Thank you for your message! I will get back to you within 24 hours.");
            
            // Clear all form fields
            form.reset();
            
            // Don't actually submit form (this is just a demo)
            return false;
        }
    });

    // Scroll to top button
    // Create a button element for scrolling to top
    const scrollTopButton = $('<button class="scroll-top-btn">↑</button>');
    
    $("body").append(scrollTopButton); // Add button to page
    scrollTopButton.hide(); // Hide button initially
    
    // Style the scroll to top button
    scrollTopButton.css({
        position: "fixed", // Stay in same place when scrolling
        bottom: "30px", // 30px from bottom of screen
        right: "30px", // 30px from right side of screen
        width: "50px",
        height: "50px",
        border: "none",
        borderRadius: "50%", // Make it round
        background: "#5F22D9", // Purple background
        color: "#fff", // White text
        fontSize: "20px",
        cursor: "pointer",
        zIndex: 1000, // Show above everything else
        transition: "0.3s" // Smooth hover effects
    });

    // Show/hide button based on how far user has scrolled
    $(window).on("scroll", function () {
        if ($(this).scrollTop() > 500) { // If scrolled down more than 500px
            scrollTopButton.fadeIn(); // Show the button
        } else {
            scrollTopButton.fadeOut(); // Hide the button
        }
    });

    // When scroll to top button is clicked
    scrollTopButton.on("click", function() {
        $("html, body").animate({scrollTop: 0}, 600); // Smooth scroll to top in 600ms
    });

    // Contact card hover effect
    // Add hover animation to contact method cards
    $(".contact-method").hover(
        function() { // On mouse enter (hover)
            // Add shadow and lift effect
            $(this).css({
                "box-shadow": "0 15px 35px rgba(95, 34, 217, 0.2)", // Purple shadow
                "transform": "translateY(-8px)" // Move up 8px
            });
        },
        function() { // On mouse leave (hover out)
            // Return to normal state
            $(this).css({
                "box-shadow": "0 5px 15px rgba(0, 0, 0, 0.1)", // Normal shadow
                "transform": "translateY(-5px)" // Slight lift (original state)
            });
        }
    );

    // Form submission loading effect
    // Add loading state when form is submitted
    $("#contact-form").on("submit", function() {
        
        // Get the submit button
        const submitButton = $(this).find('button[type="submit"]');
        const originalText = submitButton.text(); // Save original button text
        
        // Change button text and disable it during "sending"
        submitButton.text("Sending...").prop("disabled", true);
        
        // Reset button back to normal after 2 seconds (fake loading time)
        setTimeout(function() {
            submitButton.text(originalText).prop("disabled", false);
        }, 2000);
    });

});