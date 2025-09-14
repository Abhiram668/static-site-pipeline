// Simple JavaScript for dynamic content
document.addEventListener('DOMContentLoaded', function() {
    // Simulate deployment statistics
    const deploymentCount = Math.floor(Math.random() * 100) + 50;
    const lastUpdated = new Date().toLocaleString();
    
    // Update DOM elements
    document.getElementById('deployment-count').textContent = deploymentCount;
    document.getElementById('last-updated').textContent = lastUpdated;
    
    // Add some interactive features
    const features = document.querySelectorAll('.feature');
    features.forEach(feature => {
        feature.addEventListener('click', function() {
            this.style.background = '#f0f8ff';
            setTimeout(() => {
                this.style.background = '';
            }, 2000);
        });
    });
    
    // Log successful page load
    console.log('Static site loaded successfully!');
    console.log(`Deployment count: ${deploymentCount}`);
    console.log(`Last updated: ${lastUpdated}`);
});
 
