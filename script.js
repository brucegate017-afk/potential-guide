let currentSlide = 0;
let slides = [];
let topic = '';

const topicInput = document.getElementById('topicInput');
const generateBtn = document.getElementById('generateBtn');
const carouselSection = document.getElementById('carouselSection');
const inputSection = document.querySelector('.input-section');
const currentSlideEl = document.getElementById('currentSlide');
const slideTitle = document.getElementById('slideTitle');
const slideBody = document.getElementById('slideBody');
const slideNumber = document.getElementById('slideNumber');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.querySelector('.dots-container');
const newCarouselBtn = document.getElementById('newCarouselBtn');
const downloadBtn = document.getElementById('downloadBtn');
const hiddenSlideContainer = document.getElementById('hiddenSlideContainer');

// Dummy content generator
function generateCarouselContent(topicName) {
    const dummyCarousels = {
        'healthy breakfast': [
            { title: '🥣 Start Your Day Right', content: 'A healthy breakfast gives you energy and improves focus. Skip sugary cereals and aim for protein and fiber.' },
            { title: '🍳 Protein Power', content: 'Eggs are a perfect breakfast choice. They\'re loaded with choline for brain health and keep you full for hours.' },
            { title: '🍌 Fruit & Grain Combo', content: 'Combine whole grains with fresh fruit. Oatmeal with berries provides sustained energy and antioxidants.' },
            { title: '🥒 Healthy Fats Matter', content: 'Avocado toast on whole wheat delivers healthy fats, fiber, and micronutrients for a balanced start.' },
            { title: '🥝 Smoothie Bowls', content: 'Blend yogurt, fruit, and spinach for a nutrient-dense bowl. Top with granola and seeds for crunch.' },
            { title: '⏰ Timing Tip', content: 'Eat breakfast within 2 hours of waking up. This kickstarts your metabolism and improves mental performance.' }
        ],
        'space facts': [
            { title: '🌌 The Universe', content: 'The observable universe is 93 billion light-years across. It\'s so vast that we\'ve only explored a tiny fraction.' },
            { title: '☀️ Our Sun', content: 'The Sun is 109 times wider than Earth. Every second, it converts 600 million tons of hydrogen into helium.' },
            { title: '🌍 Earth\'s Position', content: 'We\'re 93 million miles from the Sun. This distance is called an Astronomical Unit (AU).' },
            { title: '⭐ Stars & Light', content: 'Many stars we see are already dead. Their light traveled for years, showing us the past.' },
            { title: '🌙 The Moon', content: 'The Moon is slowly drifting away from Earth. It moves about 1.5 inches further each year.' },
            { title: '🚀 Space Exploration', content: 'Humans have walked on the Moon 6 times. Future missions aim to establish a base on Mars.' }
        ],
        'productivity tips': [
            { title: '⏱️ The Pomodoro Technique', content: 'Work in 25-minute focused sprints followed by 5-minute breaks. This keeps your mind fresh and prevents burnout.' },
            { title: '📋 Prioritize Your Tasks', content: 'Start each day by identifying your top 3 priorities. Tackle them during your peak energy hours.' },
            { title: '🌅 Early Bird Advantage', content: 'Waking up early gives you quiet time to plan and execute. Morning hours are typically more productive.' },
            { title: '📱 Minimize Distractions', content: 'Put your phone away during work sessions. Notifications disrupt focus and reduce productivity by up to 40%.' },
            { title: '🧠 Set SMART Goals', content: 'Make goals Specific, Measurable, Achievable, Relevant, and Time-bound for better focus and motivation.' },
            { title: '😴 Rest & Recharge', content: 'Quality sleep is crucial for productivity. Aim for 7-9 hours and maintain a consistent sleep schedule.' }
        ],
        'machine learning': [
            { title: '🤖 What is ML?', content: 'Machine Learning enables computers to learn patterns from data without being explicitly programmed.' },
            { title: '📊 Training Data', content: 'ML models need large datasets to learn. The quality and quantity of data determine model performance.' },
            { title: '🧠 Neural Networks', content: 'Inspired by the brain, neural networks consist of interconnected layers that process information hierarchically.' },
            { title: '📈 Supervised Learning', content: 'The model learns from labeled examples. Common uses: image recognition, spam detection, price prediction.' },
            { title: '🔍 Unsupervised Learning', content: 'Models find patterns in unlabeled data. Used for clustering, anomaly detection, and customer segmentation.' },
            { title: '🚀 Real-World Impact', content: 'ML powers recommendation systems, autonomous vehicles, medical diagnosis, and natural language processing.' }
        ]
    };

    // Match topic to carousel, with default
    const normalizedTopic = topicName.toLowerCase();
    for (const key in dummyCarousels) {
        if (normalizedTopic.includes(key)) {
            return dummyCarousels[key];
        }
    }

    // Default generic carousel if topic doesn't match
    return [
        { title: `📝 Slide 1: ${topicName}`, content: 'Welcome to your carousel about ' + topicName + '. Each slide contains interesting information to explore.' },
        { title: '📝 Slide 2: Key Insights', content: 'Discover important concepts and facts related to your chosen topic. Knowledge is power!' },
        { title: '📝 Slide 3: Deep Dive', content: 'Understanding the details helps you master the subject. Take time to absorb each point.' },
        { title: '📝 Slide 4: Practical Tips', content: 'Apply what you learn. Theory becomes valuable when you put it into practice.' },
        { title: '📝 Slide 5: Expert Perspective', content: 'Professionals in this field have spent years refining their knowledge and skills.' },
        { title: '📝 Slide 6: Next Steps', content: 'Keep learning and exploring. This carousel is just the beginning of your journey.' }
    ];
}

function displaySlide(index) {
    if (index < 0 || index >= slides.length) return;

    currentSlide = index;
    const slide = slides[index];

    slideTitle.textContent = slide.title;
    slideBody.textContent = slide.content;
    slideNumber.textContent = currentSlide + 1;

    // Update dot indicators
    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });

    // Update button states
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === slides.length - 1;
}

function showCarousel() {
    topic = topicInput.value.trim();
    if (!topic) {
        alert('Please enter a topic!');
        return;
    }

    slides = generateCarouselContent(topic);
    currentSlide = 0;

    // Hide input, show carousel
    inputSection.style.display = 'none';
    carouselSection.style.display = 'block';

    displaySlide(0);
}

function resetCarousel() {
    inputSection.style.display = 'block';
    carouselSection.style.display = 'none';
    topicInput.value = '';
    topicInput.focus();
}

async function downloadCarousel() {
    if (slides.length === 0) {
        alert('No carousel to download!');
        return;
    }

    downloadBtn.classList.add('loading');
    downloadBtn.textContent = '⏳ Generating images...';
    downloadBtn.disabled = true;

    try {
        // Create temporary container for rendering
        hiddenSlideContainer.innerHTML = '';
        hiddenSlideContainer.style.visibility = 'visible';
        hiddenSlideContainer.style.position = 'fixed';
        hiddenSlideContainer.style.left = '0';
        hiddenSlideContainer.style.top = '0';
        hiddenSlideContainer.style.zIndex = '99999';
        hiddenSlideContainer.style.width = '600px';
        hiddenSlideContainer.style.height = 'auto';
        hiddenSlideContainer.style.backgroundColor = 'transparent';

        // Render all slides in hidden container
        slides.forEach((slide, index) => {
            const slideDiv = document.createElement('div');
            slideDiv.className = 'hidden-slide';
            slideDiv.id = `hidden-slide-${index}`;
            slideDiv.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            slideDiv.style.borderRadius = '12px';
            slideDiv.style.padding = '40px';
            slideDiv.style.minHeight = '350px';
            slideDiv.style.display = 'flex';
            slideDiv.style.alignItems = 'center';
            slideDiv.style.justifyContent = 'center';
            slideDiv.style.color = 'white';
            slideDiv.style.width = '100%';
            slideDiv.style.marginBottom = '20px';
            slideDiv.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif';
            
            const contentDiv = document.createElement('div');
            contentDiv.className = 'hidden-slide-content';
            contentDiv.style.textAlign = 'center';
            contentDiv.style.width = '100%';
            
            const titleH2 = document.createElement('h2');
            titleH2.textContent = slide.title;
            titleH2.style.fontSize = '24px';
            titleH2.style.marginBottom = '16px';
            titleH2.style.lineHeight = '1.3';
            titleH2.style.fontWeight = '600';
            titleH2.style.color = 'white';
            titleH2.style.margin = '0 0 16px 0';
            
            const contentP = document.createElement('p');
            contentP.textContent = slide.content;
            contentP.style.fontSize = '16px';
            contentP.style.lineHeight = '1.6';
            contentP.style.color = 'white';
            contentP.style.margin = '0';
            contentP.style.opacity = '0.95';
            
            contentDiv.appendChild(titleH2);
            contentDiv.appendChild(contentP);
            slideDiv.appendChild(contentDiv);
            
            hiddenSlideContainer.appendChild(slideDiv);
        });

        // Convert each slide to PNG and download
        for (let i = 0; i < slides.length; i++) {
            const slideElement = document.getElementById(`hidden-slide-${i}`);
            
            // Ensure element is rendered
            await new Promise(resolve => setTimeout(resolve, 150));
            
            const canvas = await html2canvas(slideElement, {
                backgroundColor: '#ffffff',
                scale: 2,
                logging: false,
                useCORS: true,
                allowTaint: true,
                width: 600,
                height: 350,
                windowHeight: 350,
                windowWidth: 600,
                removeContainer: false
            });

            // Download the canvas as PNG
            const link = document.createElement('a');
            link.href = canvas.toDataURL('image/png');
            link.download = `slide-${i + 1}.png`;
            link.click();

            // Small delay between downloads
            await new Promise(resolve => setTimeout(resolve, 300));
        }

        // Hide the container again
        hiddenSlideContainer.style.visibility = 'hidden';
        hiddenSlideContainer.style.position = 'fixed';
        hiddenSlideContainer.style.left = '-9999px';
        hiddenSlideContainer.style.top = '-9999px';

        downloadBtn.classList.remove('loading');
        downloadBtn.textContent = '✅ Download Complete!';
        downloadBtn.disabled = false;

        // Reset button text after 2 seconds
        setTimeout(() => {
            downloadBtn.textContent = '⬇️ Download Carousel';
        }, 2000);
    } catch (error) {
        console.error('Error downloading carousel:', error);
        alert('Error downloading carousel. Please try again.');
        hiddenSlideContainer.style.visibility = 'hidden';
        hiddenSlideContainer.style.position = 'fixed';
        hiddenSlideContainer.style.left = '-9999px';
        hiddenSlideContainer.style.top = '-9999px';
        downloadBtn.classList.remove('loading');
        downloadBtn.textContent = '⬇️ Download Carousel';
        downloadBtn.disabled = false;
    }
}

// Event listeners
generateBtn.addEventListener('click', showCarousel);
topicInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') showCarousel();
});

prevBtn.addEventListener('click', () => displaySlide(currentSlide - 1));
nextBtn.addEventListener('click', () => displaySlide(currentSlide + 1));

document.querySelectorAll('.dot').forEach(dot => {
    dot.addEventListener('click', () => {
        displaySlide(parseInt(dot.getAttribute('data-slide')));
    });
});

newCarouselBtn.addEventListener('click', resetCarousel);
downloadBtn.addEventListener('click', downloadCarousel);

// Focus input on load
topicInput.focus();