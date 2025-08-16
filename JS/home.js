/* <!-- Student info for Term Project --> */
/* <!-- Morsal Mozneb | Student #: A01187092 | Mobile Web MDIA 1472 + Web Scripting 1 MDIA 2294 Term Project --> */
/* <!-- ----------------------------------------------- --> */

// Wait for page to load before running code
document.addEventListener("DOMContentLoaded", function () {
    
    // Mobile menu setup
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
            menu.style.height = isOpen ? "0" : "200px";
            menuToggle.classList.toggle("active", !isOpen);
            menuToggle.setAttribute("aria-expanded", String(!isOpen));
        });

        // Close menu when screen gets bigger (desktop view)
        window.addEventListener("resize", function () {
            if (window.innerWidth >= 768) {
                menu.style.height = "auto";
                menu.setAttribute("data-open", "0");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    // Particles.js background animation
    // Check if particles library is loaded
    if (typeof particlesJS !== "undefined") {
        // Setup animated background particles
        particlesJS("particles-js", {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } }, // How many particles
                color: { value: "#5F22D9" }, // Purple color
                shape: { type: "circle" }, // Round particles
                opacity: { value: 0.5 }, // Semi-transparent
                size: { value: 3, random: true }, // Small random sizes
                line_linked: { enable: true, distance: 150, color: "#5F22D9", opacity: 0.4, width: 1 }, // Connect with lines
                move: { enable: true, speed: 6, out_mode: "out" } // Move around screen
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: { enable: true, mode: "repulse" }, // Push away on hover
                    onclick: { enable: true, mode: "push" }, // Add particles on click
                    resize: true // Adjust on window resize
                }
            },
            retina_detect: true // Look good on high-resolution screens
        });
    }

    // Countup.js number aimation
    // Check if CountUp library is loaded
    if (typeof CountUp !== "undefined") {
        // Get all counter elements
        const counters = document.querySelectorAll(".counter");
        let started = false; // Track if animation started

        // Function to start counting animation
        function startCounters() {
            if (started) return; // Only run once
            started = true;
            
            // Animate each counter
            counters.forEach(function(counter){
                var target = parseInt(counter.getAttribute("data-target"), 10); // Get target number
                var instance = new CountUp.CountUp(counter, target, { duration: 2, separator: '' }); // Create animation
                if (!instance.error) instance.start(); // Start if no errors
            });
        }

        // Find the CTA section to watch
        const cta = document.querySelector(".cta-section");
        if (cta) {
            // Watch for when CTA section comes into view
            const observer = new IntersectionObserver(function(entries){
                entries.forEach(function(entry){
                    if (entry.isIntersecting) startCounters(); // Start animation when visible
                });
            }, { threshold: 0.2 }); // Trigger when 20% visible
            observer.observe(cta); // Start watching
        }
    }

    // AOS SCROLL ANIMATIONS
    // Check if AOS library is loaded
    if (typeof AOS !== "undefined") {
        // Initialize scroll animations
        AOS.init({
            duration: 1000, // Animation length
            once: true, // Only animate once
            offset: window.innerWidth >= 1200 ? 200 : (window.innerWidth >= 768 ? 150 : 100), // When to trigger
            disable: function(){ return window.innerWidth < 768; } // Disable on mobile
        });
        
        // Refresh on window resize
        window.addEventListener("resize", function(){ 
            AOS.refresh(); 
        });
    }

    // Smooth scroll for anchor links
    // Get all links that start with #
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    
    // Add smooth scroll to each link
    smoothScrollLinks.forEach(function(link) {
        link.addEventListener("click", function(e) {
            const targetId = link.getAttribute("href").slice(1); // Get target ID
            if (!targetId) return; // Skip if no target
            
            const target = document.getElementById(targetId); // Find target element
            if (target) {
                e.preventDefault(); // Stop default jump
                target.scrollIntoView({ behavior: "smooth", block: "start" }); // Smooth scroll
                
                // Close mobile menu after clicking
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

    // Skill cards reveal animation
    // Get all skill cards
    const skillCards = document.querySelectorAll(".skill-item");
    
    // Hide all cards initially
    skillCards.forEach(function(card) {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });
    
    // Function to show cards when scrolled into view
    function revealCardsOnScroll() {
        skillCards.forEach(function(card) {
            const rect = card.getBoundingClientRect(); // Get position
            if (rect.top < window.innerHeight - 150) { // If near viewport
                card.style.opacity = "1"; // Show card
                card.style.transform = "translateY(0)"; // Move to position
            }
        });
    }
    
    // Check on scroll and page load
    window.addEventListener("scroll", revealCardsOnScroll);
    revealCardsOnScroll();

    // Floating shapes animation
    // Get all floating shapes
    const floatingShapes = document.querySelectorAll(".shape");
    
    // Function to randomly move shapes
    function animateShapes() {
        floatingShapes.forEach(function(shape) {
            const x = Math.random() * 20 - 10; // Random X position
            const y = Math.random() * 20 - 10; // Random Y position
            shape.style.transform = "translate(" + x + "px, " + y + "px)";
        });
    }
    
    // Move shapes every 3 seconds
    setInterval(animateShapes, 3000);

    // Character mouse follow effect 
    // Get character and sign elements
    const heroCharacter = document.querySelector(".hero-character-back");
    const heroSign = document.querySelector(".hero-sign");
    
    if (heroCharacter) {
        const characterImage = heroCharacter.querySelector(".character-image-back");
        
        // Follow mouse movement
        document.addEventListener("mousemove", function(e) {
            const cx = window.innerWidth / 2; // Center X
            const cy = window.innerHeight / 2; // Center Y
            const ox = (e.clientX - cx) / cx * 10; // Offset X
            const oy = (e.clientY - cy) / cy * 10; // Offset Y
            
            if (characterImage) {
                characterImage.style.transform = "translate(" + ox + "px, " + oy + "px)";
                characterImage.style.transition = "transform 0.1s ease-out";
            }
        });
        
        // Bounce animation on click
        characterImage.addEventListener("click", function() {
            this.style.animation = "bounce 0.6s ease";
            setTimeout(function() { 
                characterImage.style.animation = ""; 
            }, 600);
        });
        
        // Make cursor pointer
        characterImage.style.cursor = "pointer";
    }

    // Card tilt effect 
    if (heroSign) {
        const textContainer = heroSign.querySelector(".hero-text-container");
        
        // Tilt card based on mouse position
        heroSign.addEventListener("mousemove", function(e) {
            const rect = this.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const rx = (e.clientY - centerY) / 20; // Rotation X
            const ry = (centerX - e.clientX) / 20; // Rotation Y
            
            textContainer.style.transform = "perspective(1000px) rotateX(" + rx + "deg) rotateY(" + ry + "deg)";
            textContainer.style.transition = "transform 0.1s ease-out";
        });
        
        // Reset tilt when mouse leaves
        heroSign.addEventListener("mouseleave", function() {
            textContainer.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
            textContainer.style.transition = "transform 0.3s ease";
        });
    }

    // Header background on scroll
    // Change header background when scrolling
    window.addEventListener("scroll", function() {
        const header = document.querySelector(".site-header");
        if (!header) return;
        
        if (window.pageYOffset > 100) { // If scrolled down
            header.style.background = "rgba(1, 1, 1, 0.7)";
            header.style.backdropFilter = "blur(20px)";
            header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.3)";
        } else { // If at top
            header.style.background = "rgba(1, 1, 1, 0.85)";
            header.style.backdropFilter = "blur(20px)";
            header.style.boxShadow = "none";
        }
    });
});

// JQUERY CODE ==> Additional interactive features
$(function () {
    
    // Scroll to top button
    // Create scroll to top button
    const scrollTopButton = $('<button class="scroll-top-btn">↑</button>');
    $("body").append(scrollTopButton); // Add to page
    scrollTopButton.hide(); // Hide initially

    // Style the button
    scrollTopButton.css({
        position: "fixed", // Stay in place
        bottom: "30px", // Position from bottom
        right: "30px", // Position from right
        width: "50px",
        height: "50px",
        border: "none",
        borderRadius: "50%", // Make round
        background: "#5F22D9", // Purple background
        color: "#fff", // White text
        fontSize: "20px",
        cursor: "pointer",
        zIndex: 1000, // Show above everything
        transition: "0.3s"
    });

    // Show/hide button based on scroll position
    $(window).on("scroll", function () {
        if ($(this).scrollTop() > 500) { // If scrolled down 500px
            scrollTopButton.fadeIn(); // Show button
        } else {
            scrollTopButton.fadeOut(); // Hide button
        }
    });

    // Scroll to top when clicked
    scrollTopButton.on("click", function() {
        $("html, body").animate({scrollTop: 0}, 600); // Smooth scroll to top
    });

    // Skill card hover effect
    // Add hover animation to skill cards
    $(".skill-item").hover(
        function() { // On hover
            $(this).css({
                "box-shadow":"0 15px 35px rgba(95, 34, 217, 0.3)",
                "transform":"translateY(-10px) scale(1.02)"
            });
        },
        function() { // On hover out
            $(this).css({
                "box-shadow":"none",
                "transform":"translateY(0) scale(1)"
            });
        }
    );

    // Floating shapes click effect
    // Add click animation to floating shapes
    $(".shape").on("click", function() {
        // Scale up and make more visible
        $(this).css({
            "animation":"none",
            "transform":"scale(1.5)",
            "opacity":"0.8"
        });
        
        // Reset after half second
        setTimeout(function() {
            $(".shape").css({
                "animation":"float 6s ease-in-out infinite",
                "transform":"scale(1)",
                "opacity":"0.2"
            });
        }, 500);
    });
});