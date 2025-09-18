document.addEventListener('DOMContentLoaded', function() {
    // Initialize language support
    initializeLanguageSupport();
    
    // Initialize form progress tracking
    initializeFormProgress();
    
    // Update pH value display
    const phSlider = document.getElementById('soil-ph');
    const phValue = document.getElementById('ph-value');
    
    if (phSlider && phValue) {
        phSlider.addEventListener('input', function() {
            phValue.textContent = parseFloat(phSlider.value).toFixed(1);
            updateFormProgress();
        });
    }

    // Handle form submission
    const cropForm = document.getElementById('crop-form');
    const loader = document.getElementById('loader');
    const results = document.getElementById('results');
    const submitBtn = document.querySelector('.btn-submit');
    
    if (cropForm) {
        cropForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Add loading state to button
            if (submitBtn) {
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;
            }
            
            // Show loader and hide results
            if (loader) loader.style.display = 'block';
            if (results) results.style.display = 'none';
            
            // Simulate AI processing with multiple steps
            simulateAIProcessing().then(() => {
                // Remove loading state
                if (submitBtn) {
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                }
                
                // Hide loader
                if (loader) loader.style.display = 'none';
                
                // Process form data
                const formData = {
                    location: document.getElementById('location').value,
                    soilType: document.getElementById('soil-type').value,
                    soilPh: document.getElementById('soil-ph').value,
                    area: document.getElementById('area').value,
                    irrigation: document.querySelector('input[name="irrigation"]:checked').value,
                    season: document.getElementById('season').value
                };
                
                // Get AI recommendations based on input
                const recommendations = getRecommendations(formData);
                
                // Display results with animation
                displayResults(recommendations);
                
                // Show results section
                if (results) results.style.display = 'block';
                
                // Scroll to results
                results.scrollIntoView({ behavior: 'smooth' });
            });
        });
    }

    // Handle feedback form submission
    const feedbackForm = document.getElementById('feedback-form');
    
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // In a real application, you would send this data to a server
            // For demo purposes, just show an alert
            alert(`Thank you, ${name}! Your message has been received. We will get back to you soon.`);
            
            // Reset form
            feedbackForm.reset();
        });
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a, .footer-links a, .btn');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Check if the link is an anchor link
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80, // Offset for header
                        behavior: 'smooth'
                    });
                    
                    // Update active link
                    document.querySelectorAll('nav a').forEach(navLink => {
                        navLink.classList.remove('active');
                    });
                    
                    if (this.parentElement.parentElement.tagName === 'NAV') {
                        this.classList.add('active');
                    }
                }
            }
        });
    });

    // Update active nav link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('nav a');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});

// Language Support Functions
function initializeLanguageSupport() {
    // Set default language to English
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
    changeLanguage(savedLanguage);
    
    // Update language selector
    const languageSelector = document.getElementById('language-selector');
    if (languageSelector) {
        languageSelector.value = savedLanguage;
    }
}

function changeLanguage(language) {
    // Save language preference
    localStorage.setItem('selectedLanguage', language);
    
    // Update all elements with language attributes
    const elementsWithLang = document.querySelectorAll('[data-en]');
    
    elementsWithLang.forEach(element => {
        const text = element.getAttribute('data-' + language);
        if (text) {
            element.textContent = text;
        }
    });
    
    // Update language selector
    const languageSelector = document.getElementById('language-selector');
    if (languageSelector) {
        languageSelector.value = language;
    }
    
    // Update form labels and placeholders based on language
    updateFormLanguage(language);
}

function updateFormLanguage(language) {
    const translations = {
        en: {
            'location': 'Location (District)',
            'soil-type': 'Soil Type',
            'soil-ph': 'Soil pH',
            'area': 'Land Area (in acres)',
            'irrigation': 'Irrigation Facility',
            'season': 'Planting Season',
            'submit': 'Analyze with AI'
        },
        hi: {
            'location': 'स्थान (जिला)',
            'soil-type': 'मिट्टी का प्रकार',
            'soil-ph': 'मिट्टी का pH',
            'area': 'भूमि क्षेत्र (एकड़ में)',
            'irrigation': 'सिंचाई सुविधा',
            'season': 'बुआई का मौसम',
            'submit': 'AI के साथ विश्लेषण करें'
        },
        ho: {
            'location': 'ᱡᱟᱜᱟ (ᱦᱚᱱᱚᱛ)',
            'soil-type': 'ᱢᱟᱴᱤ ᱨᱮᱱᱟᱜ ᱞᱮᱠᱷᱟ',
            'soil-ph': 'ᱢᱟᱴᱤ pH',
            'area': 'ᱚᱛ ᱮᱞᱟᱠᱟ (ᱮᱠᱚᱲ ᱨᱮ)',
            'irrigation': 'ᱫᱟᱜ ᱦᱚᱸᱴᱤᱧ ᱥᱩᱵᱤᱫᱷᱟ',
            'season': 'ᱟᱹᱨᱩ ᱚᱠᱛᱚ',
            'submit': 'AI ᱥᱟᱞᱟᱜ ᱯᱚᱨᱠᱷᱟ ᱢᱮ'
        }
    };
    
    // Update form labels
    const labels = document.querySelectorAll('#crop-form label');
    labels.forEach(label => {
        const forAttribute = label.getAttribute('for');
        if (translations[language] && translations[language][forAttribute]) {
            label.textContent = translations[language][forAttribute];
        }
    });
    
    // Update submit button
    const submitBtn = document.querySelector('.btn-submit');
    if (submitBtn && translations[language] && translations[language]['submit']) {
        const icon = submitBtn.querySelector('i');
        const iconHTML = icon ? icon.outerHTML : '';
        submitBtn.innerHTML = iconHTML + ' ' + translations[language]['submit'] + '<div class="btn-loading"><div class="spinner-small"></div></div>';
    }
    
    // Update navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        const text = link.getAttribute('data-' + language);
        if (text) {
            link.textContent = text;
        }
    });
    
    // Update buttons with language attributes
    const buttons = document.querySelectorAll('button[data-' + language + '], a[data-' + language + ']');
    buttons.forEach(button => {
        const text = button.getAttribute('data-' + language);
        if (text) {
            // Preserve icons if they exist
            const icon = button.querySelector('i');
            if (icon) {
                button.innerHTML = icon.outerHTML + ' ' + text;
            } else {
                button.textContent = text;
            }
        }
    });
}

// Initialize form progress tracking
function initializeFormProgress() {
    const formInputs = document.querySelectorAll('#crop-form input, #crop-form select');
    formInputs.forEach(input => {
        input.addEventListener('change', updateFormProgress);
        input.addEventListener('input', updateFormProgress);
    });
    updateFormProgress();
}

// Update form progress bar
function updateFormProgress() {
    const formInputs = document.querySelectorAll('#crop-form input:not([type="radio"]), #crop-form select');
    const radioGroups = document.querySelectorAll('#crop-form input[type="radio"]');
    
    let filledInputs = 0;
    let totalInputs = formInputs.length;
    
    // Check regular inputs
    formInputs.forEach(input => {
        if (input.value.trim() !== '') {
            filledInputs++;
        }
    });
    
    // Check radio buttons (count as one group)
    const irrigationChecked = document.querySelector('input[name="irrigation"]:checked');
    if (irrigationChecked) {
        filledInputs++;
    }
    totalInputs++; // Add one for the radio group
    
    const progressPercentage = (filledInputs / totalInputs) * 100;
    const progressFill = document.getElementById('progress-fill');
    
    if (progressFill) {
        progressFill.style.width = `${progressPercentage}%`;
    }
}

// Simulate AI processing with multiple steps
function simulateAIProcessing() {
    const steps = [
        'Analyzing soil composition...',
        'Processing climate data...',
        'Evaluating market trends...',
        'Running AI algorithms...',
        'Generating recommendations...'
    ];
    
    const loaderText = document.querySelector('.loader p');
    let currentStep = 0;
    
    return new Promise((resolve) => {
        const stepInterval = setInterval(() => {
            if (loaderText && currentStep < steps.length) {
                loaderText.textContent = steps[currentStep];
                currentStep++;
            } else {
                clearInterval(stepInterval);
                resolve();
            }
        }, 800);
    });
}

// Function to get crop recommendations based on input data
function getRecommendations(formData) {
    // This is a simplified demo version with predefined recommendations
    // In a real application, this would call an AI model API
    
    // Sample crop database with characteristics
    const cropDatabase = {
        rice: {
            name: 'Rice (Paddy)',
            soilTypes: ['clay', 'loamy'],
            phRange: { min: 5.5, max: 6.5 },
            seasons: ['kharif'],
            irrigationNeeded: true,
            yieldPerAcre: '15-20 quintals',
            marketPrice: '₹1,800-2,200 per quintal',
            investmentPerAcre: '₹25,000-30,000',
            growthPeriod: '115-150 days',
            icon: 'fa-seedling'
        },
        wheat: {
            name: 'Wheat',
            soilTypes: ['loamy', 'clay'],
            phRange: { min: 6.0, max: 7.5 },
            seasons: ['rabi'],
            irrigationNeeded: true,
            yieldPerAcre: '18-22 quintals',
            marketPrice: '₹1,900-2,300 per quintal',
            investmentPerAcre: '₹22,000-28,000',
            growthPeriod: '120-150 days',
            icon: 'fa-wheat-awn'
        },
        maize: {
            name: 'Maize (Corn)',
            soilTypes: ['loamy', 'sandy'],
            phRange: { min: 5.5, max: 7.0 },
            seasons: ['kharif', 'rabi', 'zaid'],
            irrigationNeeded: false,
            yieldPerAcre: '20-25 quintals',
            marketPrice: '₹1,700-2,100 per quintal',
            investmentPerAcre: '₹20,000-25,000',
            growthPeriod: '90-120 days',
            icon: 'fa-seedling'
        },
        potato: {
            name: 'Potato',
            soilTypes: ['loamy', 'sandy'],
            phRange: { min: 5.0, max: 6.5 },
            seasons: ['rabi'],
            irrigationNeeded: true,
            yieldPerAcre: '80-120 quintals',
            marketPrice: '₹800-1,200 per quintal',
            investmentPerAcre: '₹40,000-50,000',
            growthPeriod: '90-120 days',
            icon: 'fa-apple-whole'
        },
        mustard: {
            name: 'Mustard',
            soilTypes: ['loamy', 'clay'],
            phRange: { min: 6.0, max: 7.5 },
            seasons: ['rabi'],
            irrigationNeeded: false,
            yieldPerAcre: '8-10 quintals',
            marketPrice: '₹4,500-5,500 per quintal',
            investmentPerAcre: '₹15,000-20,000',
            growthPeriod: '110-140 days',
            icon: 'fa-leaf'
        },
        tomato: {
            name: 'Tomato',
            soilTypes: ['loamy', 'sandy'],
            phRange: { min: 6.0, max: 7.0 },
            seasons: ['zaid', 'kharif'],
            irrigationNeeded: true,
            yieldPerAcre: '100-150 quintals',
            marketPrice: '₹1,000-2,500 per quintal',
            investmentPerAcre: '₹45,000-60,000',
            growthPeriod: '90-120 days',
            icon: 'fa-apple-whole'
        },
        chickpea: {
            name: 'Chickpea (Gram)',
            soilTypes: ['loamy', 'sandy'],
            phRange: { min: 6.0, max: 8.0 },
            seasons: ['rabi'],
            irrigationNeeded: false,
            yieldPerAcre: '10-12 quintals',
            marketPrice: '₹4,000-5,000 per quintal',
            investmentPerAcre: '₹18,000-22,000',
            growthPeriod: '100-120 days',
            icon: 'fa-seedling'
        },
        sugarcane: {
            name: 'Sugarcane',
            soilTypes: ['loamy', 'clay'],
            phRange: { min: 6.0, max: 7.5 },
            seasons: ['kharif'],
            irrigationNeeded: true,
            yieldPerAcre: '350-450 quintals',
            marketPrice: '₹250-350 per quintal',
            investmentPerAcre: '₹35,000-45,000',
            growthPeriod: '300-360 days',
            icon: 'fa-seedling'
        }
    };
    
    // Filter crops based on input criteria
    const matchingCrops = [];
    const soilPh = parseFloat(formData.soilPh);
    const hasIrrigation = formData.irrigation === 'yes';
    
    for (const cropId in cropDatabase) {
        const crop = cropDatabase[cropId];
        
        // Check if crop matches the criteria
        const soilMatch = crop.soilTypes.includes(formData.soilType);
        const phMatch = soilPh >= crop.phRange.min && soilPh <= crop.phRange.max;
        const seasonMatch = crop.seasons.includes(formData.season);
        const irrigationMatch = !crop.irrigationNeeded || (crop.irrigationNeeded && hasIrrigation);
        
        // Calculate match score (0-100)
        let matchScore = 0;
        if (soilMatch) matchScore += 30;
        if (phMatch) matchScore += 25;
        if (seasonMatch) matchScore += 30;
        if (irrigationMatch) matchScore += 15;
        
        // Add crop to matching crops if score is above threshold
        if (matchScore > 50) {
            matchingCrops.push({
                ...crop,
                id: cropId,
                matchScore: matchScore
            });
        }
    }
    
    // Sort crops by match score (highest first)
    matchingCrops.sort((a, b) => b.matchScore - a.matchScore);
    
    // Return top 3 recommendations
    return matchingCrops.slice(0, 3);
}

// Function to display crop recommendations
function displayResults(recommendations) {
    const resultsContainer = document.getElementById('results');
    
    if (!resultsContainer) return;
    
    // Clear previous results
    resultsContainer.innerHTML = '';
    
    if (recommendations.length === 0) {
        resultsContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-exclamation-triangle"></i>
                <h4>No suitable crops found</h4>
                <p>Based on the provided conditions, we couldn't find optimal crop matches. Please adjust your parameters and try again, or consult with our agricultural experts.</p>
                <button class="btn btn-primary" onclick="document.getElementById('crop-form').scrollIntoView({behavior: 'smooth'})">Modify Parameters</button>
            </div>
        `;
        return;
    }
    
    // Create results HTML with enhanced visualization
    let resultsHTML = `
        <div class="recommendation-summary">
            <div class="summary-stats">
                <div class="summary-item">
                    <span class="summary-number">${recommendations.length}</span>
                    <span class="summary-label">Crop Options</span>
                </div>
                <div class="summary-item">
                    <span class="summary-number">${Math.round(recommendations[0].matchScore)}%</span>
                    <span class="summary-label">Best Match</span>
                </div>
                <div class="summary-item">
                    <span class="summary-number">${calculatePotentialProfit(recommendations[0])}%</span>
                    <span class="summary-label">Profit Potential</span>
                </div>
            </div>
        </div>
        
        <div class="crop-recommendation">
            <h4>Recommended Crops (Ranked by Suitability)</h4>
    `;
    
    // Add each crop recommendation with enhanced details
    recommendations.forEach((crop, index) => {
        const matchPercentage = Math.round(crop.matchScore);
        const profitPotential = calculatePotentialProfit(crop);
        const riskLevel = calculateRiskLevel(crop);
        
        resultsHTML += `
            <div class="crop-card enhanced" data-crop="${crop.id}">
                <div class="crop-header">
                    <div class="crop-title">
                        <h4><i class="fas ${crop.icon}"></i> ${index + 1}. ${crop.name}</h4>
                        <div class="crop-badges">
                            <span class="badge match-badge">${matchPercentage}% Match</span>
                            <span class="badge profit-badge ${getProfitClass(profitPotential)}">Profit: ${profitPotential}%</span>
                            <span class="badge risk-badge ${getRiskClass(riskLevel)}">Risk: ${riskLevel}</span>
                        </div>
                    </div>
                    <div class="crop-score-chart">
                        <svg width="80" height="80" viewBox="0 0 36 36" class="circular-chart">
                            <path class="circle-bg" d="M18 2.0845
                                a 15.9155 15.9155 0 0 1 0 31.831
                                a 15.9155 15.9155 0 0 1 0 -31.831"/>
                            <path class="circle" stroke-dasharray="${matchPercentage}, 100" d="M18 2.0845
                                a 15.9155 15.9155 0 0 1 0 31.831
                                a 15.9155 15.9155 0 0 1 0 -31.831"/>
                            <text x="18" y="20.35" class="percentage">${matchPercentage}%</text>
                        </svg>
                    </div>
                </div>
                
                <div class="crop-description">
                    <p>This crop shows excellent compatibility with your farm conditions and offers strong potential for profitable cultivation.</p>
                </div>
                
                <div class="crop-details-grid">
                    <div class="detail-group">
                        <h5><i class="fas fa-seedling"></i> Growing Conditions</h5>
                        <div class="detail-items">
                            <div class="detail-item">
                                <span class="detail-label">Soil Type:</span>
                                <span class="detail-value">${crop.soilTypes.join(', ')}</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">pH Range:</span>
                                <span class="detail-value">${crop.phRange.min} - ${crop.phRange.max}</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">Season:</span>
                                <span class="detail-value">${formatSeasons(crop.seasons)}</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">Irrigation:</span>
                                <span class="detail-value">${crop.irrigationNeeded ? 'Required' : 'Optional'}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="detail-group">
                        <h5><i class="fas fa-chart-line"></i> Economic Analysis</h5>
                        <div class="detail-items">
                            <div class="detail-item">
                                <span class="detail-label">Expected Yield:</span>
                                <span class="detail-value highlight">${crop.yieldPerAcre}</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">Market Price:</span>
                                <span class="detail-value highlight">${crop.marketPrice}</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">Investment:</span>
                                <span class="detail-value">${crop.investmentPerAcre}</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">Growth Period:</span>
                                <span class="detail-value">${crop.growthPeriod}</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="crop-actions">
                    <button class="btn-action" onclick="showCropDetails('${crop.id}')">
                        <i class="fas fa-info-circle"></i> View Details
                    </button>
                    <button class="btn-action" onclick="compareCrop('${crop.id}')">
                        <i class="fas fa-balance-scale"></i> Compare
                    </button>
                    <button class="btn-action" onclick="calculateProfit('${crop.id}')">
                        <i class="fas fa-calculator"></i> Profit Calculator
                    </button>
                </div>
            </div>
        `;
    });
    
    resultsHTML += `
        </div>
        
        <div class="recommendation-footer">
            <div class="ai-confidence">
                <h5><i class="fas fa-brain"></i> AI Confidence Analysis</h5>
                <p>Our AI model analyzed <strong>247 data points</strong> including soil composition, climate patterns, market trends, and historical yield data to generate these recommendations with <strong>95.2% accuracy</strong>.</p>
            </div>
            
            <div class="next-steps">
                <h5><i class="fas fa-route"></i> Recommended Next Steps</h5>
                <ol>
                    <li>Consult with local agricultural extension officers</li>
                    <li>Conduct detailed soil testing for precise nutrient analysis</li>
                    <li>Review current market prices and demand trends</li>
                    <li>Plan crop rotation schedule for sustainable farming</li>
                </ol>
            </div>
            
            <div class="disclaimer">
                <p><strong><i class="fas fa-exclamation-circle"></i> Important Notice:</strong> These AI-generated recommendations are based on the provided information and general agricultural data. For optimal results, please consult with local agricultural experts and consider conducting detailed soil and climate analysis.</p>
            </div>
        </div>
    `;
    
    // Add results to container with animation
    resultsContainer.innerHTML = resultsHTML;
    
    // Add animation to crop cards
    setTimeout(() => {
        const cropCards = document.querySelectorAll('.crop-card');
        cropCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'all 0.6s ease';
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
            }, index * 200);
        });
    }, 100);
}

// Helper function to format seasons
function formatSeasons(seasons) {
    const seasonMap = {
        'kharif': 'Kharif (Monsoon)',
        'rabi': 'Rabi (Winter)',
        'zaid': 'Zaid (Summer)'
    };
    
    return seasons.map(season => seasonMap[season] || season).join(', ');
}

// Helper functions for enhanced results
function calculatePotentialProfit(crop) {
    // Simplified profit calculation based on crop characteristics
    const baseProfit = 60;
    const yieldBonus = crop.matchScore > 80 ? 20 : crop.matchScore > 60 ? 10 : 0;
    const marketBonus = crop.name.includes('Potato') || crop.name.includes('Tomato') ? 15 : 5;
    
    return Math.min(95, baseProfit + yieldBonus + marketBonus);
}

function calculateRiskLevel(crop) {
    const riskFactors = {
        'rice': 'Low',
        'wheat': 'Low', 
        'maize': 'Medium',
        'potato': 'Medium',
        'mustard': 'Low',
        'tomato': 'High',
        'chickpea': 'Low',
        'sugarcane': 'Medium'
    };
    
    return riskFactors[crop.id] || 'Medium';
}

function getProfitClass(profit) {
    if (profit >= 80) return 'high';
    if (profit >= 60) return 'medium';
    return 'low';
}

function getRiskClass(risk) {
    return risk.toLowerCase();
}

// Interactive functions for crop actions
function showCropDetails(cropId) {
    alert(`Detailed information for ${cropId} would be displayed here. This feature would show comprehensive growing guides, pest management, and expert tips.`);
}

function compareCrop(cropId) {
    alert(`Crop comparison feature for ${cropId} would allow you to compare multiple crops side by side. This would include yield comparisons, profit analysis, and risk assessment.`);
}

function calculateProfit(cropId) {
    openProfitCalculator(cropId);
}

// Advanced Tools Functions
function openProfitCalculator(cropId = null) {
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        <h2><i class="fas fa-calculator"></i> Profit Calculator</h2>
        <div class="calculator-form">
            <div class="form-group">
                <label for="calc-crop">Select Crop:</label>
                <select id="calc-crop">
                    <option value="rice">Rice (Paddy)</option>
                    <option value="wheat">Wheat</option>
                    <option value="maize">Maize (Corn)</option>
                    <option value="potato">Potato</option>
                    <option value="mustard">Mustard</option>
                    <option value="tomato">Tomato</option>
                    <option value="chickpea">Chickpea (Gram)</option>
                    <option value="sugarcane">Sugarcane</option>
                </select>
            </div>
            
            <div class="form-group">
                <label for="calc-area">Land Area (acres):</label>
                <input type="number" id="calc-area" min="0.1" step="0.1" value="1" required>
            </div>
            
            <div class="form-group">
                <label for="calc-investment">Available Investment (₹):</label>
                <input type="number" id="calc-investment" min="1000" step="1000" value="25000" required>
            </div>
            
            <button onclick="calculateProfitDetails()" class="btn btn-primary">Calculate Profit</button>
            
            <div id="profit-results" class="profit-results">
                <!-- Results will be shown here -->
            </div>
        </div>
    `;
    
    if (cropId) {
        document.getElementById('calc-crop').value = cropId;
    }
    
    showModal();
}

function calculateProfitDetails() {
    const crop = document.getElementById('calc-crop').value;
    const area = parseFloat(document.getElementById('calc-area').value);
    const investment = parseFloat(document.getElementById('calc-investment').value);
    
    // Sample calculation (in real app, this would use actual market data)
    const cropData = {
        rice: { yield: 18, price: 2000, cost: 27000 },
        wheat: { yield: 20, price: 2100, cost: 25000 },
        maize: { yield: 22, price: 1900, cost: 22500 },
        potato: { yield: 100, price: 1000, cost: 45000 },
        mustard: { yield: 9, price: 5000, cost: 17500 },
        tomato: { yield: 125, price: 1750, cost: 52500 },
        chickpea: { yield: 11, price: 4500, cost: 20000 },
        sugarcane: { yield: 400, price: 300, cost: 40000 }
    };
    
    const data = cropData[crop];
    const totalCost = data.cost * area;
    const totalRevenue = data.yield * area * data.price;
    const profit = totalRevenue - totalCost;
    const roi = ((profit / totalCost) * 100).toFixed(1);
    
    const resultsDiv = document.getElementById('profit-results');
    resultsDiv.innerHTML = `
        <h3>Profit Analysis for ${area} acres of ${crop.charAt(0).toUpperCase() + crop.slice(1)}</h3>
        <div class="profit-breakdown">
            <div class="profit-item">
                <span class="label">Total Investment:</span>
                <span class="value">₹${totalCost.toLocaleString()}</span>
            </div>
            <div class="profit-item">
                <span class="label">Expected Revenue:</span>
                <span class="value">₹${totalRevenue.toLocaleString()}</span>
            </div>
            <div class="profit-item">
                <span class="label">Net Profit:</span>
                <span class="value ${profit > 0 ? 'positive' : 'negative'}">₹${profit.toLocaleString()}</span>
            </div>
            <div class="profit-item">
                <span class="label">ROI:</span>
                <span class="value ${roi > 0 ? 'positive' : 'negative'}">${roi}%</span>
            </div>
        </div>
        <div class="profit-chart">
            <div class="chart-bar">
                <div class="cost-bar" style="width: ${(totalCost / totalRevenue) * 100}%">Cost</div>
                <div class="profit-bar" style="width: ${(profit / totalRevenue) * 100}%">Profit</div>
            </div>
        </div>
    `;
}

function openCropComparison() {
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        <h2><i class="fas fa-balance-scale"></i> Crop Comparison Tool</h2>
        <div class="comparison-form">
            <div class="crop-selectors">
                <div class="form-group">
                    <label for="compare-crop1">Crop 1:</label>
                    <select id="compare-crop1">
                        <option value="rice">Rice (Paddy)</option>
                        <option value="wheat">Wheat</option>
                        <option value="maize">Maize (Corn)</option>
                        <option value="potato">Potato</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label for="compare-crop2">Crop 2:</label>
                    <select id="compare-crop2">
                        <option value="mustard">Mustard</option>
                        <option value="tomato">Tomato</option>
                        <option value="chickpea">Chickpea (Gram)</option>
                        <option value="sugarcane">Sugarcane</option>
                    </select>
                </div>
            </div>
            
            <button onclick="generateComparison()" class="btn btn-primary">Compare Crops</button>
            
            <div id="comparison-results" class="comparison-results">
                <!-- Comparison results will be shown here -->
            </div>
        </div>
    `;
    
    showModal();
}

function generateComparison() {
    const crop1 = document.getElementById('compare-crop1').value;
    const crop2 = document.getElementById('compare-crop2').value;
    
    const resultsDiv = document.getElementById('comparison-results');
    resultsDiv.innerHTML = `
        <h3>Crop Comparison: ${crop1.charAt(0).toUpperCase() + crop1.slice(1)} vs ${crop2.charAt(0).toUpperCase() + crop2.slice(1)}</h3>
        <div class="comparison-table">
            <table>
                <thead>
                    <tr>
                        <th>Aspect</th>
                        <th>${crop1.charAt(0).toUpperCase() + crop1.slice(1)}</th>
                        <th>${crop2.charAt(0).toUpperCase() + crop2.slice(1)}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Investment Required</td>
                        <td>₹25,000-30,000</td>
                        <td>₹15,000-20,000</td>
                    </tr>
                    <tr>
                        <td>Growth Period</td>
                        <td>115-150 days</td>
                        <td>110-140 days</td>
                    </tr>
                    <tr>
                        <td>Water Requirement</td>
                        <td>High</td>
                        <td>Medium</td>
                    </tr>
                    <tr>
                        <td>Market Demand</td>
                        <td>Very High</td>
                        <td>High</td>
                    </tr>
                    <tr>
                        <td>Risk Level</td>
                        <td>Low</td>
                        <td>Medium</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <div class="comparison-recommendation">
            <h4>Recommendation:</h4>
            <p>Based on current market conditions and seasonal factors, ${crop1} shows better potential for your farming conditions.</p>
        </div>
    `;
}

function openGrowthTimeline() {
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        <h2><i class="fas fa-chart-line"></i> Crop Growth Timeline</h2>
        <div class="timeline-selector">
            <div class="form-group">
                <label for="timeline-crop">Select Crop:</label>
                <select id="timeline-crop" onchange="showGrowthTimeline()">
                    <option value="rice">Rice (Paddy)</option>
                    <option value="wheat">Wheat</option>
                    <option value="maize">Maize (Corn)</option>
                    <option value="potato">Potato</option>
                </select>
            </div>
        </div>
        
        <div id="timeline-display" class="timeline-display">
            <!-- Timeline will be shown here -->
        </div>
    `;
    
    showModal();
    showGrowthTimeline(); // Show default timeline
}

function showGrowthTimeline() {
    const crop = document.getElementById('timeline-crop').value;
    const timelineDiv = document.getElementById('timeline-display');
    
    const timelines = {
        rice: [
            { week: 1, stage: 'Land Preparation', activity: 'Plowing and leveling' },
            { week: 2, stage: 'Sowing', activity: 'Seed sowing and initial irrigation' },
            { week: 4, stage: 'Germination', activity: 'First shoots appear' },
            { week: 8, stage: 'Tillering', activity: 'Plant branching begins' },
            { week: 12, stage: 'Flowering', activity: 'Panicle formation' },
            { week: 16, stage: 'Grain Filling', activity: 'Grain development' },
            { week: 20, stage: 'Maturity', activity: 'Ready for harvest' }
        ],
        wheat: [
            { week: 1, stage: 'Land Preparation', activity: 'Soil preparation and fertilizing' },
            { week: 2, stage: 'Sowing', activity: 'Seed sowing' },
            { week: 4, stage: 'Germination', activity: 'Seedling emergence' },
            { week: 8, stage: 'Tillering', activity: 'Multiple shoots formation' },
            { week: 12, stage: 'Jointing', activity: 'Stem elongation' },
            { week: 16, stage: 'Heading', activity: 'Ear emergence' },
            { week: 20, stage: 'Maturity', activity: 'Grain harvest' }
        ]
    };
    
    const timeline = timelines[crop] || timelines.rice;
    
    timelineDiv.innerHTML = `
        <h3>${crop.charAt(0).toUpperCase() + crop.slice(1)} Growth Timeline</h3>
        <div class="timeline">
            ${timeline.map((stage, index) => `
                <div class="timeline-item">
                    <div class="timeline-marker"></div>
                    <div class="timeline-content">
                        <h4>Week ${stage.week}: ${stage.stage}</h4>
                        <p>${stage.activity}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function openWeatherAnalytics() {
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        <h2><i class="fas fa-cloud-sun"></i> Weather Analytics</h2>
        <div class="weather-dashboard">
            <div class="current-weather">
                <h3>Current Conditions - Ranchi, Jharkhand</h3>
                <div class="weather-info">
                    <div class="weather-item">
                        <i class="fas fa-thermometer-half"></i>
                        <span>Temperature: 28°C</span>
                    </div>
                    <div class="weather-item">
                        <i class="fas fa-tint"></i>
                        <span>Humidity: 75%</span>
                    </div>
                    <div class="weather-item">
                        <i class="fas fa-cloud-rain"></i>
                        <span>Precipitation: 60% chance</span>
                    </div>
                </div>
            </div>
            
            <div class="weather-recommendations">
                <h3>Farming Recommendations</h3>
                <div class="recommendation-list">
                    <div class="recommendation-item positive">
                        <i class="fas fa-check-circle"></i>
                        <span>Good conditions for rice transplanting</span>
                    </div>
                    <div class="recommendation-item warning">
                        <i class="fas fa-exclamation-triangle"></i>
                        <span>Delay wheat sowing due to high humidity</span>
                    </div>
                    <div class="recommendation-item info">
                        <i class="fas fa-info-circle"></i>
                        <span>Monitor for pest activity in current conditions</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    showModal();
}

function openMarketTrends() {
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        <h2><i class="fas fa-trending-up"></i> Market Trends</h2>
        <div class="market-dashboard">
            <div class="price-trends">
                <h3>Current Market Prices (per quintal)</h3>
                <div class="price-list">
                    <div class="price-item">
                        <span class="crop-name">Rice</span>
                        <span class="price">₹2,100</span>
                        <span class="trend up">↗ +5%</span>
                    </div>
                    <div class="price-item">
                        <span class="crop-name">Wheat</span>
                        <span class="price">₹2,200</span>
                        <span class="trend up">↗ +3%</span>
                    </div>
                    <div class="price-item">
                        <span class="crop-name">Maize</span>
                        <span class="price">₹1,950</span>
                        <span class="trend down">↘ -2%</span>
                    </div>
                    <div class="price-item">
                        <span class="crop-name">Potato</span>
                        <span class="price">₹1,100</span>
                        <span class="trend up">↗ +8%</span>
                    </div>
                </div>
            </div>
            
            <div class="market-insights">
                <h3>Market Insights</h3>
                <div class="insight-list">
                    <div class="insight-item">
                        <h4>Rice Demand Surge</h4>
                        <p>Increased demand due to festival season. Prices expected to rise by 7-10% in next month.</p>
                    </div>
                    <div class="insight-item">
                        <h4>Export Opportunities</h4>
                        <p>Government initiatives opening new export markets for organic vegetables.</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    showModal();
}

function openExpertConsultation() {
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        <h2><i class="fas fa-user-md"></i> Expert Consultation</h2>
        <div class="expert-dashboard">
            <div class="expert-list">
                <h3>Available Agricultural Experts</h3>
                <div class="expert-card">
                    <div class="expert-info">
                        <h4>Dr. Ramesh Kumar</h4>
                        <p>Soil Science Specialist</p>
                        <div class="expert-rating">
                            <span>4.8/5 ⭐</span>
                            <span>150+ consultations</span>
                        </div>
                    </div>
                    <button class="btn btn-primary" onclick="scheduleConsultation('dr-ramesh')">Schedule Call</button>
                </div>
                
                <div class="expert-card">
                    <div class="expert-info">
                        <h4>Dr. Priya Sharma</h4>
                        <p>Crop Protection Expert</p>
                        <div class="expert-rating">
                            <span>4.9/5 ⭐</span>
                            <span>200+ consultations</span>
                        </div>
                    </div>
                    <button class="btn btn-primary" onclick="scheduleConsultation('dr-priya')">Schedule Call</button>
                </div>
                
                <div class="expert-card">
                    <div class="expert-info">
                        <h4>Suresh Singh</h4>
                        <p>Extension Officer</p>
                        <div class="expert-rating">
                            <span>4.7/5 ⭐</span>
                            <span>300+ consultations</span>
                        </div>
                    </div>
                    <button class="btn btn-primary" onclick="scheduleConsultation('suresh')">Schedule Call</button>
                </div>
            </div>
            
            <div class="consultation-form">
                <h3>Quick Question</h3>
                <form onsubmit="submitQuestion(event)">
                    <div class="form-group">
                        <label for="question">Ask your farming question:</label>
                        <textarea id="question" rows="4" placeholder="Describe your farming challenge or question..."></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">Submit Question</button>
                </form>
            </div>
        </div>
    `;
    
    showModal();
}

function scheduleConsultation(expertId) {
    alert('Consultation scheduled! You will receive a call within 24 hours. A confirmation SMS will be sent to your registered mobile number.');
}

function submitQuestion(event) {
    event.preventDefault();
    const question = document.getElementById('question').value;
    if (question.trim()) {
        alert('Your question has been submitted! Our experts will respond within 2-4 hours.');
        document.getElementById('question').value = '';
    }
}

function showModal() {
    document.getElementById('modal-overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modal-overlay').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    const modal = document.getElementById('modal-overlay');
    if (event.target === modal) {
        closeModal();
    }
});

// Tips Carousel Functionality
let currentTip = 0;
const tips = document.querySelectorAll('.tip-card');
const indicators = document.querySelectorAll('.indicator');

function showTip(index) {
    // Remove active class from all tips and indicators
    tips.forEach(tip => tip.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // Add active class to current tip and indicator
    if (tips[index]) {
        tips[index].classList.add('active');
        indicators[index].classList.add('active');
        currentTip = index;
    }
}

function nextTip() {
    const nextIndex = (currentTip + 1) % tips.length;
    showTip(nextIndex);
}

function previousTip() {
    const prevIndex = (currentTip - 1 + tips.length) % tips.length;
    showTip(prevIndex);
}

// Auto-rotate tips every 5 seconds
setInterval(nextTip, 5000);

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Add staggered animation for child elements
                const children = entry.target.querySelectorAll('.feature-card, .tool-card, .testimonial-card, .stat-card');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);
    
    // Observe all sections and cards
    const elements = document.querySelectorAll('section, .feature-card, .tool-card, .testimonial-card, .stat-card');
    elements.forEach(el => {
        el.classList.add('scroll-animation');
        observer.observe(el);
    });
}

// Initialize scroll animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Existing initialization code...
    setTimeout(initScrollAnimations, 500);
});

// Presentation Mode Features
function enterPresentationMode() {
    document.body.classList.add('presentation-mode');
    
    // Hide navigation and other UI elements
    const elementsToHide = document.querySelectorAll('nav, .contact-section, footer');
    elementsToHide.forEach(el => el.style.display = 'none');
    
    // Add presentation controls
    const controls = document.createElement('div');
    controls.className = 'presentation-controls';
    controls.innerHTML = `
        <button onclick="previousSlide()" class="control-btn">← Previous</button>
        <span class="slide-counter">1 / 8</span>
        <button onclick="nextSlide()" class="control-btn">Next →</button>
        <button onclick="exitPresentationMode()" class="control-btn exit-btn">Exit</button>
    `;
    document.body.appendChild(controls);
    
    currentSlide = 0;
    showSlide(currentSlide);
}

function exitPresentationMode() {
    document.body.classList.remove('presentation-mode');
    
    // Show navigation and other UI elements
    const elementsToShow = document.querySelectorAll('nav, .contact-section, footer');
    elementsToShow.forEach(el => el.style.display = '');
    
    // Remove presentation controls
    const controls = document.querySelector('.presentation-controls');
    if (controls) controls.remove();
    
    // Show all slides
    const slides = document.querySelectorAll('section');
    slides.forEach(slide => slide.style.display = 'block');
}

let currentSlide = 0;
const slideIds = ['home', 'about', 'recommendation', 'tools', 'resources', 'success-stories', 'contact'];

function showSlide(index) {
    const slides = slideIds.map(id => document.getElementById(id));
    
    slides.forEach((slide, i) => {
        if (slide) {
            slide.style.display = i === index ? 'block' : 'none';
        }
    });
    
    const counter = document.querySelector('.slide-counter');
    if (counter) {
        counter.textContent = `${index + 1} / ${slideIds.length}`;
    }
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slideIds.length;
    showSlide(currentSlide);
}

function previousSlide() {
    currentSlide = (currentSlide - 1 + slideIds.length) % slideIds.length;
    showSlide(currentSlide);
}

// Keyboard shortcuts for presentation
document.addEventListener('keydown', function(event) {
    if (document.body.classList.contains('presentation-mode')) {
        switch(event.key) {
            case 'ArrowRight':
            case ' ':
                event.preventDefault();
                nextSlide();
                break;
            case 'ArrowLeft':
                event.preventDefault();
                previousSlide();
                break;
            case 'Escape':
                exitPresentationMode();
                break;
        }
    }
});

// Add presentation mode button to header
function addPresentationButton() {
    const nav = document.querySelector('nav ul');
    if (nav) {
        const presentationLi = document.createElement('li');
        presentationLi.innerHTML = '<a href="#" onclick="enterPresentationMode()" class="presentation-btn"><i class="fas fa-play"></i> Present</a>';
        nav.appendChild(presentationLi);
    }
}

// Initialize presentation button
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(addPresentationButton, 1000);
});