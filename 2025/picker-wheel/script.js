document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const wheel = document.getElementById('wheel');
    const spinBtn = document.getElementById('spin-btn');
    const resultContainer = document.getElementById('result-container');
    const resultText = document.getElementById('result-text');
    const closeResult = document.getElementById('close-result');
    const newInput = document.getElementById('new-input');
    const addInput = document.getElementById('add-input');
    const inputsList = document.getElementById('inputs-list');
    const resetInputs = document.getElementById('reset-inputs');
    const soundToggle = document.getElementById('sound-toggle');
    const menuToggle = document.getElementById('menu-toggle');
    const closeMenu = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');

    // Canvas context
    const ctx = wheel.getContext('2d');
    
    // Wheel properties
    let wheelRadius = wheel.width / 2;
    let wheelCenterX = wheel.width / 2;
    let wheelCenterY = wheel.height / 2;
    
    // Default wheel segments
    let segments = [
        { text: 'YES', color: '#FFC107' },
        { text: 'NO', color: '#A4B73B' },
        { text: 'MAYBE', color: '#F0F4C3' },
        { text: 'TRY AGAIN', color: '#4CAF50' },
        { text: 'DEFINITELY', color: '#8BC34A' },
        { text: 'ASK LATER', color: '#CDDC39' },
        { text: 'OF COURSE', color: '#FFEB3B' },
        { text: 'NO WAY', color: '#689F38' }
    ];
    
    // Wheel animation properties
    let isSpinning = false;
    let spinAngle = 0;
    let spinVelocity = 0;
    let spinTime = 0;
    let spinTimeTotal = 0;
    let spinTimeout;
    
    // Sound effects
    let spinSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-slot-machine-wheel-1932.mp3');
    let resultSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-achievement-bell-600.mp3');
    let soundEnabled = true;
    
    // Initialize wheel
    drawWheel();
    
    // Mobile menu toggle
    menuToggle.addEventListener('click', function() {
        mobileMenu.classList.add('active');
    });
    
    closeMenu.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
    });
    
    // Sound toggle
    soundToggle.addEventListener('click', function() {
        soundEnabled = !soundEnabled;
        this.innerHTML = soundEnabled ? '<i class="fas fa-volume-up"></i>' : '<i class="fas fa-volume-mute"></i>';
    });
    
    // Spin button click event
    spinBtn.addEventListener('click', function() {
        if (!isSpinning) {
            startSpin();
        }
    });
    
    // Close result button
    closeResult.addEventListener('click', function() {
        resultContainer.classList.remove('active');
    });
    
    // Add new input
    addInput.addEventListener('click', function() {
        addNewInput();
    });
    
    // Add input on Enter key
    newInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addNewInput();
        }
    });
    
    // Reset inputs
    resetInputs.addEventListener('click', function() {
        if (confirm('Are you sure you want to reset all inputs?')) {
            segments = [
                { text: 'YES', color: '#FFC107' },
                { text: 'NO', color: '#A4B73B' },
                { text: 'MAYBE', color: '#F0F4C3' },
                { text: 'TRY AGAIN', color: '#4CAF50' },
                { text: 'DEFINITELY', color: '#8BC34A' },
                { text: 'ASK LATER', color: '#CDDC39' },
                { text: 'OF COURSE', color: '#FFEB3B' },
                { text: 'NO WAY', color: '#689F38' }
            ];
            updateInputsList();
            drawWheel();
        }
    });
    
    // Function to add new input
    function addNewInput() {
        const text = newInput.value.trim();
        if (text) {
            // Generate a random color
            const hue = Math.floor(Math.random() * 360);
            const color = `hsl(${hue}, 70%, 60%)`;
            
            segments.push({ text, color });
            newInput.value = '';
            updateInputsList();
            drawWheel();
        }
    }
    
    // Update the inputs list in the UI
    function updateInputsList() {
        inputsList.innerHTML = '';
        
        segments.forEach((segment, index) => {
            const inputItem = document.createElement('div');
            inputItem.className = 'input-item';
            inputItem.style.backgroundColor = segment.color;
            
            // Determine text color based on background brightness
            const brightness = getBrightness(segment.color);
            const textColor = brightness > 128 ? '#333333' : '#FFFFFF';
            inputItem.style.color = textColor;
            
            inputItem.innerHTML = `
                <span class="input-text">${segment.text}</span>
                <div class="input-actions">
                    <button class="input-action edit-input" data-index="${index}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="input-action delete-input" data-index="${index}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            
            inputsList.appendChild(inputItem);
        });
        
        // Add event listeners to edit and delete buttons
        document.querySelectorAll('.edit-input').forEach(button => {
            button.addEventListener('click', function() {
                const index = this.getAttribute('data-index');
                const newText = prompt('Edit input:', segments[index].text);
                if (newText !== null && newText.trim() !== '') {
                    segments[index].text = newText.trim();
                    updateInputsList();
                    drawWheel();
                }
            });
        });
        
        document.querySelectorAll('.delete-input').forEach(button => {
            button.addEventListener('click', function() {
                const index = this.getAttribute('data-index');
                if (confirm(`Delete "${segments[index].text}"?`)) {
                    segments.splice(index, 1);
                    updateInputsList();
                    drawWheel();
                }
            });
        });
    }
    
    // Calculate brightness of a color (for determining text color)
    function getBrightness(color) {
        // For hex colors
        if (color.startsWith('#')) {
            const hex = color.substring(1);
            const r = parseInt(hex.substr(0, 2), 16);
            const g = parseInt(hex.substr(2, 2), 16);
            const b = parseInt(hex.substr(4, 2), 16);
            return (r * 299 + g * 587 + b * 114) / 1000;
        }
        // For hsl colors
        else if (color.startsWith('hsl')) {
            const match = color.match(/hsl$$(\d+),\s*(\d+)%,\s*(\d+)%$$/);
            if (match) {
                const h = match[1];
                const s = match[2];
                const l = match[3];
                // Lightness is a good approximation for brightness in HSL
                return l * 2.55;
            }
        }
        return 128; // Default middle brightness
    }
    
    // Draw the wheel
    function drawWheel() {
        ctx.clearRect(0, 0, wheel.width, wheel.height);
        
        // Draw wheel background
        ctx.beginPath();
        ctx.arc(wheelCenterX, wheelCenterY, wheelRadius, 0, 2 * Math.PI);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#333333';
        ctx.stroke();
        
        // Draw segments
        const segmentAngle = 2 * Math.PI / segments.length;
        
        for (let i = 0; i < segments.length; i++) {
            const startAngle = i * segmentAngle + spinAngle;
            const endAngle = (i + 1) * segmentAngle + spinAngle;
            
            // Draw segment
            ctx.beginPath();
            ctx.moveTo(wheelCenterX, wheelCenterY);
            ctx.arc(wheelCenterX, wheelCenterY, wheelRadius, startAngle, endAngle);
            ctx.closePath();
            ctx.fillStyle = segments[i].color;
            ctx.fill();
            ctx.lineWidth = 1;
            ctx.strokeStyle = '#FFFFFF';
            ctx.stroke();
            
            // Draw text
            ctx.save();
            ctx.translate(wheelCenterX, wheelCenterY);
            ctx.rotate(startAngle + segmentAngle / 2);
            
            const textRadius = wheelRadius * 0.75;
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            
            // Determine text color based on background brightness
            const brightness = getBrightness(segments[i].color);
            ctx.fillStyle = brightness > 128 ? '#333333' : '#FFFFFF';
            
            // Adjust font size based on segment size
            const fontSize = Math.min(20, 300 / segments.length);
            ctx.font = `bold ${fontSize}px Arial`;
            
            ctx.fillText(segments[i].text, textRadius, 0);
            ctx.restore();
        }
        
        // Draw center circle
        ctx.beginPath();
        ctx.arc(wheelCenterX, wheelCenterY, wheelRadius * 0.1, 0, 2 * Math.PI);
        ctx.fillStyle = '#333333';
        ctx.fill();
    }
    
    // Start spinning the wheel
    function startSpin() {
        if (segments.length < 2) {
            alert('Please add at least 2 items to the wheel.');
            return;
        }
        
        // Reset animation variables
        spinAngle = 0;
        spinVelocity = Math.random() * 0.2 + 0.1; // Random velocity
        spinTime = 0;
        spinTimeTotal = Math.random() * 3000 + 4000; // Random spin time between 4-7 seconds
        isSpinning = true;
        
        // Play spin sound
        if (soundEnabled) {
            spinSound.currentTime = 0;
            spinSound.play();
        }
        
        // Start animation
        rotateWheel();
    }
    
    // Rotate the wheel animation
    function rotateWheel() {
        spinTime += 30;
        if (spinTime >= spinTimeTotal) {
            stopRotateWheel();
            return;
        }
        
        // Easing function for slowing down
        const spinFactor = easeOut(spinTime, 0, spinVelocity, spinTimeTotal);
        spinAngle += spinFactor;
        drawWheel();
        
        spinTimeout = setTimeout(rotateWheel, 30);
    }
    
    // Stop wheel rotation and show result
    function stopRotateWheel() {
        clearTimeout(spinTimeout);
        isSpinning = false;
        
        // Determine the winning segment
        const segmentAngle = 2 * Math.PI / segments.length;
        const winningSegmentIndex = Math.floor(((2 * Math.PI - (spinAngle % (2 * Math.PI))) % (2 * Math.PI)) / segmentAngle);
        const winningSegment = segments[winningSegmentIndex];
        
        // Play result sound
        if (soundEnabled) {
            spinSound.pause();
            resultSound.currentTime = 0;
            resultSound.play();
        }
        
        // Show result
        resultText.textContent = winningSegment.text;
        resultContainer.classList.add('active');
        
        // Highlight winning segment
        highlightWinningSegment(winningSegmentIndex);
    }
    
    // Highlight the winning segment with animation
    function highlightWinningSegment(index) {
        const originalColor = segments[index].color;
        let flashCount = 0;
        
        const flashInterval = setInterval(() => {
            if (flashCount >= 5) {
                clearInterval(flashInterval);
                return;
            }
            
            segments[index].color = flashCount % 2 === 0 ? '#FFFFFF' : originalColor;
            drawWheel();
            flashCount++;
            
            if (flashCount >= 5) {
                segments[index].color = originalColor;
                drawWheel();
            }
        }, 200);
    }
    
    // Easing function for smooth deceleration
    function easeOut(t, b, c, d) {
        const ts = (t /= d) * t;
        const tc = ts * t;
        return b + c * (tc + -3 * ts + 3 * t);
    }
    
    // Handle window resize
    window.addEventListener('resize', function() {
        // Adjust canvas size if needed
        if (window.innerWidth < 500) {
            wheel.width = window.innerWidth - 40;
            wheel.height = window.innerWidth - 40;
            wheelRadius = wheel.width / 2;
            wheelCenterX = wheel.width / 2;
            wheelCenterY = wheel.height / 2;
        } else if (wheel.width !== 500) {
            wheel.width = 500;
            wheel.height = 500;
            wheelRadius = 250;
            wheelCenterX = 250;
            wheelCenterY = 250;
        }
        
        drawWheel();
    });
    
    // Initialize inputs list
    updateInputsList();
});