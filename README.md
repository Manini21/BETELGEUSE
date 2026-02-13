# Betelgeuse: The Dimming - Space Documentary Webpage

A cinematic, scroll-based web experience telling the story of Betelgeuse's historic 2019 dimming event.

## Files

- **index.html** - Main HTML structure
- **styles.css** - All styling and animations
- **script.js** - JavaScript for interactivity

## Setup Instructions

1. Place all files in the same folder:
   ```
   project-folder/
   ├── index.html
   ├── styles.css
   └── script.js
   ```

2. Open `index.html` in a web browser.

## Features

### Audio Experience
- **Enhanced procedurally generated space ambience** using Web Audio API
- Ultra-deep space rumble (30Hz sub-bass)
- Layered harmonic drones (55Hz, 82.5Hz) 
- Mysterious high-frequency whisper with slow modulation
- Random shimmer bursts every 6-18 seconds (distant stars)
- Slow breathing pulse (0.05Hz) - like the universe breathing
- Auto-starts when entering main experience
- Always ON - no toggle needed
- No external audio files needed - all sound generated in real-time

### Opening Sequence
- Animated supernova burst explosion
- Expanding shockwave rings
- Auto-starts after 4 seconds or click to begin
- Smooth fade transition to main content

### Sections
1. **Hero** - Glowing Betelgeuse star with dramatic text
2. **The Calm Before** - Context about the star's history
3. **The Drop** - Canvas-drawn graph showing the 2019 dimming
4. **The Question** - Dramatic questioning about supernova
5. **The Reveal** - Dust cloud explanation with highlighted insight
6. **Final Perspective** - Pulsating star with orbital rings and poetic ending
7. **Footer** - AAVSO data credit and GitHub link

### Visual Effects
- 300 twinkling background stars
- Smooth scroll animations triggered on view
- Gradient text effects
- Glass-morphism UI elements
- Radial gradient backgrounds for depth
- Animated canvas graph with highlighted 2019 event

### Responsive Design
- Fully responsive for mobile, tablet, and desktop
- Adjusted font sizes and spacing for smaller screens

## Customization

### Change Colors
In `styles.css`, search for these color codes:
- `#ff6b35` - Primary orange (Betelgeuse color)
- `#f7931e` - Secondary orange
- `#ffaa00` - Accent yellow-orange

### Adjust Timing
In `script.js`:
- Line 209: `setTimeout(startExperience, 4000);` - Change 4000 to adjust intro duration (in milliseconds)

### Modify Audio
In `script.js`, adjust the `createSpaceAmbience()` function:
- Change frequencies for different tones
- Adjust gain values for volume levels
- Modify LFO speeds for different pulsing effects

### Update Footer Links
In `index.html`, find the footer section and update:
- AAVSO link href
- GitHub link href
- Footer credit text

### Modify Text
Edit content directly in `index.html` - all text is clearly labeled by section.

## Browser Compatibility
- Chrome/Edge: Full support
- Firefox: Full support  
- Safari: Full support
- Mobile browsers: Full support

## Credits
- Data visualization based on AAVSO observations
- Audio design using Web Audio API
- Pure CSS animations for visual effects
