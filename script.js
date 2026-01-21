$(window).on("load",function(){
    // sideshow
    let slideIndex = $(".slide.active").index();
    const slideLen = $(".slide").length;

    function slideshow(){
        $(".slide").removeClass("active").eq(slideIndex).addClass("active");
        if(slideIndex == slideLen-1){
            slideIndex = 0;
        }
        else{
            slideIndex++;
        }
        setTimeout(slideshow,5000)
    }
    slideshow();

})

// chatgpt card
/*const card = document.getElementById('invitationCard');
  card.addEventListener('click', () => {
    if (card.classList.contains('closed')) {
      card.classList.remove('closed');
      card.classList.add('open');
    } else {
      card.classList.remove('open');
      card.classList.add('closed');
    }
  });*/
  // Select all invitation cards
const cards = document.querySelectorAll('.invitation-card');
// Add event listeners to each card
cards.forEach((card) => {
  card.addEventListener('click', () => {
    if (card.classList.contains('closed')) {
      card.classList.remove('closed');
      card.classList.add('open');
    } else {
      card.classList.remove('open');
      card.classList.add('closed');
    }
  });
});

// family switch

$(document).ready(function() {

  $(window).scroll(function(){
    if($(this).scrollTop() > 100){
      $(".header").addClass("fixed");
    }
    else{
      $(".header").removeClass("fixed");
    }
  })
  // scrollit
    $.scrollIt({
      topOffset: -50
    });

    // na toggle

    // $(".hb").click(function(){
    //   $(".header .nav").slideToggle();
    // })
    // $(".header .nav").click(function(){
    //   if($(window).width() < 587){
    //     $(".header .nav").slideToggle();
    //   }
    // });
    $(document).ready(function() {
      // Hide the nav menu by default on page load
      $(".header .nav").hide();
    
      // Toggle nav when hamburger is clicked
      $(".hb").click(function() {
        $(".header .nav").slideToggle();
      });
    
      // Hide nav when a nav item is clicked on small screens
      $(".header .nav").click(function() {
        if ($(window).width() < 587) {
          $(this).slideToggle();
        }
      });
    });
    
  // Initialize filtering based on the currently active button
  peoplefilter($(".flbtn.active").attr("data-target"));

  // Add click event listener to filter buttons
  $(".flbtn").on("click", function() {
    const target = $(this).attr("data-target");
    peoplefilter(target);
  });

  function peoplefilter(target) {
    console.log(`Filtering for: ${target}`);
    
    // Remove active class from all buttons and add it to the clicked button
    $(".flbtn").removeClass("active");
    $(`.flbtn[data-target='${target}']`).addClass("active");

    // Hide all elements and show only the matching ones
    $(".familph").hide();
    $(`.familph[data-category='${target}']`).fadeIn();
  }
});


  
  