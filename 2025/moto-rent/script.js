document.addEventListener('DOMContentLoaded', function() {
    // Sample motorcycle data
    const motorcycles = [
        {
            id: 1,
            name: 'Ducati Monster',
            type: 'sport',
            image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            price: 89,
            features: {
                engine: '937cc',
                power: '111 HP',
                weight: '166 kg'
            }
        },
        {
            id: 2,
            name: 'Harley-Davidson Iron 883',
            type: 'cruiser',
            image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            price: 75,
            features: {
                engine: '883cc',
                power: '50 HP',
                weight: '247 kg'
            }
        },
        {
            id: 3,
            name: 'BMW R 1250 GS',
            type: 'adventure',
            image: 'https://images.unsplash.com/photo-1616711906333-23e9279b0416?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            price: 120,
            features: {
                engine: '1254cc',
                power: '136 HP',
                weight: '249 kg'
            }
        },
        {
            id: 4,
            name: 'Honda Gold Wing',
            type: 'touring',
            image: 'https://images.unsplash.com/photo-1571646750134-0e6e2c9fcc3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            price: 150,
            features: {
                engine: '1833cc',
                power: '126 HP',
                weight: '379 kg'
            }
        },
        {
            id: 5,
            name: 'Vespa Primavera',
            type: 'scooter',
            image: 'https://images.unsplash.com/photo-1598209279122-8e56eb2ff72d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            price: 45,
            features: {
                engine: '125cc',
                power: '10.7 HP',
                weight: '115 kg'
            }
        },
        {
            id: 6,
            name: 'Kawasaki Ninja ZX-10R',
            type: 'sport',
            image: 'https://images.unsplash.com/photo-1580310614729-ccd69652491d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            price: 110,
            features: {
                engine: '998cc',
                power: '203 HP',
                weight: '207 kg'
            }
        },
        {
            id: 7,
            name: 'Indian Scout',
            type: 'cruiser',
            image: 'https://images.unsplash.com/photo-1604429868519-8a64d14b5b99?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            price: 85,
            features: {
                engine: '1133cc',
                power: '100 HP',
                weight: '244 kg'
            }
        },
        {
            id: 8,
            name: 'Triumph Tiger 900',
            type: 'adventure',
            image: 'https://images.unsplash.com/photo-1614165936126-2ed18e471b3b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            price: 95,
            features: {
                engine: '888cc',
                power: '94 HP',
                weight: '201 kg'
            }
        },
        {
            id: 9,
            name: 'Honda PCX',
            type: 'scooter',
            image: 'https://images.unsplash.com/photo-1619771914272-e3c1ba17ba4d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
            price: 35,
            features: {
                engine: '125cc',
                power: '12.3 HP',
                weight: '130 kg'
            }
        }
    ];

    // Mobile menu functionality
    const menuToggle = document.getElementById('menu-toggle');
    const closeMenu = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeMenu) {
        closeMenu.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Close mobile menu when clicking on a link
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Populate motorcycles grid
    const motorcyclesGrid = document.getElementById('motorcycles-grid');
    const selectedMotorcycleSelect = document.getElementById('selected-motorcycle');

    function renderMotorcycles(filterType = 'all') {
        if (!motorcyclesGrid) return;
        
        motorcyclesGrid.innerHTML = '';
        
        const filteredMotorcycles = filterType === 'all' 
            ? motorcycles 
            : motorcycles.filter(moto => moto.type === filterType);
        
        filteredMotorcycles.forEach(motorcycle => {
            const motorcycleCard = document.createElement('div');
            motorcycleCard.className = 'motorcycle-card';
            motorcycleCard.setAttribute('data-type', motorcycle.type);
            
            motorcycleCard.innerHTML = `
                <div class="motorcycle-image">
                    <img src="${motorcycle.image}" alt="${motorcycle.name}">
                    <div class="motorcycle-type">${motorcycle.type.charAt(0).toUpperCase() + motorcycle.type.slice(1)}</div>
                </div>
                <div class="motorcycle-content">
                    <h3 class="motorcycle-title">${motorcycle.name}</h3>
                    <div class="motorcycle-features">
                        <div class="motorcycle-feature">
                            <i class="fas fa-tachometer-alt"></i>
                            <span>${motorcycle.features.engine}</span>
                        </div>
                        <div class="motorcycle-feature">
                            <i class="fas fa-bolt"></i>
                            <span>${motorcycle.features.power}</span>
                        </div>
                        <div class="motorcycle-feature">
                            <i class="fas fa-weight-hanging"></i>
                            <span>${motorcycle.features.weight}</span>
                        </div>
                    </div>
                    <div class="motorcycle-price">
                        <div>
                            <span class="price-amount">$${motorcycle.price}</span>
                            <span class="price-period">/day</span>
                        </div>
                        <a href="#book-now" class="btn btn-primary book-btn" data-id="${motorcycle.id}">Book Now</a>
                    </div>
                </div>
            `;
            
            motorcyclesGrid.appendChild(motorcycleCard);
        });
        
        // Add event listeners to book buttons
        const bookButtons = document.querySelectorAll('.book-btn');
        bookButtons.forEach(button => {
            button.addEventListener('click', function() {
                const motorcycleId = this.getAttribute('data-id');
                if (selectedMotorcycleSelect) {
                    selectedMotorcycleSelect.value = motorcycleId;
                }
            });
        });
    }

    // Populate motorcycle select options
    function populateMotorcycleSelect() {
        if (!selectedMotorcycleSelect) return;
        
        motorcycles.forEach(motorcycle => {
            const option = document.createElement('option');
            option.value = motorcycle.id;
            option.textContent = `${motorcycle.name} - $${motorcycle.price}/day`;
            selectedMotorcycleSelect.appendChild(option);
        });
    }

    // Initialize motorcycles grid and select
    renderMotorcycles();
    populateMotorcycleSelect();

    // Filter tabs functionality
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            filterTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Filter motorcycles
            const filterType = this.getAttribute('data-filter');
            renderMotorcycles(filterType);
        });
    });

    // Testimonial slider functionality
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const testimonialIndicators = document.querySelectorAll('.testimonial-indicator');
    const prevTestimonial = document.getElementById('prev-testimonial');
    const nextTestimonial = document.getElementById('next-testimonial');
    let currentTestimonial = 0;

    function showTestimonial(index) {
        // Hide all testimonials
        testimonialSlides.forEach(slide => slide.classList.remove('active'));
        testimonialIndicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Show selected testimonial
        testimonialSlides[index].classList.add('active');
        testimonialIndicators[index].classList.add('active');
        
        currentTestimonial = index;
    }

    if (prevTestimonial) {
        prevTestimonial.addEventListener('click', function() {
            let newIndex = currentTestimonial - 1;
            if (newIndex < 0) {
                newIndex = testimonialSlides.length - 1;
            }
            showTestimonial(newIndex);
        });
    }

    if (nextTestimonial) {
        nextTestimonial.addEventListener('click', function() {
            let newIndex = currentTestimonial + 1;
            if (newIndex >= testimonialSlides.length) {
                newIndex = 0;
            }
            showTestimonial(newIndex);
        });
    }

    testimonialIndicators.forEach(indicator => {
        indicator.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            showTestimonial(index);
        });
    });

    // Auto-rotate testimonials
    setInterval(function() {
        if (document.hasFocus()) {
            let newIndex = currentTestimonial + 1;
            if (newIndex >= testimonialSlides.length) {
                newIndex = 0;
            }
            showTestimonial(newIndex);
        }
    }, 5000);

    // FAQ accordion functionality
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', function() {
            // Close all other FAQs
            faqItems.forEach(faq => {
                if (faq !== item) {
                    faq.classList.remove('active');
                }
            });
            
            // Toggle current FAQ
            item.classList.toggle('active');
        });
    });

    // Set minimum date for date inputs
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const formattedToday = today.toISOString().split('T')[0];
    const formattedTomorrow = tomorrow.toISOString().split('T')[0];
    
    dateInputs.forEach(input => {
        input.setAttribute('min', formattedToday);
        
        // Set default value to today for pickup date
        if (input.id === 'pickup-date' || input.id === 'booking-pickup-date') {
            input.value = formattedToday;
        }
        
        // Set default value to tomorrow for return date
        if (input.id === 'return-date' || input.id === 'booking-return-date') {
            input.value = formattedTomorrow;
        }
    });

    // Search form functionality
    const searchForm = document.getElementById('search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const pickupDate = document.getElementById('pickup-date').value;
            const returnDate = document.getElementById('return-date').value;
            const motorcycleType = document.getElementById('motorcycle-type').value;
            
            // Scroll to motorcycles section
            document.getElementById('motorcycles').scrollIntoView({ behavior: 'smooth' });
            
            // Filter motorcycles by type if selected
            if (motorcycleType !== 'all') {
                // Find and click the corresponding filter tab
                const filterTab = document.querySelector(`.filter-tab[data-filter="${motorcycleType}"]`);
                if (filterTab) {
                    filterTab.click();
                }
            }
            
            // Set the dates in the booking form
            const bookingPickupDate = document.getElementById('booking-pickup-date');
            const bookingReturnDate = document.getElementById('booking-return-date');
            
            if (bookingPickupDate) bookingPickupDate.value = pickupDate;
            if (bookingReturnDate) bookingReturnDate.value = returnDate;
        });
    }

    // Booking form functionality
    const bookingForm = document.getElementById('booking-form');
    const bookingModal = document.getElementById('booking-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const closeModalX = document.querySelector('.close-modal');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(bookingForm);
            const bookingData = {};
            
            for (const [key, value] of formData.entries()) {
                bookingData[key] = value;
            }
            
            // Get selected motorcycle details
            const selectedMotorcycleId = bookingData['selected-motorcycle'];
            const selectedMotorcycle = motorcycles.find(m => m.id == selectedMotorcycleId);
            
            if (!selectedMotorcycle) {
                alert('Please select a motorcycle');
                return;
            }
            
            // Calculate rental duration and total price
            const pickupDate = new Date(bookingData['booking-pickup-date']);
            const returnDate = new Date(bookingData['booking-return-date']);
            const rentalDays = Math.ceil((returnDate - pickupDate) / (1000 * 60 * 60 * 24));
            
            if (rentalDays < 1) {
                alert('Return date must be after pickup date');
                return;
            }
            
            const totalPrice = selectedMotorcycle.price * rentalDays;
            
            // Display booking details in modal
            const bookingDetails = document.getElementById('booking-details');
            if (bookingDetails) {
                bookingDetails.innerHTML = `
                    <div class="booking-detail">
                        <span class="detail-label">Motorcycle:</span>
                        <span>${selectedMotorcycle.name}</span>
                    </div>
                    <div class="booking-detail">
                        <span class="detail-label">Pickup Date:</span>
                        <span>${formatDate(pickupDate)}</span>
                    </div>
                    <div class="booking-detail">
                        <span class="detail-label">Return Date:</span>
                        <span>${formatDate(returnDate)}</span>
                    </div>
                    <div class="booking-detail">
                        <span class="detail-label">Rental Duration:</span>
                        <span>${rentalDays} day${rentalDays > 1 ? 's' : ''}</span>
                    </div>
                    <div class="booking-detail">
                        <span class="detail-label">Daily Rate:</span>
                        <span>$${selectedMotorcycle.price}</span>
                    </div>
                    <div class="booking-detail">
                        <span class="detail-label">Total Price:</span>
                        <span>$${totalPrice}</span>
                    </div>
                    <div class="booking-detail">
                        <span class="detail-label">Booking Reference:</span>
                        <span>MR-${Math.floor(100000 + Math.random() * 900000)}</span>
                    </div>
                `;
            }
            
            // Show modal
            if (bookingModal) {
                bookingModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }
    
    // Close modal functionality
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            bookingModal.classList.remove('active');
            document.body.style.overflow = '';
            bookingForm.reset();
        });
    }
    
    if (closeModalX) {
        closeModalX.addEventListener('click', function() {
            bookingModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Close modal when clicking outside
    if (bookingModal) {
        bookingModal.addEventListener('click', function(e) {
            if (e.target === bookingModal) {
                bookingModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Contact form functionality
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulate form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(function() {
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
    
    // Newsletter form functionality
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulate form submission
            const submitBtn = newsletterForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            
            submitBtn.textContent = 'Subscribing...';
            submitBtn.disabled = true;
            
            setTimeout(function() {
                alert(`Thank you for subscribing to our newsletter with ${emailInput.value}!`);
                newsletterForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
    
    // Helper function to format date
    function formatDate(date) {
        const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without scrolling
                history.pushState(null, null, targetId);
            }
        });
    });
    
    // Add animation to elements when they come into view
    const animatedElements = document.querySelectorAll('.step, .pricing-card, .booking-feature, .contact-item');
    
    function checkIfInView() {
        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            const isVisible = (elementTop < window.innerHeight) && (elementBottom > 0);
            
            if (isVisible) {
                element.classList.add('animated');
            }
        });
    }
    
    // Check elements on load
    checkIfInView();
    
    // Check elements on scroll
    window.addEventListener('scroll', checkIfInView);
});

// Add CSS for animations
document.head.insertAdjacentHTML('beforeend', `
<style>
.step, .pricing-card, .booking-feature, .contact-item {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.5s ease, transform 0.5s ease;
}

.step.animated, .pricing-card.animated, .booking-feature.animated, .contact-item.animated {
    opacity: 1;
    transform: translateY(0);
}

.pricing-card:nth-child(2) {
    transition-delay: 0.2s;
}

.pricing-card:nth-child(3) {
    transition-delay: 0.4s;
}

.step:nth-child(2) {
    transition-delay: 0.2s;
}

.step:nth-child(3) {
    transition-delay: 0.4s;
}

.step:nth-child(4) {
    transition-delay: 0.6s;
}

.booking-feature:nth-child(2) {
    transition-delay: 0.2s;
}

.booking-feature:nth-child(3) {
    transition-delay: 0.4s;
}

.contact-item:nth-child(2) {
    transition-delay: 0.2s;
}

.contact-item:nth-child(3) {
    transition-delay: 0.4s;
}

.contact-item:nth-child(4) {
    transition-delay: 0.6s;
}
</style>
`);