/* <!-- Student info for Term Project --> */
/* <!-- Morsal Mozneb | Student #: A01187092 | Mobile Web MDIA 1472 + Web Scripting 1 MDIA 2294 Term Project --> */
/* <!-- ----------------------------------------------- --> */

// Wait for page to load before running code
document.addEventListener("DOMContentLoaded", function () {
  
  // Mobile menu setup (same as home page)
  // Get the hamburger button and menu
  const menuToggle = document.querySelector(".js-menu-toggle");
  const menu = document.querySelector(".js-menu");

  // Only run if both elements exist on page
  if (menuToggle && menu) {
    
    // When hamburger button is clicked
    menuToggle.addEventListener("click", function (e) {
      e.preventDefault(); // Stop default link behavior
      
      // Check if menu is currently open
      const isOpen = menu.getAttribute('data-open') === '1';
      
      // Toggle menu open/closed
      menu.setAttribute("data-open", isOpen ? "0" : "1");
      menu.style.height = isOpen ? "0" : "250px";
      menuToggle.classList.toggle("active", !isOpen);
      
      // Update accessibility attribute
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    // Close menu when screen gets bigger (desktop view)
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 768) {
        menu.style.height = "auto";
        menu.setAttribute("data-open", "0");
        menuToggle.classList.remove("active");
        
        // Reset accessibility attribute on desktop
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }
});

// JQUERY CODE, Plugins and interactive features
$(function () {
  
  // Slick slider plugin
  // Setup the portfolio carousel with custom settings
  $(".portfolio-carousel").slick({
    slidesToShow: 3, // Show 3 slides on desktop
    slidesToScroll: 1, // Move 1 slide at a time
    autoplay: true, // Auto-advance slides
    autoplaySpeed: 3000, // Change every 3 seconds
    dots: false, // Hide dot indicators
    arrows: true, // Show arrow buttons
    
    // Custom arrow buttons with icons
    prevArrow: '<button type="button" class="slick-prev custom-arrow"><i class="fa fa-chevron-left"></i></button>',
    nextArrow: '<button type="button" class="slick-next custom-arrow"><i class="fa fa-chevron-right"></i></button>',
    
    // Responsive settings for different screen sizes
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 2 } }, // 2 slides on tablet
      { breakpoint: 768,  settings: { slidesToShow: 1, arrows: false } } // 1 slide on mobile, no arrows
    ]
  });

  // Style the custom arrows after slick loads
  // Set styles for arrow buttons
  $(".custom-arrow").css({
      "position": "absolute",
      "top": "50%",
      "transform": "translateY(-50%)",
      "background": "#5F22D9", // Purple background
      "color": "#fff", // White text
      "border": "none",
      "width": "40px",
      "height": "40px",
      "border-radius": "50%", // Make round
      "cursor": "pointer",
      "z-index": "10",
      "transition": "all 0.3s ease",
      "box-shadow": "0 4px 12px rgba(95, 34, 217, 0.3)" // Purple shadow
  });

  // Position arrows on left and right
  $(".slick-prev.custom-arrow").css("left", "-20px");
  $(".slick-next.custom-arrow").css("right", "-20px");

  // Arrow hover effects
  // Change color when hovering over arrows
  $(".custom-arrow").hover(
      function() { // On hover
          $(this).css({
              "background": "#51D6CA", // Change to teal
              "transform": "translateY(-50%) scale(1.1)", // Grow bigger
              "box-shadow": "0 6px 16px rgba(81, 214, 202, 0.4)" // Teal shadow
          });
      },
      function() { // On hover out
          $(this).css({
              "background": "#5F22D9", // Back to purple
              "transform": "translateY(-50%) scale(1)", // Back to normal size
              "box-shadow": "0 4px 12px rgba(95, 34, 217, 0.3)" // Purple shadow
          });
      }
  );

  // Lightbox plugin setup
  // Check if lightbox is loaded and set options
  if (window.lightbox) {
    lightbox.option({ 
      resizeDuration: 200, // How fast it resizes
      wrapAround: true, // Loop through images
      fadeDuration: 300 // How fast it fades in/out
    });
  }

  // Portfolio filter buttons
  // Create HTML for filter buttons
  const filterHTML = `
    <div class="portfolio-filters" style="text-align:center;margin: 10px 0 30px;">
      <button class="filter-btn active" data-filter="illustrator">Illustrator Designs</button>
      <button class="filter-btn" data-filter="web">Web Design Work</button>
      <button class="filter-btn" data-filter="print">Print Design Work</button>
      <button class="filter-btn" data-filter="uxui">UX/UI Work</button>
    </div>`;
  
  // Add filter buttons before the gallery
  $(".gallery-grid").before(filterHTML);

  // Style the filter buttons
  $(".filter-btn").css({
    padding:"10px 20px", 
    margin:"0 5px", 
    border:"none", 
    borderRadius:"25px", // Pill shape
    background:"#E4E4E4", // Light gray background
    color:"#2C016D", // Dark purple text
    cursor:"pointer", 
    transition:"0.3s"
  });
  
  // Style the active button differently
  $(".filter-btn.active").css({ 
    background:"#5F22D9", // Purple background
    color:"#FFFFFF" // White text
  });

  // Filter button click handler
  // When a filter button is clicked
  $(".filter-btn").on("click", function () {
    
    // Get which filter was clicked
    const filter = $(this).data("filter");
    
    // Remove active class from all buttons and reset colors
    $(".filter-btn").removeClass("active").css({ 
      background:"#E4E4E4", 
      color:"#2C016D" 
    });
    
    // Add active class to clicked button and change colors
    $(this).addClass("active").css({ 
      background:"#5F22D9", 
      color:"#FFFFFF" 
    });

    // Show or hide gallery items based on filter
    // Go through each gallery item
    $(".gallery-item").each(function(index) {
      const $item = $(this);
      
      // Show items based on which filter is selected
      if (filter === "illustrator" && index < 4) {
        $item.show(); // Show illustrator items (0-3)
      } else if (filter === "web" && index >= 4 && index < 8) {
        $item.show(); // Show web design items (4-7)
      } else if (filter === "print" && index >= 8 && index < 13) {
        $item.show(); // Show print design items (8-12)
      } else if (filter === "uxui" && index >= 13 && index < 18) {
        $item.show(); // Show UX/UI items (13-17)
      } else {
        $item.hide(); // Hide everything else
      }
    });
  });

  // Initilize filter, Show only illustrator designs by default
  $(".gallery-item").each(function(index) {
    if (index < 4) {
      $(this).show(); // Show first 4 items (illustrator)
    } else {
      $(this).hide(); // Hide everything else
    }
  });

  // Accessibility labels for gallery
  // Add aria-labels to gallery links for screen readers
  $("[data-lightbox]").each(function(){
    var title = $(this).attr("data-title"); // Get image title
    if (title) {
      $(this).attr("aria-label", title); // Set as aria-label
    }
  });

  // Scroll to top button
  // Create scroll to top button
  const scrollTopButton = $('<button class="scroll-top-btn">↑</button>');
  $("body").append(scrollTopButton); // Add to page
  scrollTopButton.hide(); // Hide initially
  
  // Style the scroll to top button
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

  // Gallery item hover effects
  // Add hover animation to gallery items
  $(".gallery-item").hover(
      function() { // On hover
          $(this).find(".gallery-placeholder").css({
              "transform": "scale(1.1)", // Grow bigger
              "box-shadow": "0 10px 25px rgba(95, 34, 217, 0.3)" // Purple shadow
          });
      },
      function() { // On hover out
          $(this).find(".gallery-placeholder").css({
              "transform": "scale(1)", // Back to normal size
              "box-shadow": 'none' // Remove shadow
          });
      }
  );

  // Work card hover effect
  // Add hover animation to work cards in slider
  $(".work-card").hover(
      function() { // On hover
          $(this).css({
              "transform": "translateY(-10px) scale(1.02)", // Lift up and grow
              "box-shadow": "0 15px 35px rgba(95, 34, 217, 0.3)" // Purple shadow
          });
      },
      function() { // On hover out
          $(this).css({
              "transform": "translateY(-5px) scale(1)", // Back to slight lift
              'box-shadow': "0 10px 25px rgba(95, 34, 217, 0.2)" // Lighter shadow
          });
      }
  );
});