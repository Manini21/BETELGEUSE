// Create starfield
function createStarfield() {
    const starfield = document.getElementById('starfield');
    const numStars = 300;
    
    for (let i = 0; i < numStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 2.5;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (2 + Math.random() * 3) + 's';
        starfield.appendChild(star);
    }
}

// Space Ambience Audio using Web Audio API - Enhanced Deep Space Feel
let audioContext;
let isAudioPlaying = false;
let oscillators = [];
let gainNodes = [];

function createSpaceAmbience() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    // Clear existing oscillators
    oscillators.forEach(osc => {
        try { osc.stop(); } catch(e) {}
    });
    gainNodes.forEach(gain => {
        try { gain.disconnect(); } catch(e) {}
    });
    oscillators = [];
    gainNodes = [];

    // Create ultra-deep space rumble (sub-bass)
    const deepRumble = audioContext.createOscillator();
    const rumbleGain = audioContext.createGain();
    deepRumble.type = 'sine';
    deepRumble.frequency.setValueAtTime(30, audioContext.currentTime);
    rumbleGain.gain.setValueAtTime(0.04, audioContext.currentTime);
    deepRumble.connect(rumbleGain);
    rumbleGain.connect(audioContext.destination);
    deepRumble.start();
    oscillators.push(deepRumble);
    gainNodes.push(rumbleGain);

    // Deep harmonic drone
    const drone1 = audioContext.createOscillator();
    const droneGain1 = audioContext.createGain();
    drone1.type = 'sine';
    drone1.frequency.setValueAtTime(55, audioContext.currentTime);
    droneGain1.gain.setValueAtTime(0.025, audioContext.currentTime);
    drone1.connect(droneGain1);
    droneGain1.connect(audioContext.destination);
    drone1.start();
    oscillators.push(drone1);
    gainNodes.push(droneGain1);

    // Mid-range cosmic hum
    const drone2 = audioContext.createOscillator();
    const droneGain2 = audioContext.createGain();
    drone2.type = 'triangle';
    drone2.frequency.setValueAtTime(82.5, audioContext.currentTime);
    droneGain2.gain.setValueAtTime(0.015, audioContext.currentTime);
    drone2.connect(droneGain2);
    droneGain2.connect(audioContext.destination);
    drone2.start();
    oscillators.push(drone2);
    gainNodes.push(droneGain2);

    // Mysterious high-frequency whisper
    const whisper = audioContext.createOscillator();
    const whisperGain = audioContext.createGain();
    const whisperLFO = audioContext.createOscillator();
    const whisperLFOGain = audioContext.createGain();
    
    whisper.type = 'sine';
    whisper.frequency.setValueAtTime(2200, audioContext.currentTime);
    whisperLFO.type = 'sine';
    whisperLFO.frequency.setValueAtTime(0.08, audioContext.currentTime);
    
    whisperLFOGain.gain.setValueAtTime(0.003, audioContext.currentTime);
    whisperGain.gain.setValueAtTime(0.005, audioContext.currentTime);
    
    whisperLFO.connect(whisperLFOGain);
    whisperLFOGain.connect(whisperGain.gain);
    whisper.connect(whisperGain);
    whisperGain.connect(audioContext.destination);
    
    whisper.start();
    whisperLFO.start();
    oscillators.push(whisper);
    oscillators.push(whisperLFO);
    gainNodes.push(whisperGain);
    gainNodes.push(whisperLFOGain);

    // Distant star shimmer (subtle sparkles)
    const shimmer = audioContext.createOscillator();
    const shimmerGain = audioContext.createGain();
    shimmer.type = 'sine';
    shimmer.frequency.setValueAtTime(1800, audioContext.currentTime);
    shimmerGain.gain.setValueAtTime(0, audioContext.currentTime);
    
    // Create random shimmer bursts
    function scheduleShimmer() {
        if (isAudioPlaying && audioContext) {
            const now = audioContext.currentTime;
            const nextShimmer = now + Math.random() * 12 + 6; // Random 6-18 seconds
            
            shimmerGain.gain.setValueAtTime(0, nextShimmer);
            shimmerGain.gain.linearRampToValueAtTime(0.006, nextShimmer + 0.5);
            shimmerGain.gain.linearRampToValueAtTime(0, nextShimmer + 3);
            
            setTimeout(scheduleShimmer, (Math.random() * 12 + 6) * 1000);
        }
    }
    scheduleShimmer();
    
    shimmer.connect(shimmerGain);
    shimmerGain.connect(audioContext.destination);
    shimmer.start();
    oscillators.push(shimmer);
    gainNodes.push(shimmerGain);

    // Slow breathing pulse
    const pulse = audioContext.createOscillator();
    const pulseGain = audioContext.createGain();
    const pulseLFO = audioContext.createOscillator();
    const lfoGain = audioContext.createGain();
    
    pulse.type = 'sine';
    pulse.frequency.setValueAtTime(110, audioContext.currentTime);
    pulseLFO.type = 'sine';
    pulseLFO.frequency.setValueAtTime(0.05, audioContext.currentTime); // Very slow pulse
    
    lfoGain.gain.setValueAtTime(0.012, audioContext.currentTime);
    pulseGain.gain.setValueAtTime(0.018, audioContext.currentTime);
    
    pulseLFO.connect(lfoGain);
    lfoGain.connect(pulseGain.gain);
    pulse.connect(pulseGain);
    pulseGain.connect(audioContext.destination);
    
    pulse.start();
    pulseLFO.start();
    oscillators.push(pulse);
    oscillators.push(pulseLFO);
    gainNodes.push(pulseGain);
    gainNodes.push(lfoGain);

    isAudioPlaying = true;
}

function stopSpaceAmbience() {
    oscillators.forEach(osc => {
        try {
            osc.stop();
        } catch (e) {
            // Oscillator already stopped
        }
    });
    gainNodes.forEach(gain => {
        try {
            gain.disconnect();
        } catch (e) {
            // Already disconnected
        }
    });
    oscillators = [];
    gainNodes = [];
    isAudioPlaying = false;
}

// Video intro handler
const videoIntro = document.getElementById('video-intro');
const mainContent = document.getElementById('main-content');

function startExperience() {
    videoIntro.classList.add('fade-out');
    setTimeout(() => {
        videoIntro.style.display = 'none';
        mainContent.classList.add('visible');
        // Auto-start space ambience
        createSpaceAmbience();
    }, 1000);
}

// Click or wait 4 seconds
videoIntro.addEventListener('click', startExperience);
setTimeout(startExperience, 4000);

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.25,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.content, .graph-wrapper').forEach(el => observer.observe(el));

// Draw magnitude graph
function drawGraph() {
    const canvas = document.getElementById('magnitudeGraph');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Set canvas size for retina displays
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    ctx.scale(2, 2);
    
    const width = rect.width;
    const height = rect.height;
    
    // Simulated data (magnitude over years)
    const data = [
        {year: 2015, mag: 0.5},
        {year: 2016, mag: 0.45},
        {year: 2017, mag: 0.5},
        {year: 2018, mag: 0.42},
        {year: 2019, mag: 1.772}, // The Great Dimming
        {year: 2020, mag: 0.48},
        {year: 2021, mag: 0.5},
        {year: 2022, mag: 0.45},
        {year: 2023, mag: 0.5},
        {year: 2024, mag: 0.47}
    ];
    
    const padding = 60;
    const graphWidth = width - padding * 2;
    const graphHeight = height - padding * 2;
    
    const minYear = Math.min(...data.map(d => d.year));
    const maxYear = Math.max(...data.map(d => d.year));
    const minMag = 0;
    const maxMag = 2;
    
    // Draw axes
    ctx.strokeStyle = '#444';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();
    
    // Draw grid
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
        const y = padding + (graphHeight * i / 4);
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // Labels
    ctx.fillStyle = '#888';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 4; i++) {
        const mag = maxMag - (maxMag - minMag) * i / 4;
        const y = padding + (graphHeight * i / 4);
        ctx.fillText(mag.toFixed(1), padding - 10, y + 4);
    }
    
    // Year labels
    ctx.textAlign = 'center';
    data.forEach((d, i) => {
        if (i % 2 === 0 || d.year === 2019) {
            const x = padding + (d.year - minYear) / (maxYear - minYear) * graphWidth;
            ctx.fillText(d.year, x, height - padding + 20);
        }
    });
    
    // Axis labels
    ctx.fillStyle = '#aaa';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Year', width / 2, height - 10);
    ctx.save();
    ctx.translate(15, height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Magnitude (dimmer →)', 0, 0);
    ctx.restore();
    
    // Draw line
    ctx.strokeStyle = '#ff6b35';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    data.forEach((d, i) => {
        const x = padding + (d.year - minYear) / (maxYear - minYear) * graphWidth;
        const y = padding + (d.mag - minMag) / (maxMag - minMag) * graphHeight;
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.stroke();
    
    // Draw points
    data.forEach((d, i) => {
        const x = padding + (d.year - minYear) / (maxYear - minYear) * graphWidth;
        const y = padding + (d.mag - minMag) / (maxMag - minMag) * graphHeight;
        
        ctx.fillStyle = d.year === 2019 ? '#ff6b35' : '#fff';
        ctx.beginPath();
        ctx.arc(x, y, d.year === 2019 ? 8 : 4, 0, Math.PI * 2);
        ctx.fill();
        
        // Highlight 2019
        if (d.year === 2019) {
            ctx.strokeStyle = '#ff6b35';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(x, y, 15, 0, Math.PI * 2);
            ctx.stroke();
        }
    });
}

// Wait for graph section to be visible
const graphObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            setTimeout(drawGraph, 500);
            graphObserver.unobserve(entry.target);
        }
    });
}, {threshold: 0.5});

const graphSection = document.getElementById('drop');
if (graphSection) {
    graphObserver.observe(graphSection);
}

// Redraw on resize
window.addEventListener('resize', () => {
    const canvas = document.getElementById('magnitudeGraph');
    if (canvas && canvas.offsetWidth > 0) {
        drawGraph();
    }
});

// Initialize
createStarfield();
