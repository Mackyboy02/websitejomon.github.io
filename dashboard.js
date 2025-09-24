// Dashboard JavaScript Functionality
class SystemDashboard {
    constructor() {
        this.currentSection = 'overview';
        this.charts = {};
        this.updateInterval = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeCharts();
        this.startDataUpdates();
        this.setupResponsiveNavigation();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.getAttribute('data-section');
                this.switchSection(section);
            });
        });

        // Menu toggle for mobile
        const menuToggle = document.getElementById('menuToggle');
        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                this.toggleSidebar();
            });
        }

        // Refresh buttons
        document.getElementById('refreshStatus')?.addEventListener('click', () => {
            this.refreshServerStatus();
        });

        // Quick action buttons
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleQuickAction(e.target);
            });
        });

        // Backup management
        document.getElementById('createBackup')?.addEventListener('click', () => {
            this.createBackup();
        });

        // Security scan
        document.getElementById('runSecurityScan')?.addEventListener('click', () => {
            this.runSecurityScan();
        });

        // Log controls
        document.getElementById('logLevel')?.addEventListener('change', (e) => {
            this.filterLogs(e.target.value);
        });

        document.getElementById('clearLogs')?.addEventListener('click', () => {
            this.clearLogs();
        });

        // Time range selector
        document.getElementById('timeRange')?.addEventListener('change', (e) => {
            this.updateChartsTimeRange(e.target.value);
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            const sidebar = document.querySelector('.sidebar');
            const menuToggle = document.getElementById('menuToggle');
            
            if (window.innerWidth <= 1024 && 
                !sidebar.contains(e.target) && 
                !menuToggle.contains(e.target) && 
                sidebar.classList.contains('open')) {
                this.toggleSidebar();
            }
        });
    }

    switchSection(sectionId) {
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionId}"]`).parentElement.classList.add('active');

        // Update content
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionId).classList.add('active');

        // Update page title
        const titles = {
            'overview': 'System Overview',
            'server-status': 'Server Status',
            'backup': 'Backup Management',
            'logs': 'Task Logs',
            'security': 'Security Alerts',
            'resources': 'Resource Usage'
        };
        document.getElementById('pageTitle').textContent = titles[sectionId] || 'Dashboard';

        this.currentSection = sectionId;

        // Initialize charts if switching to resources section
        if (sectionId === 'resources') {
            setTimeout(() => this.initializeCharts(), 100);
        }
    }

    toggleSidebar() {
        const sidebar = document.querySelector('.sidebar');
        sidebar.classList.toggle('open');
    }

    setupResponsiveNavigation() {
        const handleResize = () => {
            const sidebar = document.querySelector('.sidebar');
            if (window.innerWidth > 1024) {
                sidebar.classList.remove('open');
            }
        };

        window.addEventListener('resize', handleResize);
    }

    // Data simulation and updates
    startDataUpdates() {
        this.updateSystemStats();
        this.updateInterval = setInterval(() => {
            this.updateSystemStats();
            this.updateServerMetrics();
            this.addRandomLogEntry();
        }, 5000); // Update every 5 seconds
    }

    updateSystemStats() {
        // Simulate real-time data updates
        const cpuUsage = Math.floor(Math.random() * 30) + 30; // 30-60%
        const memoryUsage = Math.floor(Math.random() * 40) + 50; // 50-90%
        const storageUsage = Math.floor(Math.random() * 20) + 70; // 70-90%

        document.getElementById('cpuUsage').textContent = `${cpuUsage}%`;
        document.getElementById('memoryUsage').textContent = `${memoryUsage}%`;
        document.getElementById('storageUsage').textContent = `${storageUsage}%`;

        // Update status indicator
        const statusDot = document.querySelector('.status-dot');
        const statusText = statusDot.nextElementSibling;
        
        if (cpuUsage > 80 || memoryUsage > 85 || storageUsage > 90) {
            statusDot.className = 'status-dot warning';
            statusText.textContent = 'System Warning';
        } else {
            statusDot.className = 'status-dot online';
            statusText.textContent = 'All Systems Online';
        }
    }

    updateServerMetrics() {
        const servers = document.querySelectorAll('.server-card');
        servers.forEach(server => {
            const metrics = server.querySelectorAll('.progress-fill');
            metrics.forEach(metric => {
                const currentWidth = parseInt(metric.style.width);
                const variation = Math.floor(Math.random() * 10) - 5; // -5 to +5
                const newWidth = Math.max(10, Math.min(95, currentWidth + variation));
                metric.style.width = `${newWidth}%`;
                metric.nextElementSibling.textContent = `${newWidth}%`;
                
                // Update warning class
                if (newWidth > 85) {
                    metric.classList.add('warning');
                } else {
                    metric.classList.remove('warning');
                }
            });
        });
    }

    refreshServerStatus() {
        const refreshBtn = document.getElementById('refreshStatus');
        const icon = refreshBtn.querySelector('i');
        
        icon.classList.add('loading');
        refreshBtn.disabled = true;
        
        setTimeout(() => {
            this.updateServerMetrics();
            icon.classList.remove('loading');
            refreshBtn.disabled = false;
            this.showNotification('Server status refreshed', 'success');
        }, 1500);
    }

    handleQuickAction(button) {
        const action = button.textContent.trim();
        
        button.disabled = true;
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        
        setTimeout(() => {
            button.disabled = false;
            button.innerHTML = originalText;
            
            switch(action) {
                case 'Restart Services':
                    this.showNotification('Services restarted successfully', 'success');
                    break;
                case 'Download Logs':
                    this.downloadLogs();
                    break;
                case 'Start Backup':
                    this.showNotification('Backup started', 'info');
                    break;
                case 'Maintenance Mode':
                    this.showNotification('Maintenance mode activated', 'warning');
                    break;
            }
        }, 2000);
    }

    createBackup() {
        const button = document.getElementById('createBackup');
        const originalText = button.innerHTML;
        
        button.disabled = true;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Backup...';
        
        setTimeout(() => {
            button.disabled = false;
            button.innerHTML = originalText;
            this.showNotification('Backup created successfully', 'success');
            this.addBackupToHistory();
        }, 3000);
    }

    addBackupToHistory() {
        const historyContainer = document.querySelector('.backup-history');
        const now = new Date();
        const timeString = 'Just now';
        const size = (Math.random() * 2 + 0.5).toFixed(1) + ' GB';
        
        const backupItem = document.createElement('div');
        backupItem.className = 'backup-item';
        backupItem.innerHTML = `
            <div class="backup-icon success">
                <i class="fas fa-check"></i>
            </div>
            <div class="backup-info">
                <div class="backup-name">Manual Backup</div>
                <div class="backup-details">${size} • ${timeString}</div>
            </div>
            <button class="icon-btn">
                <i class="fas fa-download"></i>
            </button>
        `;
        
        historyContainer.insertBefore(backupItem, historyContainer.firstChild);
        
        // Remove oldest backup if more than 5
        const backups = historyContainer.querySelectorAll('.backup-item');
        if (backups.length > 5) {
            historyContainer.removeChild(backups[backups.length - 1]);
        }
    }

    runSecurityScan() {
        const button = document.getElementById('runSecurityScan');
        const originalText = button.innerHTML;
        
        button.disabled = true;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Scanning...';
        
        setTimeout(() => {
            button.disabled = false;
            button.innerHTML = originalText;
            this.showNotification('Security scan completed - No threats found', 'success');
        }, 4000);
    }

    filterLogs(level) {
        const logEntries = document.querySelectorAll('.log-entry');
        
        logEntries.forEach(entry => {
            if (level === 'all' || entry.classList.contains(level)) {
                entry.style.display = 'grid';
            } else {
                entry.style.display = 'none';
            }
        });
    }

    clearLogs() {
        if (confirm('Are you sure you want to clear all logs?')) {
            const logsContainer = document.querySelector('.logs-container');
            logsContainer.innerHTML = '<div class="log-entry info"><div class="log-timestamp">' + 
                new Date().toLocaleString() + '</div><div class="log-level">INFO</div>' +
                '<div class="log-message">Logs cleared by administrator</div></div>';
            this.showNotification('Logs cleared successfully', 'info');
        }
    }

    addRandomLogEntry() {
        const logTypes = ['info', 'warning', 'error', 'debug'];
        const messages = [
            'System health check completed',
            'Database connection established',
            'Cache cleared successfully',
            'User authentication successful',
            'Backup process initiated',
            'Memory usage within normal limits',
            'Network connectivity verified',
            'SSL certificate validated'
        ];
        
        const randomType = logTypes[Math.floor(Math.random() * logTypes.length)];
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        const timestamp = new Date().toLocaleString();
        
        const logsContainer = document.querySelector('.logs-container');
        const newEntry = document.createElement('div');
        newEntry.className = `log-entry ${randomType}`;
        newEntry.innerHTML = `
            <div class="log-timestamp">${timestamp}</div>
            <div class="log-level">${randomType.toUpperCase()}</div>
            <div class="log-message">${randomMessage}</div>
        `;
        
        logsContainer.insertBefore(newEntry, logsContainer.firstChild);
        
        // Remove oldest entries if more than 20
        const entries = logsContainer.querySelectorAll('.log-entry');
        if (entries.length > 20) {
            logsContainer.removeChild(entries[entries.length - 1]);
        }
    }

    downloadLogs() {
        const logs = Array.from(document.querySelectorAll('.log-entry')).map(entry => {
            const timestamp = entry.querySelector('.log-timestamp').textContent;
            const level = entry.querySelector('.log-level').textContent;
            const message = entry.querySelector('.log-message').textContent;
            return `${timestamp} [${level}] ${message}`;
        }).join('\n');
        
        const blob = new Blob([logs], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `system-logs-${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showNotification('Logs downloaded successfully', 'success');
    }

    initializeCharts() {
        if (typeof Chart === 'undefined') {
            console.warn('Chart.js not loaded');
            return;
        }

        // Chart.js default configuration
        Chart.defaults.color = '#cbd5e1';
        Chart.defaults.borderColor = '#334155';
        Chart.defaults.backgroundColor = 'rgba(37, 99, 235, 0.1)';

        this.initCPUChart();
        this.initMemoryChart();
        this.initStorageChart();
        this.initNetworkChart();
    }

    initCPUChart() {
        const ctx = document.getElementById('cpuChart');
        if (!ctx || this.charts.cpu) return;

        const data = this.generateTimeSeriesData(24, 30, 70);
        
        this.charts.cpu = new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'CPU Usage (%)',
                    data: data.values,
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: '#334155'
                        }
                    },
                    x: {
                        grid: {
                            color: '#334155'
                        }
                    }
                }
            }
        });
    }

    initMemoryChart() {
        const ctx = document.getElementById('memoryChart');
        if (!ctx || this.charts.memory) return;

        const data = this.generateTimeSeriesData(24, 50, 85);
        
        this.charts.memory = new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'Memory Usage (%)',
                    data: data.values,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: '#334155'
                        }
                    },
                    x: {
                        grid: {
                            color: '#334155'
                        }
                    }
                }
            }
        });
    }

    initStorageChart() {
        const ctx = document.getElementById('storageChart');
        if (!ctx || this.charts.storage) return;

        const data = this.generateTimeSeriesData(24, 70, 90);
        
        this.charts.storage = new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'Storage Usage (%)',
                    data: data.values,
                    borderColor: '#f59e0b',
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: '#334155'
                        }
                    },
                    x: {
                        grid: {
                            color: '#334155'
                        }
                    }
                }
            }
        });
    }

    initNetworkChart() {
        const ctx = document.getElementById('networkChart');
        if (!ctx || this.charts.network) return;

        const data = this.generateTimeSeriesData(24, 10, 100);
        
        this.charts.network = new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [
                    {
                        label: 'Download (Mbps)',
                        data: data.values,
                        borderColor: '#06b6d4',
                        backgroundColor: 'rgba(6, 182, 212, 0.1)',
                        tension: 0.4,
                        fill: false
                    },
                    {
                        label: 'Upload (Mbps)',
                        data: data.values.map(v => v * 0.3), // Upload typically lower
                        borderColor: '#8b5cf6',
                        backgroundColor: 'rgba(139, 92, 246, 0.1)',
                        tension: 0.4,
                        fill: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#334155'
                        }
                    },
                    x: {
                        grid: {
                            color: '#334155'
                        }
                    }
                }
            }
        });
    }

    generateTimeSeriesData(hours, min, max) {
        const labels = [];
        const values = [];
        const now = new Date();
        
        for (let i = hours - 1; i >= 0; i--) {
            const time = new Date(now.getTime() - i * 60 * 60 * 1000);
            labels.push(time.getHours().toString().padStart(2, '0') + ':00');
            values.push(Math.floor(Math.random() * (max - min)) + min);
        }
        
        return { labels, values };
    }

    updateChartsTimeRange(range) {
        let hours;
        switch(range) {
            case '1h': hours = 1; break;
            case '24h': hours = 24; break;
            case '7d': hours = 168; break;
            case '30d': hours = 720; break;
            default: hours = 24;
        }
        
        // Regenerate data for all charts
        Object.keys(this.charts).forEach(chartKey => {
            if (this.charts[chartKey]) {
                const chart = this.charts[chartKey];
                let min, max;
                
                switch(chartKey) {
                    case 'cpu': min = 30; max = 70; break;
                    case 'memory': min = 50; max = 85; break;
                    case 'storage': min = 70; max = 90; break;
                    case 'network': min = 10; max = 100; break;
                }
                
                const data = this.generateTimeSeriesData(Math.min(hours, 48), min, max);
                chart.data.labels = data.labels;
                chart.data.datasets[0].data = data.values;
                
                if (chartKey === 'network' && chart.data.datasets[1]) {
                    chart.data.datasets[1].data = data.values.map(v => v * 0.3);
                }
                
                chart.update();
            }
        });
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--bg-card);
            border: 1px solid var(--border-color);
            border-radius: var(--radius-md);
            padding: var(--spacing-md);
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            min-width: 300px;
            transform: translateX(100%);
            transition: transform 0.3s ease-in-out;
        `;
        
        const content = notification.querySelector('.notification-content');
        content.style.cssText = `
            display: flex;
            align-items: center;
            gap: var(--spacing-sm);
            color: var(--text-primary);
        `;
        
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            position: absolute;
            top: 8px;
            right: 8px;
            background: none;
            border: none;
            color: var(--text-muted);
            cursor: pointer;
            padding: 4px;
        `;
        
        // Set type-specific colors
        const icon = notification.querySelector('i');
        switch(type) {
            case 'success':
                icon.style.color = 'var(--success-color)';
                break;
            case 'warning':
                icon.style.color = 'var(--warning-color)';
                break;
            case 'error':
                icon.style.color = 'var(--danger-color)';
                break;
            default:
                icon.style.color = 'var(--info-color)';
        }
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Close functionality
        const close = () => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        };
        
        closeBtn.addEventListener('click', close);
        
        // Auto close after 5 seconds
        setTimeout(close, 5000);
    }

    getNotificationIcon(type) {
        switch(type) {
            case 'success': return 'check-circle';
            case 'warning': return 'exclamation-triangle';
            case 'error': return 'times-circle';
            default: return 'info-circle';
        }
    }

    // Cleanup
    destroy() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
        
        Object.values(this.charts).forEach(chart => {
            if (chart) chart.destroy();
        });
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new SystemDashboard();
});

// Handle page unload
window.addEventListener('beforeunload', () => {
    if (window.dashboard) {
        window.dashboard.destroy();
    }
});
