// Battery Status API for Blazor
window.getBatteryInfo = async () => {
    try {
        if ('getBattery' in navigator) {
            const battery = await navigator.getBattery();

            return {
                level: Math.round(battery.level * 100),
                state: battery.charging ? 'charging' :
                       battery.level === 1 ? 'full' : 'discharging'
            };
        } else {
            throw new Error('Battery API not supported');
        }
    } catch (error) {
        console.warn('Battery API not available:', error);
        throw error;
    }
};

// Optional: Listen for battery changes (though we poll instead)
window.setupBatteryMonitoring = () => {
    if ('getBattery' in navigator) {
        navigator.getBattery().then(battery => {
            battery.addEventListener('levelchange', () => {
                console.log('Battery level changed:', battery.level);
            });
            battery.addEventListener('chargingchange', () => {
                console.log('Battery charging changed:', battery.charging);
            });
        });
    }
};

