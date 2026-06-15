# 📱 Carousel Generator

A simple, elegant web app that generates Instagram-style text carousels based on user input. No login required, just enter a topic and get a beautiful 6-slide carousel!

## Features

✨ **Simple & Clean UI** - No distractions, just the carousel

🎨 **Beautiful Design** - Modern gradient backgrounds and smooth animations

📱 **Responsive** - Works on desktop, tablet, and mobile

⌨️ **Easy Navigation** - Previous/Next buttons and dot indicators

🤖 **Dummy AI Responses** - Pre-loaded content for popular topics (healthy breakfast, space facts, productivity tips, machine learning)

🏃 **No Backend Required** - Runs entirely in the browser

## Usage

1. Open `index.html` in your browser
2. Enter a topic (e.g., "healthy breakfast", "space facts", "productivity tips")
3. Click "Generate" or press Enter
4. Navigate through the 6 slides using Previous/Next buttons or dots
5. Click "Create New Carousel" to start over

## Supported Topics

The app includes pre-loaded content for:
- Healthy Breakfast Ideas
- Space Facts
- Productivity Tips
- Machine Learning

For any other topic, the app generates a generic carousel template.

## Files

- **index.html** - Main HTML structure
- **styles.css** - All styling and responsive design
- **script.js** - Carousel logic and content generation

## Customization

To add more topics:

1. Open `script.js`
2. Find the `dummyCarousels` object in the `generateCarouselContent` function
3. Add a new key with an array of 6 slide objects

Example:
```javascript
'your topic': [
    { title: 'Slide 1 Title', content: 'Slide 1 content...' },
    { title: 'Slide 2 Title', content: 'Slide 2 content...' },
    // ... 6 slides total
]
```

## Browser Support

Works on all modern browsers (Chrome, Firefox, Safari, Edge).

---

**Made with ❤️ - No dependencies, no frills, just carousels!**