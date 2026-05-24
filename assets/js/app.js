$(function () {
   let Searchicon = $('.mobile-search-icon');

   let SearchBody = $('#search-bar');

   let CrossBody = $('.cross')

   Searchicon.on('click', function () {
      SearchBody.addClass('Mobile-active')
   })

   CrossBody.on('click', function () {
      SearchBody.removeClass('Mobile-active')
   })

   // slick slider
   $('.slides').slick({
      arrows: true,
      dots: true,
   });

   // jequey filter
   $('.category-button').categoryFilter();

   // tool tip
   const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
   const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))

   // slick slider zoom
   $('.slider-for').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      fade: true,
      asNavFor: '.slider-nav'
   });
   $('.slider-nav').slick({
      slidesToShow: 3,
      slidesToScroll: 1,
      asNavFor: '.slider-for',
      dots: true,
      centerMode: false,
      focusOnSelect: true,
      vertical: true,
      prevArrow: `<span class="prev"><iconify-icon icon="oui:arrow-up" width="24" height="24"></iconify-icon></span>`,
      nextArrow: `<span class="next"><iconify-icon icon="ep:arrow-down" width="24" height="24"></iconify-icon></span>`,



      responsive: [
         {
            breakpoint: 1024,
            settings: {
               vertical: false,
               arrows: false,
               centerMode: false,
               centerPadding: '0px',
            }
         }


      ]


   });

   // jequery zoom plug in
   $(".example").imagezoomsl();


   // inc part start here

   let countPrice = $('.count-price');
   let converdtPrice = parseFloat($('.count-price').text())



   $('.inc').on('click', function () {

      let result = parseInt($('.count_result').val());

      if (result < 5) {
         result++;

         $('.count_result').val(result);

         // count price
         countPrice.text(converdtPrice * result)

         $('.dec').css({
            'cursor': 'pointer'
         })

      } else {
         $('.inc').css({
            'cursor': 'not-allowed'
         })
      }
   })


   // dec part start here



   $('.dec').on('click', function () {
      let decRslt = ($('.count_result').val());

      if (decRslt > 1) {
         decRslt--;
         $('.count_result').val(decRslt)

         // count price
         countPrice.text(converdtPrice * decRslt)

         $('.inc').css({
            'cursor': 'pointer'
         })
      } else {
         $('.dec').css({
            'cursor': 'not-allowed'
         })
      }
   })


   $('#example').countdown({
      date: '12/24/2026'
   }, function () {
      alert('Merry Christmas!');
   });



   // jQuery Version venoBox
   $('.venobox').venobox({
      // settings here
   });















   // //   inc part start

   // let countPrice = $('.count-price');

   // let convertedPrice = parseFloat(countPrice.text());




   // $('.inc').on('click', function () {
   //    let result = parseInt($('.count_result').val());

   //    if (result < 5) {
   //       result++;
   //       $('.count_result').val(result);

   //       countPrice.text(convertedPrice * result)


   //       $('.dec').css({
   //          'cursor': 'pointer'
   //       })
   //    } else {
   //       $('.inc').css({
   //          'cursor': 'not-allowed'
   //       })
   //    }
   // });


   // //   dec part start
   // $('.dec').on('click', function () {
   //    let decResult = parseInt($('.count_result').val());


   //    if (decResult > 1) {
   //       decResult--;
   //       $('.count_result').val(decResult)


   //       countPrice.text(convertedPrice * decResult)

   //       $('.inc').css({
   //          'cursor': 'pointer'
   //       })
   //    } else {
   //       $('.dec').css({
   //          'cursor': 'not-allowed'
   //       })
   //    }
   // })


   // // countdown start

   // $('#example').countdown({
   //    date: '12/24/2025 23:59:59'
   // }, function () {
   //    alert('Merry Christmas!');
   // });

   // // jQuery Version
   // $('.venobox').venobox({
   //    // settings here
   // });



});