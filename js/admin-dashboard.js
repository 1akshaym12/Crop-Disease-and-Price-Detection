// JavaScript for admin dashboard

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
    
    // Analytics Chart
    const analyticsChartElement = document.getElementById('analyticsChart');
    if (analyticsChartElement) {
        const ctx = analyticsChartElement.getContext('2d');
        
        // Sample data for the chart
        const chartData = {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [
                {
                    label: 'Farmers',
                    data: [1150, 1190, 1210, 1235, 1245, 1250],
                    borderColor: '#4CAF50',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Crop Analyses',
                    data: [3200, 3350, 3450, 3580, 3650, 3729],
                    borderColor: '#FF9800',
                    backgroundColor: 'rgba(255, 152, 0, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        };
        
        // Chart configuration
        const chartConfig = {
            type: 'line',
            data: chartData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        grid: {
                            drawBorder: false
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        };
        
        // Create the chart
        const analyticsChart = new Chart(ctx, chartConfig);
        
        // Handle time range change
        const chartTimeRange = document.getElementById('chartTimeRange');
        if (chartTimeRange) {
            chartTimeRange.addEventListener('change', function() {
                // In a real application, you would fetch new data based on the selected time range
                // For demo purposes, we'll just update the labels
                
                let newLabels = [];
                let farmersData = [];
                let analysesData = [];
                
                switch (this.value) {
                    case '7days':
                        newLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
                        farmersData = [1240, 1242, 1245, 1243, 1247, 1248, 1250];
                        analysesData = [3700, 3710, 3715, 3720, 3723, 3725, 3729];
                        break;
                    case '30days':
                        newLabels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
                        farmersData = [1235, 1240, 1245, 1250];
                        analysesData = [3650, 3680, 3710, 3729];
                        break;
                    case '90days':
                        newLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
                        farmersData = [1150, 1190, 1210, 1235, 1245, 1250];
                        analysesData = [3200, 3350, 3450, 3580, 3650, 3729];
                        break;
                }
                
                analyticsChart.data.labels = newLabels;
                analyticsChart.data.datasets[0].data = farmersData;
                analyticsChart.data.datasets[1].data = analysesData;
                analyticsChart.update();
            });
        }
    }
    
    // Refresh button for crop prices
    const refreshBtn = document.querySelector('.refresh-btn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            // Simulate refreshing by adding a rotating animation
            this.classList.add('rotating');
            
            // In a real application, you would fetch updated prices from a server
            setTimeout(() => {
                this.classList.remove('rotating');
                
                // Show a success message
                alert('Prices updated successfully!');
            }, 1500);
        });
    }
    
    // Add CSS for the rotating animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rotating {
            from {
                transform: rotate(0deg);
            }
            to {
                transform: rotate(360deg);
            }
        }
        
        .rotating {
            animation: rotating 1s linear infinite;
        }
    `;
    document.head.appendChild(style);
});