$(window).on("load", function () {
    // slideshow
    let slideIndex = $(".slide.active").index();
    slideIndex = slideIndex === -1 ? 0 : slideIndex; // fallback
    const slideLen = $(".slide").length;
  
    function slideshow() {
      $(".slide").removeClass("active").eq(slideIndex).addClass("active");
      slideIndex = (slideIndex + 1) % slideLen;
      setTimeout(slideshow, 5000);
    }
    slideshow();
  });
  
  // invitation card toggle
  const cards = document.querySelectorAll(".invitation-card");
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.toggle("closed");
      card.classList.toggle("open");
    });
  });
  
  // everything else
  $(document).ready(function () {
    // sticky header on scroll
    $(window).scroll(function () {
      if ($(this).scrollTop() > 100) {
        $(".header").addClass("fixed");
      } else {
        $(".header").removeClass("fixed");
      }
    });
  
    // scrollIt.js init
    $.scrollIt({
      topOffset: -50,
    });
  
    // hamburger nav toggle
    $(".header .nav").hide();
  
    $(".hb").click(function () {
      $(".header .nav").slideToggle();
    });
  
    $(".header .nav").click(function () {
      if ($(window).width() < 587) {
        $(this).slideToggle();
      }
    });
  
    // filtering logic
    peoplefilter($(".flbtn.active").attr("data-target"));
  
    $(".flbtn").on("click", function () {
      const target = $(this).attr("data-target");
      peoplefilter(target);
    });
  
    function peoplefilter(target) {
      console.log(`Filtering for: ${target}`);
      $(".flbtn").removeClass("active");
      $(`.flbtn[data-target='${target}']`).addClass("active");
  
      $(".familph").hide();
      $(`.familph[data-category='${target}']`).fadeIn();
    }
  });
  