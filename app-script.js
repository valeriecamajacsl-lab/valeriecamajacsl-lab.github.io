    $(document).ready(function() {
      const historySwiper = new Swiper('.history-swiper', {
        loop: true,
        autoplay: {
          delay: 3000,
          disableOnInteraction: false,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
      });
      
      $('.nav-link').click(function(e) {
        e.preventDefault();
        const target = $($(this).attr('href'));
        if(target.length) {
          $('html, body').animate({
            scrollTop: target.offset().top - 70
          }, 800);
        }
      });
      
      $('.accordion-header').click(function() {
        $(this).find('i').toggleClass('fa-chevron-down fa-chevron-up');
        const content = $(this).next('.accordion-content');
        $('.accordion-content').not(content).removeClass('active').css('max-height', 0);
        $('.accordion-header').not(this).find('i').removeClass('fa-chevron-up').addClass('fa-chevron-down');
        content.toggleClass('active');
        if(content.hasClass('active')) {
          content.css('max-height', content.prop('scrollHeight') + 'px');
        } else {
          content.css('max-height', 0);
        }
      });
      
      $('.tab-button').click(function() {
        const target = $(this).data('target');
        $('.tab-button').removeClass('active');
        $(this).addClass('active');
        $('.tab-content').removeClass('active');
        $('#' + target + '-tab').addClass('active');
      });
      
      $('.view-details').click(function() {
        const adventureId = $(this).data('adventure');
        
        const adventures = {
          'pacaya': {
            title: 'Pacaya Volcano Hike',
            image: 'https://cdn.pixabay.com/photo/2013/11/05/16/23/volcano-205606_1280.jpg',
            content: `
              <p class="mb-4">Experience the thrill of hiking an active volcano and seeing real lava flows up close. This guided tour takes you through volcanic landscapes to the smoking cone of Pacaya.</p>
              
              <h4 class="font-bold mb-2">Tour Details:</h4>
              <ul class="list-disc pl-5 mb-4">
                <li>Duration: 6 hours (including transportation)</li>
                <li>Difficulty: Moderate</li>
                <li>Distance: 3.7 miles (6 km) round trip</li>
                <li>Elevation gain: 1,300 ft (400 m)</li>
                <li>Price: $30-45 per person (depending on group size)</li>
              </ul>
              
              <h4 class="font-bold mb-2">What to Bring:</h4>
              <ul class="list-disc pl-5 mb-4">
                <li>Sturdy hiking shoes</li>
                <li>Water (at least 1 liter)</li>
                <li>Camera</li>
                <li>Light jacket or sweater</li>
                <li>Sunscreen and hat</li>
              </ul>
              
              <p class="mb-4">Most tours include transportation from your hotel in Antigua, an English-speaking guide, and sometimes a marshmallow roast over hot volcanic rocks!</p>
            `
          },
          'acatenango': {
            title: 'Acatenango Overnight Trek',
            image: 'https://cdn.pixabay.com/photo/2016/12/17/18/51/antigua-1914228_1280.jpg',
            content: `
              <p class="mb-4">This challenging but rewarding overnight hike takes you up Acatenango Volcano (13,044 ft/3,976 m) for incredible views of neighboring Fuego Volcano's frequent eruptions.</p>
              
              <h4 class="font-bold mb-2">Tour Details:</h4>
              <ul class="list-disc pl-5 mb-4">
                <li>Duration: 2 days/1 night</li>
                <li>Difficulty: Challenging</li>
                <li>Distance: 8.7 miles (14 km) round trip</li>
                <li>Elevation gain: 5,150 ft (1,570 m)</li>
                <li>Price: $60-90 per person (depending on group size)</li>
              </ul>
              
              <h4 class="font-bold mb-2">What's Included:</h4>
              <ul class="list-disc pl-5 mb-4">
                <li>Transportation from Antigua</li>
                <li>English-speaking guide</li>
                <li>Camping equipment (tent, sleeping bag)</li>
                <li>Meals (dinner and breakfast)</li>
                <li>Walking stick</li>
              </ul>
              
              <p>This is one of Guatemala's most popular hikes, offering unforgettable views of erupting Fuego Volcano, especially stunning at night when the lava is most visible.</p>
            `
          },
          'coffee': {
            title: 'Coffee Plantation Tour',
            image: 'https://cdn.pixabay.com/photo/2016/09/04/08/12/coffee-plantation-1643820_1280.jpg',
            content: `
              <p class="mb-4">Guatemala produces some of the world's finest coffee, and a visit to a working coffee farm is a must-do experience. Learn about the entire process from bean to cup.</p>
              
              <h4 class="font-bold mb-2">Tour Details:</h4>
              <ul class="list-disc pl-5 mb-4">
                <li>Duration: 2-3 hours</li>
                <li>Difficulty: Easy</li>
                <li>Price: $20-35 per person</li>
                <li>Best time: Coffee harvest season (November-March)</li>
              </ul>
              
              <h4 class="font-bold mb-2">What You'll Experience:</h4>
              <ul class="list-disc pl-5 mb-4">
                <li>Walk through coffee fields and learn about cultivation</li>
                <li>See the processing facilities</li>
                <li>Learn about roasting techniques</li>
                <li>Participate in coffee cupping/tasting</li>
                <li>Purchase freshly roasted beans directly from the source</li>
              </ul>
              
              <p>Several coffee farms near Antigua offer tours, including Filadelfia Coffee Resort, De La Gente, and Finca El Pilar.</p>
            `
          },
          'atitlan': {
            title: 'Lake Atitlan Day Trip',
            image: 'https://cdn.pixabay.com/photo/2019/05/16/18/51/guatemala-4207642_1280.jpg',
            content: `
              <p class="mb-4">Lake Atitlan is often called one of the most beautiful lakes in the world. Surrounded by volcanoes and Maya villages, it makes for an incredible day trip from Antigua.</p>
              
              <h4 class="font-bold mb-2">Tour Details:</h4>
              <ul class="list-disc pl-5 mb-4">
                <li>Duration: Full day (10-12 hours)</li>
                <li>Distance from Antigua: About 2.5 hours each way</li>
                <li>Price: $50-75 per person</li>
              </ul>
              
              <h4 class="font-bold mb-2">What You'll Experience:</h4>
              <ul class="list-disc pl-5 mb-4">
                <li>Scenic drive through the highlands</li>
                <li>Boat tour to 2-3 villages around the lake</li>
                <li>Visit to traditional markets</li>
                <li>Optional visit to a weaving cooperative</li>
                <li>Lunch at a lakeside restaurant</li>
                <li>Stunning photo opportunities</li>
              </ul>
              
              <p>Many tours visit the villages of Panajachel, Santiago Atitlan, and San Juan La Laguna, each with its own unique character and crafts.</p>
            `
          },
          'hobbitenango': {
            title: 'Hobbitenango',
            image: 'https://cdn.pixabay.com/photo/2017/02/10/02/13/water-lily-2054386_1280.jpg',
            content: `
              <p class="mb-4">This unique eco-park was inspired by The Hobbit and offers stunning views, whimsical architecture, and great photo opportunities just 20 minutes from Antigua.</p>
              
              <h4 class="font-bold mb-2">Visit Details:</h4>
              <ul class="list-disc pl-5 mb-4">
                <li>Duration: Half day recommended</li>
                <li>Price: Q50 entrance fee</li>
                <li>Transportation: Shuttle available from Antigua for Q40 each way</li>
                <li>Opening hours: 8:00 AM - 6:00 PM daily</li>
              </ul>
              
              <h4 class="font-bold mb-2">What to Expect:</h4>
              <ul class="list-disc pl-5 mb-4">
                <li>Hobbit-inspired houses and architecture</li>
                <li>Giant hand viewpoint perfect for photos</li>
                <li>Archery and ax throwing activities</li>
                <li>Restaurant and bar with panoramic views</li>
                <li>Handcraft market</li>
                <li>Hiking trails</li>
              </ul>
              
              <p>Hobbitenango is particularly beautiful at sunset when you can watch the sun go down behind the volcanoes while enjoying a drink at the restaurant.</p>
            `
          },
          'chichi': {
            title: 'Chichicastenango Market',
            image: 'https://cdn.pixabay.com/photo/2019/09/24/17/26/fish-4501845_1280.jpg',
            content: `
              <p class="mb-4">Chichicastenango (often called "Chichi") hosts the largest and most famous indigenous market in Guatemala and possibly all of Central America, attracting vendors and visitors from across the region.</p>
              
              <h4 class="font-bold mb-2">Tour Details:</h4>
              <ul class="list-disc pl-5 mb-4">
                <li>Market days: Thursdays and Sundays only</li>
                <li>Duration: Full day</li>
                <li>Distance from Antigua: About 2.5 hours each way</li>
                <li>Price: $35-50 for organized tour</li>
              </ul>
              
              <h4 class="font-bold mb-2">What You'll Experience:</h4>
              <ul class="list-disc pl-5 mb-4">
                <li>Hundreds of stalls selling textiles, masks, pottery, and handicrafts</li>
                <li>Local Maya rituals at Santo Tomás Church</li>
                <li>Colorful processions and indigenous ceremonies</li>
                <li>Vibrant food market with local specialties</li>
                <li>Opportunity to purchase authentic souvenirs directly from artisans</li>
              </ul>
              
              <p>For the best experience, arrive early (around 8-9 AM) to see the market being set up and to avoid the largest crowds of tourists that arrive mid-morning.</p>
            `
          }
        };
        
        const adventure = adventures[adventureId];
        if(adventure) {
          $('#modal-title').text(adventure.title);
          $('#modal-image').attr('src', adventure.image);
          $('#modal-content').html(adventure.content);
          $('#adventure-modal').addClass('active');
        }
      });
      
      $('.view-map-btn').click(function() {
        const restaurantId = $(this).data('restaurant');
        const restaurantName = $(this).closest('.restaurant-card').find('h3').text();
        
        $('#map-modal-title').text(restaurantName + ' - Location');
        $('#map-modal-content').html(`<p class="text-center">This restaurant is located in the heart of Antigua Guatemala. In the full version, an interactive map would be displayed showing the exact location.</p>`);
        $('#map-modal').addClass('active');
      });
      
      $('.close-modal').click(function() {
        $('.modal').removeClass('active');
      });
      
      $('.modal').click(function(e) {
        if(e.target === this) {
          $(this).removeClass('active');
        }
      });
      
      $('.cuisine-filter').click(function() {
        $('.cuisine-filter').removeClass('active');
        $(this).addClass('active');
        
        const cuisine = $(this).data('cuisine');
        if(cuisine === 'all') {
          $('.restaurant-card').show();
        } else {
          $('.restaurant-card').hide();
          $('.restaurant-card[data-cuisine="' + cuisine + '"]').show();
        }
      });
      
      $('.rating-filter').click(function() {
        const rating = $(this).data('rating');
        
        $('.rating-filter').removeClass('text-accent-gold').addClass('text-gray-300');
        
        $('.rating-filter').each(function() {
          if($(this).data('rating') <= rating) {
            $(this).removeClass('text-gray-300').addClass('text-accent-gold');
          }
        });
        
        $('.restaurant-card').hide();
        $('.restaurant-card').each(function() {
          if($(this).data('rating') >= rating) {
            $(this).show();
          }
        });
      });
      
      $('#daterange').daterangepicker({
        opens: 'left',
        minDate: moment(),
        locale: {
          format: 'MMM D, YYYY'
        }
      });
      
      $('.min-rating-btn').click(function() {
        $('.min-rating-btn').removeClass('active');
        $(this).addClass('active');
      });
      
      function initRecentSearches() {
      }
      
      $('#search-lodging').click(function() {
        alert('Search criteria saved! In the full version, this would update the displayed accommodations based on your filters.');
      });
      
      $('.filter-pill .remove').click(function() {
        $(this).parent().remove();
      });
      
      initRecentSearches();
    });