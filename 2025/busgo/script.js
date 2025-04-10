// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu functionality
    const menuToggle = document.querySelector('.menu-toggle');
    const closeMenu = document.querySelector('.close-menu');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
        });
    }

    if (closeMenu) {
        closeMenu.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = ''; // Re-enable scrolling
        });
    }

    // City suggestions functionality
    const fromInput = document.getElementById('from');
    const toInput = document.getElementById('to');
    const fromSuggestions = document.getElementById('from-suggestions');
    const toSuggestions = document.getElementById('to-suggestions');

    // Sample cities data
    const cities = [
        'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 
        'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose',
        'Austin', 'Jacksonville', 'Fort Worth', 'Columbus', 'San Francisco',
        'Charlotte', 'Indianapolis', 'Seattle', 'Denver', 'Washington',
        'Boston', 'El Paso', 'Nashville', 'Detroit', 'Portland',
        'Memphis', 'Oklahoma City', 'Las Vegas', 'Louisville', 'Baltimore'
    ];

    // Function to show city suggestions
    function showSuggestions(input, suggestionsElement) {
        if (!input || !suggestionsElement) return;

        input.addEventListener('focus', function() {
            // Create and show suggestions
            suggestionsElement.innerHTML = '';
            suggestionsElement.classList.add('active');
            
            const value = this.value.toLowerCase();
            let filteredCities = cities;
            
            if (value) {
                filteredCities = cities.filter(city => 
                    city.toLowerCase().includes(value)
                );
            }
            
            // Show top 5 suggestions
            filteredCities.slice(0, 5).forEach(city => {
                const div = document.createElement('div');
                div.className = 'city-suggestion';
                div.textContent = city;
                div.addEventListener('click', function() {
                    input.value = city;
                    suggestionsElement.classList.remove('active');
                });
                suggestionsElement.appendChild(div);
            });
        });

        input.addEventListener('input', function() {
            // Update suggestions based on input
            suggestionsElement.innerHTML = '';
            
            const value = this.value.toLowerCase();
            let filteredCities = cities;
            
            if (value) {
                filteredCities = cities.filter(city => 
                    city.toLowerCase().includes(value)
                );
            }
            
            // Show top 5 suggestions
            filteredCities.slice(0, 5).forEach(city => {
                const div = document.createElement('div');
                div.className = 'city-suggestion';
                div.textContent = city;
                div.addEventListener('click', function() {
                    input.value = city;
                    suggestionsElement.classList.remove('active');
                });
                suggestionsElement.appendChild(div);
            });
        });

        // Hide suggestions when clicking outside
        document.addEventListener('click', function(e) {
            if (e.target !== input && !suggestionsElement.contains(e.target)) {
                suggestionsElement.classList.remove('active');
            }
        });
    }

    // Initialize city suggestions
    showSuggestions(fromInput, fromSuggestions);
    showSuggestions(toInput, toSuggestions);

    // Swap cities functionality
    const swapCitiesBtn = document.getElementById('swap-cities');
    if (swapCitiesBtn && fromInput && toInput) {
        swapCitiesBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const temp = fromInput.value;
            fromInput.value = toInput.value;
            toInput.value = temp;
            
            // Add animation
            this.classList.add('rotating');
            setTimeout(() => {
                this.classList.remove('rotating');
            }, 500);
        });
    }

    // Set minimum date for date picker to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date();
        const dd = String(today.getDate()).padStart(2, '0');
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const yyyy = today.getFullYear();
        const todayString = yyyy + '-' + mm + '-' + dd;
        dateInput.setAttribute('min', todayString);
        dateInput.value = todayString;
    }

    // Search form functionality with validation
    const searchForm = document.getElementById('search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const from = document.getElementById('from').value;
            const to = document.getElementById('to').value;
            const date = document.getElementById('date').value;
            const passengers = document.getElementById('passengers').value;
            
            // Validate form
            let isValid = true;
            let errorMessage = '';
            
            if (!from) {
                isValid = false;
                errorMessage = 'Please enter a departure city';
            } else if (!to) {
                isValid = false;
                errorMessage = 'Please enter a destination city';
            } else if (from === to) {
                isValid = false;
                errorMessage = 'Departure and destination cities cannot be the same';
            } else if (!date) {
                isValid = false;
                errorMessage = 'Please select a travel date';
            }
            
            if (!isValid) {
                // Show error message
                alert(errorMessage);
                return;
            }
            
            // Store search data in localStorage
            localStorage.setItem('busSearch', JSON.stringify({
                from: from,
                to: to,
                date: date,
                passengers: passengers
            }));
            
            // Show loading animation
            const searchBtn = document.querySelector('.btn-search');
            if (searchBtn) {
                searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
                searchBtn.disabled = true;
            }
            
            // Simulate loading and redirect
            setTimeout(() => {
                window.location.href = 'buses.html';
            }, 1000);
        });
    }

    // Populate search data on buses page
    const fromCity = document.getElementById('from-city');
    const toCity = document.getElementById('to-city');
    const journeyDate = document.getElementById('journey-date');
    const passengerCount = document.getElementById('passenger-count');
    
    if (fromCity && toCity && journeyDate && passengerCount) {
        const searchData = JSON.parse(localStorage.getItem('busSearch'));
        if (searchData) {
            fromCity.textContent = searchData.from;
            toCity.textContent = searchData.to;
            
            // Format date for display
            const dateObj = new Date(searchData.date);
            const options = { year: 'numeric', month: 'short', day: 'numeric', weekday: 'short' };
            journeyDate.textContent = dateObj.toLocaleDateString('en-US', options);
            
            passengerCount.textContent = searchData.passengers;
        }
    }

    // Modify search button
    const modifySearch = document.getElementById('modify-search');
    if (modifySearch) {
        modifySearch.addEventListener('click', function() {
            window.location.href = 'index.html';
        });
    }

    // Price range slider with live update
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    if (priceRange && priceValue) {
        priceValue.textContent = '$' + priceRange.value;
        priceRange.addEventListener('input', function() {
            priceValue.textContent = '$' + this.value;
            
            // Filter buses based on price (for demo)
            const busItems = document.querySelectorAll('.bus-item');
            busItems.forEach(bus => {
                const price = parseInt(bus.querySelector('.price').textContent.replace('$', ''));
                if (price > parseInt(this.value)) {
                    bus.style.display = 'none';
                } else {
                    bus.style.display = 'block';
                }
            });
        });
    }

    // Filter checkboxes functionality
    const filterCheckboxes = document.querySelectorAll('.filter-group input[type="checkbox"]');
    if (filterCheckboxes.length > 0) {
        filterCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                // For demo purposes, just show a filtering effect
                const busItems = document.querySelectorAll('.bus-item');
                
                // If any checkbox is checked, show a loading effect
                if (document.querySelector('.filter-group input[type="checkbox"]:checked')) {
                    busItems.forEach(bus => {
                        bus.style.opacity = '0.5';
                    });
                    
                    setTimeout(() => {
                        busItems.forEach(bus => {
                            bus.style.opacity = '1';
                        });
                    }, 500);
                }
            });
        });
    }

    // View details buttons with smooth animation
    const viewDetailsButtons = document.querySelectorAll('.view-details');
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const busItem = this.closest('.bus-item');
            const expandedDetails = busItem.querySelector('.bus-expanded-details');
            
            // Toggle with animation
            if (expandedDetails.classList.contains('hidden')) {
                // Remove duplicate lines and fix syntax
                expandedDetails.classList.remove('hidden');
                expandedDetails.style.maxHeight = '0';
                expandedDetails.style.opacity = '0';
                expandedDetails.style.display = 'block';
                
                // Trigger reflow
                expandedDetails.offsetHeight;
                
                // Animate in
                expandedDetails.style.maxHeight = expandedDetails.scrollHeight + 'px';
                expandedDetails.style.opacity = '1';
                
                // Change button text
                this.textContent = 'Hide Details';
            } else {
                // Animate out
                expandedDetails.style.maxHeight = '0';
                expandedDetails.style.opacity = '0';
                
                // Hide after animation completes
                setTimeout(() => {
                    expandedDetails.classList.add('hidden');
                    expandedDetails.style.display = 'none';
                }, 300);
                
                // Change button text
                this.textContent = 'View Details';
            }
        });
    });

    // Seat selection functionality with improved UI feedback
    const seats = document.querySelectorAll('.seat:not(.booked)');
    const selectedSeatsList = document.querySelector('.seats-list');
    const noSeatsMessage = document.querySelector('.no-seats-message');
    const continueBtn = document.querySelector('.continue-btn');
    const selectedSeats = [];

    if (seats.length > 0) {
        seats.forEach(seat => {
            seat.addEventListener('click', function() {
                const seatNumber = this.getAttribute('data-seat');
                
                if (this.classList.contains('selected')) {
                    // Deselect seat with animation
                    this.classList.remove('selected');
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 300);
                    
                    const index = selectedSeats.indexOf(seatNumber);
                    if (index > -1) {
                        selectedSeats.splice(index, 1);
                    }
                } else {
                    // Select seat with animation
                    this.classList.add('selected');
                    this.style.transform = 'scale(1.1)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 300);
                    
                    selectedSeats.push(seatNumber);
                }
                
                updateSelectedSeats();
            });
        });
    }

    function updateSelectedSeats() {
        if (selectedSeatsList) {
            // Clear the list
            selectedSeatsList.innerHTML = '';
            
            if (selectedSeats.length > 0) {
                // Hide no seats message
                if (noSeatsMessage) {
                    noSeatsMessage.classList.add('hidden');
                }
                
                // Enable continue button with animation
                if (continueBtn) {
                    continueBtn.disabled = false;
                    continueBtn.classList.add('btn-primary');
                    continueBtn.classList.remove('btn-outline');
                }
                
                // Add selected seats to the list with animation
                selectedSeats.forEach(seat => {
                    const seatItem = document.createElement('div');
                    seatItem.className = 'selected-seat-item';
                    seatItem.innerHTML = `Seat ${seat} <i class="fas fa-times" data-seat="${seat}"></i>`;
                    seatItem.style.opacity = '0';
                    seatItem.style.transform = 'translateY(10px)';
                    selectedSeatsList.appendChild(seatItem);
                    
                    // Animate in
                    setTimeout(() => {
                        seatItem.style.opacity = '1';
                        seatItem.style.transform = 'translateY(0)';
                    }, 10);
                    
                    // Add click event to remove icon
                    const removeIcon = seatItem.querySelector('i');
                    removeIcon.addEventListener('click', function() {
                        const seatToRemove = this.getAttribute('data-seat');
                        const seatElement = document.querySelector(`.seat[data-seat="${seatToRemove}"]`);
                        
                        // Animate removal
                        seatItem.style.opacity = '0';
                        seatItem.style.transform = 'translateY(10px)';
                        
                        setTimeout(() => {
                            // Deselect the seat
                            if (seatElement) {
                                seatElement.classList.remove('selected');
                            }
                            
                            // Remove from array
                            const index = selectedSeats.indexOf(seatToRemove);
                            if (index > -1) {
                                selectedSeats.splice(index, 1);
                            }
                            
                            updateSelectedSeats();
                        }, 300);
                    });
                });
                
                // Update fare details
                updateFareDetails();
            } else {
                // Show no seats message
                if (noSeatsMessage) {
                    noSeatsMessage.classList.remove('hidden');
                }
                
                // Disable continue button
                if (continueBtn) {
                    continueBtn.disabled = true;
                    continueBtn.classList.remove('btn-primary');
                    continueBtn.classList.add('btn-outline');
                }
            }
        }
    }

    function updateFareDetails() {
        const baseFare = document.querySelector('.fare-item:first-child span:last-child');
        const totalAmount = document.querySelector('.fare-total span:last-child');
        
        if (baseFare && totalAmount) {
            const seatPrice = 35; // Price per seat
            const serviceFee = 5;
            const gstRate = 0.05;
            
            const baseAmount = selectedSeats.length * seatPrice;
            const gst = (baseAmount + serviceFee) * gstRate;
            const total = baseAmount + serviceFee + gst;
            
            // Animate price changes
            baseFare.style.transform = 'scale(1.1)';
            baseFare.style.color = 'var(--primary-color)';
            totalAmount.style.transform = 'scale(1.1)';
            totalAmount.style.color = 'var(--primary-color)';
            
            setTimeout(() => {
                baseFare.textContent = `$${baseAmount.toFixed(2)}`;
                totalAmount.textContent = `$${total.toFixed(2)}`;
                
                setTimeout(() => {
                    baseFare.style.transform = '';
                    baseFare.style.color = '';
                    totalAmount.style.transform = '';
                    totalAmount.style.color = '';
                }, 300);
            }, 300);
        }
    }

    // Continue button functionality with smooth transition
    if (continueBtn) {
        continueBtn.addEventListener('click', function() {
            // Store selected seats in localStorage
            localStorage.setItem('selectedSeats', JSON.stringify(selectedSeats));
            
            // Show loading animation
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            this.disabled = true;
            
            setTimeout(() => {
                // Show passenger details form
                const seatSelection = document.querySelector('.booking-process');
                const passengerDetails = document.querySelector('.passenger-details');
                
                if (seatSelection && passengerDetails) {
                    // Fade out seat selection
                    seatSelection.style.opacity = '0';
                    
                    setTimeout(() => {
                        seatSelection.classList.add('hidden');
                        
                        // Prepare passenger details
                        passengerDetails.style.opacity = '0';
                        passengerDetails.classList.remove('hidden');
                        
                        // Fade in passenger details
                        setTimeout(() => {
                            passengerDetails.style.opacity = '1';
                            
                            // Update booking steps
                            const steps = document.querySelectorAll('.step');
                            if (steps.length >= 2) {
                                steps[0].classList.remove('active');
                                steps[1].classList.add('active');
                            }
                            
                            // Generate passenger forms based on selected seats
                            generatePassengerForms();
                        }, 50);
                    }, 300);
                }
            }, 800);
        });
    }

    function generatePassengerForms() {
        const passengerFormContainer = document.querySelector('.passenger-form-container');
        if (passengerFormContainer && selectedSeats.length > 0) {
            // Clear existing forms
            passengerFormContainer.innerHTML = '';
            
            // Create a form for each selected seat
            selectedSeats.forEach((seat, index) => {
                const passengerNumber = index + 1;
                const passengerCard = document.createElement('div');
                passengerCard.className = 'passenger-card';
                passengerCard.setAttribute('data-passenger', passengerNumber);
                passengerCard.style.opacity = '0';
                passengerCard.style.transform = 'translateY(20px)';
                
                passengerCard.innerHTML = `
                    <h4>Passenger ${passengerNumber} - Seat <span class="seat-number">${seat}</span></h4>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="name-${passengerNumber}">Full Name</label>
                            <input type="text" id="name-${passengerNumber}" name="name-${passengerNumber}" required>
                        </div>
                        <div class="form-group">
                            <label for="age-${passengerNumber}">Age</label>
                            <input type="number" id="age-${passengerNumber}" name="age-${passengerNumber}" min="1" max="120" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="gender-${passengerNumber}">Gender</label>
                            <select id="gender-${passengerNumber}" name="gender-${passengerNumber}" required>
                                <option value="">Select</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="phone-${passengerNumber}">Phone Number</label>
                            <input type="tel" id="phone-${passengerNumber}" name="phone-${passengerNumber}" required>
                        </div>
                    </div>
                `;
                
                passengerFormContainer.appendChild(passengerCard);
                
                // Animate in with delay based on index
                setTimeout(() => {
                    passengerCard.style.opacity = '1';
                    passengerCard.style.transform = 'translateY(0)';
                }, 100 * (index + 1));
            });
        }
    }

    // Back to seats button with smooth transition
    const backToSeatsBtn = document.querySelector('.back-to-seats');
    if (backToSeatsBtn) {
        backToSeatsBtn.addEventListener('click', function() {
            const seatSelection = document.querySelector('.booking-process');
            const passengerDetails = document.querySelector('.passenger-details');
            
            if (seatSelection && passengerDetails) {
                // Fade out passenger details
                passengerDetails.style.opacity = '0';
                
                setTimeout(() => {
                    passengerDetails.classList.add('hidden');
                    
                    // Prepare seat selection
                    seatSelection.style.opacity = '0';
                    seatSelection.classList.remove('hidden');
                    
                    // Fade in seat selection
                    setTimeout(() => {
                        seatSelection.style.opacity = '1';
                        
                        // Update booking steps
                        const steps = document.querySelectorAll('.step');
                        if (steps.length >= 2) {
                            steps[1].classList.remove('active');
                            steps[0].classList.add('active');
                        }
                    }, 50);
                }, 300);
            }
        });
    }

    // Passenger form submission with validation
    const passengerForm = document.getElementById('passenger-form');
    if (passengerForm) {
        passengerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            let isValid = true;
            
            // Check each passenger's details
            selectedSeats.forEach((seat, index) => {
                const passengerNumber = index + 1;
                const name = document.getElementById(`name-${passengerNumber}`);
                const age = document.getElementById(`age-${passengerNumber}`);
                const gender = document.getElementById(`gender-${passengerNumber}`);
                const phone = document.getElementById(`phone-${passengerNumber}`);
                
                if (!name.value || !age.value || !gender.value || !phone.value) {
                    isValid = false;
                    
                    // Highlight empty fields
                    [name, age, gender, phone].forEach(field => {
                        if (!field.value) {
                            field.style.borderColor = 'var(--error-color)';
                            field.addEventListener('input', function() {
                                this.style.borderColor = '';
                            }, { once: true });
                        }
                    });
                }
            });
            
            // Check email
            const email = document.getElementById('email');
            if (!email.value) {
                isValid = false;
                email.style.borderColor = 'var(--error-color)';
                email.addEventListener('input', function() {
                    this.style.borderColor = '';
                }, { once: true });
            }
            
            if (!isValid) {
                // Show error message
                alert('Please fill in all required fields');
                return;
            }
            
            // Collect passenger data
            const passengerData = [];
            selectedSeats.forEach((seat, index) => {
                const passengerNumber = index + 1;
                passengerData.push({
                    seat: seat,
                    name: document.getElementById(`name-${passengerNumber}`).value,
                    age: document.getElementById(`age-${passengerNumber}`).value,
                    gender: document.getElementById(`gender-${passengerNumber}`).value,
                    phone: document.getElementById(`phone-${passengerNumber}`).value
                });
            });
            
            // Store passenger data in localStorage
            localStorage.setItem('passengerData', JSON.stringify(passengerData));
            localStorage.setItem('contactEmail', document.getElementById('email').value);
            
            // Show loading animation
            const submitBtn = document.querySelector('.form-actions .btn-primary');
            if (submitBtn) {
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                submitBtn.disabled = true;
            }
            
            // Simulate payment processing and redirect to confirmation page
            setTimeout(() => {
                window.location.href = 'confirmation.html';
            }, 1500);
        });
    }

    // Populate confirmation page with animation
    const passengerList = document.querySelector('.passenger-list');
    if (window.location.pathname.includes('confirmation.html') && passengerList) {
        const passengerData = JSON.parse(localStorage.getItem('passengerData') || '[]');
        
        if (passengerData.length > 0) {
            // Clear existing content
            passengerList.innerHTML = '<h4>Passenger Details</h4>';
            
            // Add each passenger with animation
            passengerData.forEach((passenger, index) => {
                const passengerElement = document.createElement('div');
                passengerElement.className = 'passenger';
                passengerElement.innerHTML = `
                    <div class="passenger-name">${passenger.name}</div>
                    <div class="passenger-details">
                        <span>Age: ${passenger.age}</span>
                        <span>Seat: ${passenger.seat}</span>
                    </div>
                `;
                passengerElement.style.opacity = '0';
                passengerElement.style.transform = 'translateY(10px)';
                passengerList.appendChild(passengerElement);
                
                // Animate in with delay
                setTimeout(() => {
                    passengerElement.style.opacity = '1';
                    passengerElement.style.transform = 'translateY(0)';
                }, 200 * (index + 1));
            });
            
            // Generate random booking ID
            const bookingIdElement = document.querySelector('.booking-id h3 span');
            if (bookingIdElement) {
                const randomId = 'BG' + Math.floor(Math.random() * 90000000 + 10000000);
                bookingIdElement.textContent = randomId;
            }
        }
    }
    
    // Add animation to confirmation page
    const confirmationIcon = document.querySelector('.confirmation-icon');
    if (confirmationIcon) {
        confirmationIcon.style.opacity = '0';
        confirmationIcon.style.transform = 'scale(0.5)';
        
        setTimeout(() => {
            confirmationIcon.style.opacity = '1';
            confirmationIcon.style.transform = 'scale(1)';
        }, 300);
    }
    
    // Add download and print functionality
    const downloadBtn = document.querySelector('.confirmation-actions .btn-primary');
    const printBtn = document.querySelector('.confirmation-actions .btn-outline:first-of-type');
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            alert('Ticket downloaded successfully!');
        });
    }
    
    if (printBtn) {
        printBtn.addEventListener('click', function() {
            window.print();
        });
    }
});

// Add CSS animations
document.head.insertAdjacentHTML('beforeend', `
<style>
@keyframes rotating {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}
.rotating {
    animation: rotating 0.5s linear;
}

.bus-item, .feature-card, .offer-card, .testimonial-card {
    transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}

.seat-selection, .passenger-details {
    transition: opacity 0.3s ease;
}

.bus-expanded-details {
    transition: max-height 0.3s ease, opacity 0.3s ease;
    overflow: hidden;
}

.selected-seat-item {
    transition: opacity 0.3s ease, transform 0.3s ease;
}

.passenger-card {
    transition: opacity 0.5s ease, transform 0.5s ease;
}
</style>
`);