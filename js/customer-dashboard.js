// JavaScript for customer dashboard

document.addEventListener('DOMContentLoaded', function() {
    // Toggle sidebar
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
            
            if (sidebar.classList.contains('collapsed')) {
                sidebar.style.width = '70px';
                mainContent.style.marginLeft = '70px';
            } else {
                sidebar.style.width = '280px';
                mainContent.style.marginLeft = '280px';
            }
        });
    }
    
    // Crop price search functionality
    const searchCropBtn = document.getElementById('searchCropBtn');
    const cropNameInput = document.getElementById('cropNameInput');
    const cropPriceResult = document.getElementById('cropPriceResult');
    const cropTags = document.querySelectorAll('.crop-tag');
    
    // Sample crop price data
    const cropPrices = {
        'rice': {
            name: 'Rice',
            price: '₹1,980/quintal',
            change: '-1.2%',
            trend: 'negative'
        },
        'wheat': {
            name: 'Wheat',
            price: '₹2,450/quintal',
            change: '+2.3%',
            trend: 'positive'
        },
        'potato': {
            name: 'Potato',
            price: '₹1,250/quintal',
            change: '+5.7%',
            trend: 'positive'
        },
        'mushroom': {
            name: 'Mushroom',
            price: '₹4,580/quintal',
            change: '+3.8%',
            trend: 'positive'
        },
        'elephant foot yam': {
            name: 'Elephant Foot Yam',
            price: '₹3,250/quintal',
            change: '-0.6%',
            trend: 'negative'
        }
    };
    
    function searchCrop(cropName) {
        if (!cropName) {
            alert('Please enter a crop name');
            return;
        }
        
        const normalizedCropName = cropName.toLowerCase();
        const cropData = cropPrices[normalizedCropName];
        
        if (cropData) {
            const resultHTML = `
                <div class="result-header">
                    <h3>Current Price for ${cropData.name}</h3>
                    <p class="result-date">As of ${new Date().toLocaleDateString()}</p>
                </div>
                <div class="result-content">
                    <div class="price-display">
                        <p class="price-amount">${cropData.price}</p>
                        <p class="price-change ${cropData.trend}">${cropData.change}</p>
                    </div>
                    <div class="price-info">
                        <p>This price is based on average market rates across major agricultural markets.</p>
                        <p>Prices may vary based on quality, location, and market conditions.</p>
                    </div>
                </div>
            `;
            
            cropPriceResult.innerHTML = resultHTML;
            cropPriceResult.style.display = 'block';
            
            // Scroll to result
            cropPriceResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            cropPriceResult.innerHTML = `
                <div class="result-header">
                    <h3>No Result Found</h3>
                </div>
                <div class="result-content">
                    <p>Sorry, we couldn't find price information for "${cropName}".</p>
                    <p>Please try another crop or check the spelling.</p>
                </div>
            `;
            cropPriceResult.style.display = 'block';
        }
    }
    
    if (searchCropBtn && cropNameInput) {
        searchCropBtn.addEventListener('click', function() {
            searchCrop(cropNameInput.value.trim());
        });
        
        cropNameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchCrop(this.value.trim());
            }
        });
    }
    
    if (cropTags) {
        cropTags.forEach(tag => {
            tag.addEventListener('click', function() {
                const cropName = this.getAttribute('data-crop');
                cropNameInput.value = cropName;
                searchCrop(cropName);
            });
        });
    }
    
    // Mushroom Classification
    const mushroomFileUpload = document.getElementById('mushroomFileUpload');
    const mushroomCameraCapture = document.getElementById('mushroomCameraCapture');
    const mushroomPreviewContainer = document.getElementById('mushroomPreviewContainer');
    const mushroomPreviewImage = document.getElementById('mushroomPreviewImage');
    const closeMushroomPreview = document.getElementById('closeMushroomPreview');
    const analyzeMushroomBtn = document.getElementById('analyzeMushroomBtn');
    const mushroomAnalysisResult = document.getElementById('mushroomAnalysisResult');
    
    // Elephant Foot Yam Disease Detection
    const yamFileUpload = document.getElementById('yamFileUpload');
    const yamCameraCapture = document.getElementById('yamCameraCapture');
    const yamPreviewContainer = document.getElementById('yamPreviewContainer');
    const yamPreviewImage = document.getElementById('yamPreviewImage');
    const closeYamPreview = document.getElementById('closeYamPreview');
    const analyzeYamBtn = document.getElementById('analyzeYamBtn');
    const yamAnalysisResult = document.getElementById('yamAnalysisResult');
    
    // Camera Modal
    const cameraModal = document.getElementById('cameraModal');
    const cameraView = document.getElementById('cameraView');
    const captureCameraBtn = document.getElementById('captureCameraBtn');
    const closeCameraModal = document.getElementById('closeCameraModal');
    const captureCanvas = document.getElementById('captureCanvas');
    
    let activeCapture = null;
    let stream = null;
    
    // File upload for mushroom
    if (mushroomFileUpload) {
        mushroomFileUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    mushroomPreviewImage.src = e.target.result;
                    mushroomPreviewContainer.style.display = 'block';
                    mushroomAnalysisResult.style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // File upload for yam
    if (yamFileUpload) {
        yamFileUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    yamPreviewImage.src = e.target.result;
                    yamPreviewContainer.style.display = 'block';
                    yamAnalysisResult.style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // Camera capture for mushroom
    if (mushroomCameraCapture) {
        mushroomCameraCapture.addEventListener('click', function() {
            activeCapture = 'mushroom';
            openCamera();
        });
    }
    
    // Camera capture for yam
    if (yamCameraCapture) {
        yamCameraCapture.addEventListener('click', function() {
            activeCapture = 'yam';
            openCamera();
        });
    }
    
    // Open camera modal
    function openCamera() {
        cameraModal.style.display = 'flex';
        cameraModal.classList.add('active');
        
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            navigator.mediaDevices.getUserMedia({ video: true })
                .then(function(mediaStream) {
                    stream = mediaStream;
                    cameraView.srcObject = mediaStream;
                    cameraView.play();
                })
                .catch(function(error) {
                    console.error('Could not access the camera', error);
                    alert('Could not access the camera. Please check your camera permissions.');
                    cameraModal.style.display = 'none';
                });
        } else {
            alert('Your browser does not support camera access. Please try uploading an image instead.');
            cameraModal.style.display = 'none';
        }
    }
    
    // Close camera modal
    if (closeCameraModal) {
        closeCameraModal.addEventListener('click', function() {
            closeCamera();
        });
    }
    
    function closeCamera() {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }
        cameraModal.classList.remove('active');
        setTimeout(() => {
            cameraModal.style.display = 'none';
        }, 300);
    }
    
    // Capture image
    if (captureCameraBtn && captureCanvas) {
        captureCameraBtn.addEventListener('click', function() {
            if (stream) {
                // Set canvas dimensions to match video
                captureCanvas.width = cameraView.videoWidth;
                captureCanvas.height = cameraView.videoHeight;
                
                // Draw video frame to canvas
                const context = captureCanvas.getContext('2d');
                context.drawImage(cameraView, 0, 0, captureCanvas.width, captureCanvas.height);
                
                // Convert canvas to image
                const imageDataUrl = captureCanvas.toDataURL('image/png');
                
                // Set the captured image to appropriate preview
                if (activeCapture === 'mushroom') {
                    mushroomPreviewImage.src = imageDataUrl;
                    mushroomPreviewContainer.style.display = 'block';
                    mushroomAnalysisResult.style.display = 'none';
                } else if (activeCapture === 'yam') {
                    yamPreviewImage.src = imageDataUrl;
                    yamPreviewContainer.style.display = 'block';
                    yamAnalysisResult.style.display = 'none';
                }
                
                // Close camera
                closeCamera();
            }
        });
    }
    
    // Close preview for mushroom
    if (closeMushroomPreview) {
        closeMushroomPreview.addEventListener('click', function() {
            mushroomPreviewContainer.style.display = 'none';
            mushroomFileUpload.value = '';
        });
    }
    
    // Close preview for yam
    if (closeYamPreview) {
        closeYamPreview.addEventListener('click', function() {
            yamPreviewContainer.style.display = 'none';
            yamFileUpload.value = '';
        });
    }
    
    // Analyze mushroom
    if (analyzeMushroomBtn) {
        analyzeMushroomBtn.addEventListener('click', function() {
            // Simulate analysis with loading state
            this.textContent = 'Analyzing...';
            this.disabled = true;
            
            // In a real application, you would send the image to a server for analysis
            setTimeout(() => {
                // Reset button
                this.textContent = 'Analyze Mushroom';
                this.disabled = false;
                
                // Show result
                mushroomAnalysisResult.innerHTML = `
                    <div class="analysis-header">
                        <h3>Mushroom Classification Result</h3>
                    </div>
                    <div class="analysis-content">
                        <div class="analysis-result-item">
                            <div class="result-label">Species</div>
                            <div class="result-value">Agaricus bisporus (Button Mushroom)</div>
                        </div>
                        <div class="analysis-result-item">
                            <div class="result-label">Confidence</div>
                            <div class="result-value high-confidence">95%</div>
                        </div>
                        <div class="analysis-result-item">
                            <div class="result-label">Edibility</div>
                            <div class="result-value safe">Safe for Consumption</div>
                        </div>
                        <div class="analysis-notes">
                            <p><strong>Note:</strong> Button mushrooms are cultivated worldwide and are one of the most commonly consumed mushrooms. They have a mild flavor and are versatile in cooking.</p>
                            <p><strong>Warning:</strong> Never consume wild mushrooms without expert confirmation of their safety.</p>
                        </div>
                    </div>
                `;
                mushroomAnalysisResult.style.display = 'block';
                
                // Scroll to result
                mushroomAnalysisResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 2000);
        });
    }
    
    // Analyze yam disease
    if (analyzeYamBtn) {
        analyzeYamBtn.addEventListener('click', function() {
            // Simulate analysis with loading state
            this.textContent = 'Analyzing...';
            this.disabled = true;
            
            // In a real application, you would send the image to a server for analysis
            setTimeout(() => {
                // Reset button
                this.textContent = 'Detect Disease';
                this.disabled = false;
                
                // Show result
                yamAnalysisResult.innerHTML = `
                    <div class="analysis-header">
                        <h3>Disease Detection Result</h3>
                    </div>
                    <div class="analysis-content">
                        <div class="analysis-result-item">
                            <div class="result-label">Diagnosis</div>
                            <div class="result-value">Leaf Spot Disease</div>
                        </div>
                        <div class="analysis-result-item">
                            <div class="result-label">Confidence</div>
                            <div class="result-value high-confidence">89%</div>
                        </div>
                        <div class="analysis-result-item">
                            <div class="result-label">Severity</div>
                            <div class="result-value moderate">Moderate</div>
                        </div>
                        <div class="analysis-notes">
                            <p><strong>Treatment Recommendations:</strong></p>
                            <ul>
                                <li>Remove and destroy infected leaves</li>
                                <li>Apply fungicide with active ingredient azoxystrobin</li>
                                <li>Improve air circulation around plants</li>
                                <li>Avoid overhead watering to reduce leaf wetness</li>
                            </ul>
                        </div>
                    </div>
                `;
                yamAnalysisResult.style.display = 'block';
                
                // Scroll to result
                yamAnalysisResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 2000);
        });
    }
    
    // Add CSS styles for analysis results
    const style = document.createElement('style');
    style.textContent = `
        .analysis-header {
            margin-bottom: var(--spacing-3);
            border-bottom: 1px solid var(--neutral-300);
            padding-bottom: var(--spacing-3);
        }
        
        .analysis-result-item {
            display: flex;
            margin-bottom: var(--spacing-3);
            padding-bottom: var(--spacing-3);
            border-bottom: 1px solid var(--neutral-200);
        }
        
        .result-label {
            width: 120px;
            font-weight: 500;
            color: var(--neutral-700);
        }
        
        .result-value {
            flex: 1;
            font-weight: 500;
        }
        
        .high-confidence {
            color: var(--success-color);
        }
        
        .moderate-confidence {
            color: var(--primary-color);
        }
        
        .low-confidence {
            color: var(--warning-color);
        }
        
        .safe {
            color: var(--success-color);
        }
        
        .moderate {
            color: var(--warning-color);
        }
        
        .dangerous {
            color: var(--error-color);
        }
        
        .analysis-notes {
            background-color: var(--neutral-200);
            padding: var(--spacing-3);
            border-radius: var(--border-radius-md);
            margin-top: var(--spacing-3);
        }
        
        .analysis-notes p {
            margin-bottom: var(--spacing-2);
        }
        
        .analysis-notes ul {
            padding-left: var(--spacing-4);
        }
        
        .analysis-notes li {
            margin-bottom: var(--spacing-1);
        }
        
        .price-display {
            display: flex;
            align-items: center;
            margin-bottom: var(--spacing-3);
        }
        
        .price-amount {
            font-size: 2rem;
            font-weight: 600;
            margin-right: var(--spacing-3);
        }
        
        .price-change {
            font-weight: 500;
            padding: var(--spacing-1) var(--spacing-2);
            border-radius: var(--border-radius-sm);
        }
        
        .price-change.positive {
            background-color: rgba(76, 175, 80, 0.1);
            color: var(--success-color);
        }
        
        .price-change.negative {
            background-color: rgba(244, 67, 54, 0.1);
            color: var(--error-color);
        }
        
        .price-info {
            color: var(--neutral-600);
            font-size: 0.9rem;
        }
        
        .price-info p {
            margin-bottom: var(--spacing-2);
        }
        
        .result-date {
            color: var(--neutral-600);
            font-size: 0.9rem;
        }
    `;
    document.head.appendChild(style);
});