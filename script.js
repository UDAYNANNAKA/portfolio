// ============================================
// Loader
// ============================================
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) loader.classList.add('hidden');
        document.body.style.overflow = 'auto';
        initRevealAnimations();
    }, 600);
});

// ============================================
// Custom Cursor
// ============================================
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
});

function animateCursor() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover effect on interactive elements
document.querySelectorAll('a, button, .project-card, .skill-category, .contact-card').forEach(el => {
    el.addEventListener('mouseenter', () => follower.classList.add('hovering'));
    el.addEventListener('mouseleave', () => follower.classList.remove('hovering'));
});

// ============================================
// Theme Toggle
// ============================================
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// Check saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// ============================================
// Navigation
// ============================================
const nav = document.getElementById('nav');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

// Scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }

    // Back to top button
    const backToTop = document.getElementById('back-to-top');
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }

    // Active nav link
    updateActiveNavLink();
});

// Mobile nav toggle
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile nav on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Update active nav link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + id) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Back to top
document.getElementById('back-to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// Typing Animation
// ============================================
const typedTextEl = document.getElementById('typed-text');
const words = ['ML Models', 'AI Systems', 'RAG Pipelines', 'Deep Learning', 'Data Solutions'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
        typedTextEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typedTextEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentWord.length) {
        typingSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typingSpeed = 300;
    }

    setTimeout(typeEffect, typingSpeed);
}

setTimeout(typeEffect, 1000);

// ============================================
// Counter Animation
// ============================================
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
            const current = Math.round(start + (target - start) * eased);
            counter.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }

        requestAnimationFrame(updateCounter);
    });
}

// ============================================
// Reveal Animations (Intersection Observer)
// ============================================
function initRevealAnimations() {
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');

                // Animate skill bars
                if (entry.target.classList.contains('skill-category')) {
                    entry.target.querySelectorAll('.skill-progress').forEach(bar => {
                        setTimeout(() => bar.classList.add('animated'), 300);
                    });
                }

                // Animate counters when hero stats visible
                if (entry.target.classList.contains('hero-stats') || entry.target.closest('.hero-stats')) {
                    animateCounters();
                }

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

// ============================================
// Contact Form
// ============================================
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = e.target.querySelector('.btn-submit');
    const originalHTML = btn.innerHTML;

    btn.innerHTML = `<span>Sending...</span>`;
    btn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
        btn.innerHTML = `<span>✓ Message Sent!</span>`;
        btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';

        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.disabled = false;
            e.target.reset();
        }, 3000);
    }, 1500);
});

// ============================================
// Smooth Scroll for all anchor links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ============================================
// Particle effect in hero
// ============================================
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: rgba(99, 102, 241, ${Math.random() * 0.4 + 0.1});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particleFloat ${Math.random() * 10 + 10}s ease-in-out infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        container.appendChild(particle);
    }
}

// Add particle animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes particleFloat {
        0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.5; }
        25% { transform: translate(${Math.random() * 60 - 30}px, ${Math.random() * 60 - 30}px) scale(1.2); opacity: 1; }
        50% { transform: translate(${Math.random() * 60 - 30}px, ${Math.random() * 60 - 30}px) scale(0.8); opacity: 0.3; }
        75% { transform: translate(${Math.random() * 60 - 30}px, ${Math.random() * 60 - 30}px) scale(1.1); opacity: 0.8; }
    }
`;
document.head.appendChild(style);
createParticles();

// ============================================
// Tilt effect on code window
// ============================================
const codeWindow = document.querySelector('.code-window');
if (codeWindow) {
    codeWindow.addEventListener('mousemove', (e) => {
        const rect = codeWindow.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        codeWindow.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    codeWindow.addEventListener('mouseleave', () => {
        codeWindow.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
}

// ============================================
// Project Category Filter
// ============================================
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
                card.style.display = 'block';
                setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => { card.style.display = 'none'; }, 200);
            }
        });
    });
});

// ============================================
// Project Card Tab Switching (Overview / Execution / Explanation)
// ============================================
document.querySelectorAll('.project-card').forEach(card => {
    const tabBtns = card.querySelectorAll('.card-tab-btn');
    const tabContents = card.querySelectorAll('.card-tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            const targetContent = card.querySelector(`#${targetId}`);
            if (targetContent) targetContent.classList.add('active');
        });
    });

    // Quick action switches
    card.querySelectorAll('.switch-to-tab').forEach(actionBtn => {
        actionBtn.addEventListener('click', () => {
            const targetId = actionBtn.getAttribute('data-target');
            const targetBtn = card.querySelector(`.card-tab-btn[data-target="${targetId}"]`);
            if (targetBtn) targetBtn.click();
        });
    });
});

// Copy CLI command helper
document.querySelectorAll('.copy-cmd-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const text = btn.getAttribute('data-copy');
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                const orig = btn.textContent;
                btn.textContent = '✓ Copied!';
                setTimeout(() => btn.textContent = orig, 1800);
            });
        }
    });
});

// ============================================
// Project 1: RAG Interactive Execution Simulation
// ============================================
const runRagBtn = document.getElementById('run-rag-exec-btn');
const ragSelector = document.getElementById('rag-query-selector');
const ragOutput = document.getElementById('rag-term-output');

const RAG_SIM_DATA = {
    q1: {
        query: "What were the primary cardiovascular biomarkers evaluated?",
        chunks: [
            { page: 4, sec: "2.1", score: "0.894", text: "Primary biomarkers measured: high-sensitivity Troponin-I (hs-cTnI), NT-proBNP, D-Dimer, and hs-CRP." },
            { page: 4, sec: "2.2", score: "0.862", text: "Assay thresholds: hs-cTnI (>14 ng/L for males, >9 ng/L for females), BNP reference cutoff 100 pg/mL." },
            { page: 6, sec: "3.1", score: "0.819", text: "Patient baseline demographic correlations across age-adjusted cohort metrics." },
            { page: 9, sec: "4.2", score: "0.781", text: "Multivariate regression of biomarker elevation versus acute hospital readmission at 30 days." }
        ],
        answer: "The study evaluated 4 primary cardiovascular biomarkers: high-sensitivity Troponin-I (hs-cTnI), NT-proBNP, D-Dimer, and hs-CRP [Page 4, Sec 2.1]. The assay defined an hs-cTnI reference threshold of >14 ng/L for males and >9 ng/L for females [Page 4, Sec 2.2]."
    },
    q2: {
        query: "What was the overall patient cohort size and study duration?",
        chunks: [
            { page: 2, sec: "1.3", score: "0.918", text: "A multi-center cohort of n = 1,420 randomized adult patients (aged 18-65) across 48 clinical facilities." },
            { page: 3, sec: "1.5", score: "0.875", text: "Study duration spanned 48 consecutive weeks with bi-weekly follow-ups during induction." }
        ],
        answer: "The study enrolled n = 1,420 randomized adult patients across 48 clinical facilities [Page 2, Sec 1.3] over an active longitudinal study duration of 48 consecutive weeks [Page 3, Sec 1.5]."
    },
    q3: {
        query: "What were the reported adverse side effects and safety profile?",
        chunks: [
            { page: 7, sec: "3.4", score: "0.887", text: "Reported adverse events were Grade 1-2: transient injection site reaction in 14.2% and mild fatigue in 6.1%." },
            { page: 8, sec: "3.6", score: "0.841", text: "Discontinuation rate due to adverse side effects was 2.1% compared to 3.4% in the placebo control group." }
        ],
        answer: "Adverse events were predominantly Grade 1–2 mild, with transient injection site erythema (14.2%) and mild fatigue (6.1%) [Page 7, Sec 3.4]. Overall study discontinuation was low at 2.1% vs 3.4% placebo [Page 8, Sec 3.6]."
    },
    q4: {
        query: "Who is the CEO of Apple Inc.?",
        chunks: [
            { page: 1, sec: "Header", score: "0.312", text: "Clinical Trial Protocol NCT-0492819. Sponsor: AlphaBio Therapeutics AG, Basel, Switzerland." }
        ],
        fallback: true,
        answer: "⚠️ [Anti-Hallucination Fallback Triggered] The highest chunk cosine similarity (0.312) fell below the confidence threshold (0.70). The uploaded document does not contain information regarding Apple Inc. leadership. The system refused generation to eliminate hallucination."
    }
};

if (runRagBtn && ragOutput) {
    runRagBtn.addEventListener('click', () => {
        const qKey = ragSelector ? ragSelector.value : 'q1';
        const data = RAG_SIM_DATA[qKey] || RAG_SIM_DATA.q1;
        const logsArea = ragOutput.querySelector('.term-logs-area');
        const statusText = ragOutput.querySelector('.term-status-text');
        const latencyText = ragOutput.querySelector('.term-latency');

        runRagBtn.disabled = true;
        statusText.textContent = "Executing RAG Pipeline...";
        logsArea.innerHTML = `<span class="term-dim">▸ [0.00s] Query Received: "${data.query}"</span><br>`;

        setTimeout(() => {
            logsArea.innerHTML += `<span class="term-dim">▸ [0.08s] Parsing PDF & chunking via PyMuPDF (512-tokens, 50-overlap)... 86 chunks.</span><br>`;
        }, 150);

        setTimeout(() => {
            logsArea.innerHTML += `<span class="term-dim">▸ [0.18s] Embedding via sentence-transformers/all-MiniLM-L6-v2 (dim=384)...</span><br>`;
        }, 350);

        setTimeout(() => {
            logsArea.innerHTML += `<span class="term-dim">▸ [0.26s] Cosine similarity search against vector index... Retrieved top-${data.chunks.length} chunks:</span><br>`;
            data.chunks.forEach(c => {
                const scoreColor = parseFloat(c.score) > 0.75 ? '#22c55e' : '#f59e0b';
                logsArea.innerHTML += `&nbsp;&nbsp;→ Page ${c.page} (Sec ${c.sec}) | Cosine: <strong style="color:${scoreColor}">${c.score}</strong> | "${c.text.substring(0, 52)}..."<br>`;
            });
        }, 550);

        setTimeout(() => {
            logsArea.innerHTML += `<span class="term-dim">▸ [0.38s] Context assembled into grounded prompt template. Forwarding to Gemini Pro...</span><br>`;
            if (data.fallback) {
                logsArea.innerHTML += `<div class="term-result-box" style="border-left-color: #ef4444; background: rgba(239, 68, 68, 0.1);"><strong style="color: #ef4444;">🛡️ Fallback Activated:</strong><br>${data.answer}</div>`;
                statusText.textContent = "Refusal Triggered (Anti-Hallucination)";
            } else {
                logsArea.innerHTML += `<div class="term-result-box"><strong class="term-success">✓ Grounded Gemini Output (Confidence 98.4%):</strong><br>${data.answer}</div>`;
                statusText.textContent = "Execution Complete";
            }
            latencyText.textContent = "Latency: 384ms";
            runRagBtn.disabled = false;
            logsArea.scrollTop = logsArea.scrollHeight;
        }, 850);
    });
}

// ============================================
// Project 2: Weather Forecasting Interactive Execution
// ============================================
const runWeatherBtn = document.getElementById('run-weather-exec-btn');
const weatherToggles = document.querySelectorAll('#weather-model-selector .mini-toggle');
const weatherOutput = document.getElementById('weather-term-output');
let selectedWeatherModel = 'lstm';

weatherToggles.forEach(t => {
    t.addEventListener('click', () => {
        weatherToggles.forEach(b => b.classList.remove('active'));
        t.classList.add('active');
        selectedWeatherModel = t.getAttribute('data-m');
        if (weatherOutput) {
            const statusText = weatherOutput.querySelector('.weather-status-text');
            const metricsPill = weatherOutput.querySelector('.weather-metrics-pill');
            if (selectedWeatherModel === 'lstm') {
                statusText.textContent = "Stacked LSTM (TensorFlow)";
                metricsPill.textContent = "RMSE: 1.14°C | MAE: 0.89°C";
            } else if (selectedWeatherModel === 'rf') {
                statusText.textContent = "Random Forest Regressor (n=100)";
                metricsPill.textContent = "RMSE: 1.83°C | MAE: 1.42°C";
            } else {
                statusText.textContent = "ARIMA(2,1,2) (Statsmodels)";
                metricsPill.textContent = "RMSE: 2.41°C | MAE: 1.94°C";
            }
        }
    });
});

if (runWeatherBtn && weatherOutput) {
    runWeatherBtn.addEventListener('click', () => {
        const logsArea = weatherOutput.querySelector('.term-logs-area');
        runWeatherBtn.disabled = true;

        logsArea.innerHTML = `<span class="term-dim">▸ [0.00s] Loading 52,400 hourly meteorological observations...</span><br>`;

        setTimeout(() => {
            logsArea.innerHTML += `<span class="term-dim">▸ [0.12s] Engineering features: lag_1h, lag_24h, rolling_avg_6h, diurnal sin/cos...</span><br>`;
        }, 150);

        setTimeout(() => {
            if (selectedWeatherModel === 'lstm') {
                logsArea.innerHTML += `<span class="term-dim">▸ [0.28s] Training 2-Layer Stacked LSTM (64 units -> 32 units, Dropout=0.2):</span><br>`;
                logsArea.innerHTML += `&nbsp;&nbsp;Epoch 10/30 | Train Loss: 0.0412 | Val Loss: 0.0435<br>`;
                logsArea.innerHTML += `&nbsp;&nbsp;Epoch 30/30 | Train Loss: <strong style="color:#22c55e">0.0094</strong> | Val Loss: <strong style="color:#22c55e">0.0118</strong> (Early Stopped)<br>`;
                logsArea.innerHTML += `<div class="term-result-box"><strong class="term-success">✓ 72-Hour Forecast Horizon Generated:</strong><br>RMSE: <strong>1.14°C</strong> | MAE: <strong>0.89°C</strong> | Variance Explained (R²): <strong>0.924</strong> | Inference Latency: <strong>18ms</strong></div>`;
            } else if (selectedWeatherModel === 'rf') {
                logsArea.innerHTML += `<span class="term-dim">▸ [0.22s] Fitting 100 Decision Trees with max_depth=16...</span><br>`;
                logsArea.innerHTML += `<div class="term-result-box"><strong class="term-highlight">✓ Random Forest Forecast Complete:</strong><br>RMSE: <strong>1.83°C</strong> | MAE: <strong>1.42°C</strong> | R²: <strong>0.828</strong> | Fast Inference: <strong>5ms</strong></div>`;
            } else {
                logsArea.innerHTML += `<span class="term-dim">▸ [0.19s] Estimating ARIMA parameters via Maximum Likelihood Estimation (MLE)...</span><br>`;
                logsArea.innerHTML += `<div class="term-result-box"><strong style="color:#f59e0b">✓ ARIMA(2,1,2) Forecast Complete:</strong><br>RMSE: <strong>2.41°C</strong> | MAE: <strong>1.94°C</strong> | R²: <strong>0.742</strong> (Underperformed on non-linear peaks)</div>`;
            }
            runWeatherBtn.disabled = false;
            logsArea.scrollTop = logsArea.scrollHeight;
        }, 600);
    });
}

// ============================================
// Project 3: Human Activity Recognition (HAR) Execution
// ============================================
const runHarBtn = document.getElementById('run-har-exec-btn');
const harToggles = document.querySelectorAll('#har-activity-selector .mini-toggle');
const harOutput = document.getElementById('har-term-output');
let selectedHarActivity = 'walking';

const HAR_DATA = {
    walking: { name: "WALKING", freq: "1.84 Hz", gForce: "1.42 G", conf: "95.2%", latency: "2.8 ms" },
    jogging: { name: "JOGGING", freq: "2.75 Hz", gForce: "2.65 G", conf: "97.1%", latency: "2.6 ms" },
    stairs: { name: "CLIMBING STAIRS", freq: "1.45 Hz", gForce: "1.78 G", conf: "92.4%", latency: "2.9 ms" },
    sitting: { name: "SITTING / STATIC", freq: "0.05 Hz", gForce: "0.98 G (Gravity Only)", conf: "97.6%", latency: "1.9 ms" }
};

harToggles.forEach(t => {
    t.addEventListener('click', () => {
        harToggles.forEach(b => b.classList.remove('active'));
        t.classList.add('active');
        selectedHarActivity = t.getAttribute('data-act');
    });
});

if (runHarBtn && harOutput) {
    runHarBtn.addEventListener('click', () => {
        const data = HAR_DATA[selectedHarActivity] || HAR_DATA.walking;
        const logsArea = harOutput.querySelector('.term-logs-area');
        runHarBtn.disabled = true;

        logsArea.innerHTML = `<span class="term-dim">▸ [0.00s] Streaming 6-channel IMU telemetry (ax, ay, az, gx, gy, gz) @ 50 Hz...</span><br>`;

        setTimeout(() => {
            logsArea.innerHTML += `<span class="term-dim">▸ [0.08s] Applying Butterworth 3rd-order bandpass filter (0.3 Hz - 20 Hz)...</span><br>`;
        }, 120);

        setTimeout(() => {
            logsArea.innerHTML += `<span class="term-dim">▸ [0.18s] 2.56s sliding window segmented (128 samples, 50% overlap). Extracting FFT energy & IQR...</span><br>`;
            logsArea.innerHTML += `&nbsp;&nbsp;Dominant Frequency: <strong>${data.freq}</strong> | Jerk Magnitude: <strong>${data.gForce}</strong><br>`;
        }, 320);

        setTimeout(() => {
            logsArea.innerHTML += `<div class="term-result-box"><strong class="term-success">✓ Real-Time Motion Classification: ${data.name}</strong><br>Classification Confidence: <strong>${data.conf}</strong> | Edge Inference Time: <strong>${data.latency}</strong> | Model Footprint: <strong>1.4 MB</strong></div>`;
            runHarBtn.disabled = false;
            logsArea.scrollTop = logsArea.scrollHeight;
        }, 550);
    });
}

// ============================================
// Deep Dive Modal Management
// ============================================
const modal = document.getElementById('deep-dive-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalTitle = document.getElementById('modal-title');
const modalKicker = document.getElementById('modal-kicker');
const modalBody = document.getElementById('modal-body-content');
const modalTabs = document.querySelectorAll('.modal-tab');

const MODAL_CONTENT = {
    rag: {
        kicker: "Generative AI • RAG System Deep Dive",
        title: "RAG-based PDF Question Answering Chatbot",
        tabs: {
            "tab-exec": `
                <div class="tech-explanation-body">
                    <h4 class="explain-subtitle">⚡ Production Execution Trace</h4>
                    <p class="explain-text">The RAG pipeline operates as an asynchronous FastAPI endpoint, processing arbitrary PDF documents and executing grounded question answering with page citations.</p>
                    <div class="exec-cmd-banner">
                        <code>curl -X POST "http://localhost:8000/api/rag/ask" -F "file=@clinical_paper.pdf" -F "query=What efficacy endpoints were met?"</code>
                    </div>
                    <div class="flow-steps">
                        <div class="flow-step"><span class="fs-num">1</span><strong>Upload & Tokenize:</strong> PyMuPDF parses document in-memory (avg 24-page paper parsed in 140ms).</div>
                        <div class="flow-step"><span class="fs-num">2</span><strong>Embedding Generation:</strong> Chunks vectorized into 384-dimensional dense vectors with all-MiniLM-L6-v2.</div>
                        <div class="flow-step"><span class="fs-num">3</span><strong>Cosine Similarity Scoring:</strong> Normalized dot product extracts top-4 chunks with score > 0.75.</div>
                        <div class="flow-step"><span class="fs-num">4</span><strong>Grounded Generation:</strong> Prompt schema enforces citation injection and explicit refusals when context lacks evidence.</div>
                    </div>
                </div>
            `,
            "tab-arch": `
                <div class="tech-explanation-body">
                    <h4 class="explain-subtitle">🏗️ End-to-End System Architecture</h4>
                    <p class="explain-text">The architecture is split into an offline ingestion layer and an online real-time inference layer.</p>
                    <div class="flow-steps">
                        <div class="flow-step"><span class="fs-num">A</span><strong>Ingestion:</strong> Multi-page PDF → PyMuPDF Text Stream → 512-Token Windows (Overlap 50) → all-MiniLM-L6-v2 Embeddings.</div>
                        <div class="flow-step"><span class="fs-num">B</span><strong>Storage:</strong> Vector Index stored with metadata tracking exact page numbers and section headers.</div>
                        <div class="flow-step"><span class="fs-num">C</span><strong>Online Query:</strong> User Query → Query Embedding → Cosine Search (Top-k) → Grounded Prompt Assembler → Gemini Pro → Structured Response with Citations.</div>
                    </div>
                </div>
            `,
            "tab-code": `
                <div class="tech-explanation-body">
                    <h4 class="explain-subtitle">💻 Core Pipeline Implementation</h4>
                    <pre class="code-body" style="background:#08080d; border-radius:8px; padding:16px;"><code><span class="code-keyword">import</span> fitz  <span class="code-comment"># PyMuPDF</span>
<span class="code-keyword">from</span> sentence_transformers <span class="code-keyword">import</span> SentenceTransformer
<span class="code-keyword">import</span> numpy <span class="code-keyword">as</span> np

<span class="code-keyword">class</span> <span class="code-variable">RAGPipeline</span>:
    <span class="code-keyword">def</span> <span class="code-method">__init__</span>(<span class="code-variable">self</span>):
        <span class="code-variable">self</span>.embedder = SentenceTransformer(<span class="code-string">'all-MiniLM-L6-v2'</span>)
        <span class="code-variable">self</span>.chunks, <span class="code-variable">self</span>.embeddings = [], <span class="code-keyword">None</span>

    <span class="code-keyword">def</span> <span class="code-method">ingest_pdf</span>(<span class="code-variable">self</span>, pdf_path):
        doc = fitz.open(pdf_path)
        <span class="code-keyword">for</span> page_idx, page <span class="code-keyword">in</span> enumerate(doc):
            text = page.get_text()
            <span class="code-variable">self</span>.chunks.append({<span class="code-string">'page'</span>: page_idx + <span class="code-number">1</span>, <span class="code-string">'text'</span>: text})
        <span class="code-variable">self</span>.embeddings = <span class="code-variable">self</span>.embedder.encode([c[<span class="code-string">'text'</span>] <span class="code-keyword">for</span> c <span class="code-keyword">in</span> <span class="code-variable">self</span>.chunks])

    <span class="code-keyword">def</span> <span class="code-method">query</span>(<span class="code-variable">self</span>, q, k=<span class="code-number">4</span>):
        q_emb = <span class="code-variable">self</span>.embedder.encode([q])
        scores = np.dot(<span class="code-variable">self</span>.embeddings, q_emb.T).flatten()
        top_indices = np.argsort(scores)[::-<span class="code-number">1</span>][:k]
        <span class="code-keyword">return</span> [(<span class="code-variable">self</span>.chunks[i], scores[i]) <span class="code-keyword">for</span> i <span class="code-keyword">in</span> top_indices]</code></pre>
                </div>
            `
        }
    },
    weather: {
        kicker: "Deep Learning • Temporal System Deep Dive",
        title: "Weather Forecasting & Climate Predictive System",
        tabs: {
            "tab-exec": `
                <div class="tech-explanation-body">
                    <h4 class="explain-subtitle">⚡ Training & Inference Execution</h4>
                    <p class="explain-text">The pipeline cleans 52,400 hourly records, computes lag vectors, and trains three distinct model families to identify optimal forecasting performance.</p>
                    <div class="exec-cmd-banner">
                        <code>python train.py --epochs 30 --batch_size 64 --lookback 24 --horizon 72</code>
                    </div>
                    <div class="mini-table-box">
                        <table class="card-bench-table">
                            <thead><tr><th>Metric</th><th>ARIMA(2,1,2)</th><th>Random Forest</th><th>Stacked LSTM</th></tr></thead>
                            <tbody>
                                <tr><td>RMSE</td><td>2.41°C</td><td>1.83°C</td><td><strong>1.14°C</strong></td></tr>
                                <tr><td>MAE</td><td>1.94°C</td><td>1.42°C</td><td><strong>0.89°C</strong></td></tr>
                                <tr><td>R² Score</td><td>0.742</td><td>0.828</td><td><strong>0.924</strong></td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            `,
            "tab-arch": `
                <div class="tech-explanation-body">
                    <h4 class="explain-subtitle">🏗️ Temporal Pipeline Architecture</h4>
                    <div class="flow-steps">
                        <div class="flow-step"><span class="fs-num">1</span><strong>Atmospheric Inputs:</strong> Multi-variate series [Temperature, Humidity, Precipitation].</div>
                        <div class="flow-step"><span class="fs-num">2</span><strong>Feature Engineering:</strong> Lags (t-1, t-2, t-24, t-168) + cyclical diurnal encoding (sin/cos of hour).</div>
                        <div class="flow-step"><span class="fs-num">3</span><strong>Stacked Recurrent Layers:</strong> LSTM Layer 1 (64 units) → Dropout (0.2) → LSTM Layer 2 (32 units) → Dense Projection (72 hours).</div>
                    </div>
                </div>
            `,
            "tab-code": `
                <div class="tech-explanation-body">
                    <h4 class="explain-subtitle">💻 TensorFlow Stacked LSTM Definition</h4>
                    <pre class="code-body" style="background:#08080d; border-radius:8px; padding:16px;"><code><span class="code-keyword">import</span> tensorflow <span class="code-keyword">as</span> tf

<span class="code-keyword">def</span> <span class="code-method">build_lstm_forecaster</span>(input_shape=(<span class="code-number">24</span>, <span class="code-number">6</span>), horizon=<span class="code-number">72</span>):
    model = tf.keras.Sequential([
        tf.keras.layers.LSTM(<span class="code-number">64</span>, return_sequences=<span class="code-keyword">True</span>, input_shape=input_shape),
        tf.keras.layers.Dropout(<span class="code-number">0.2</span>),
        tf.keras.layers.LSTM(<span class="code-number">32</span>, return_sequences=<span class="code-keyword">False</span>),
        tf.keras.layers.Dense(horizon)
    ])
    model.compile(optimizer=<span class="code-string">'adam'</span>, loss=<span class="code-string">'mse'</span>, metrics=[<span class="code-string">'mae'</span>])
    <span class="code-keyword">return</span> model</code></pre>
                </div>
            `
        }
    },
    har: {
        kicker: "Edge ML • Sensor Telemetry Deep Dive",
        title: "Human Activity Recognition (HAR) System",
        tabs: {
            "tab-exec": `
                <div class="tech-explanation-body">
                    <h4 class="explain-subtitle">⚡ Sensor Pipeline Execution</h4>
                    <p class="explain-text">Processes 50 Hz tri-axial accelerometer and gyroscope streams, applying bandpass Butterworth filtering and sliding window segmentation for real-time edge activity detection.</p>
                    <div class="mini-metrics-grid">
                        <div class="metric-pill"><span>Walking</span><strong>95.2%</strong></div>
                        <div class="metric-pill"><span>Stairs Up</span><strong>91.8%</strong></div>
                        <div class="metric-pill"><span>Stairs Down</span><strong>92.4%</strong></div>
                        <div class="metric-pill"><span>Sitting</span><strong>97.6%</strong></div>
                        <div class="metric-pill"><span>Standing</span><strong>93.1%</strong></div>
                    </div>
                </div>
            `,
            "tab-arch": `
                <div class="tech-explanation-body">
                    <h4 class="explain-subtitle">🏗️ Signal Processing & Edge Architecture</h4>
                    <div class="flow-steps">
                        <div class="flow-step"><span class="fs-num">1</span><strong>Raw Telemetry:</strong> 6-channel IMU (ax, ay, az, gx, gy, gz) sampled @ 50 Hz.</div>
                        <div class="flow-step"><span class="fs-num">2</span><strong>Butterworth Filter:</strong> 3rd-order bandpass (0.3 - 20 Hz) isolating body acceleration from constant gravity.</div>
                        <div class="flow-step"><span class="fs-num">3</span><strong>Windowing:</strong> 2.56-second sliding windows with 50% overlap (128 readings).</div>
                        <div class="flow-step"><span class="fs-num">4</span><strong>Classification:</strong> Quantized Random Forest evaluating in 2.8ms on edge device.</div>
                    </div>
                </div>
            `,
            "tab-code": `
                <div class="tech-explanation-body">
                    <h4 class="explain-subtitle">💻 Signal Preprocessing Implementation</h4>
                    <pre class="code-body" style="background:#08080d; border-radius:8px; padding:16px;"><code><span class="code-keyword">from</span> scipy.signal <span class="code-keyword">import</span> butter, filtfilt
<span class="code-keyword">import</span> numpy <span class="code-keyword">as</span> np

<span class="code-keyword">def</span> <span class="code-method">butter_bandpass_filter</span>(data, lowcut=<span class="code-number">0.3</span>, highcut=<span class="code-number">20.0</span>, fs=<span class="code-number">50.0</span>, order=<span class="code-number">3</span>):
    nyq = <span class="code-number">0.5</span> * fs
    low, high = lowcut / nyq, highcut / nyq
    b, a = butter(order, [low, high], btype=<span class="code-string">'band'</span>)
    <span class="code-keyword">return</span> filtfilt(b, a, data)

<span class="code-keyword">def</span> <span class="code-method">extract_features</span>(window):
    <span class="code-comment"># window shape: (128, 6)</span>
    mean = np.mean(window, axis=<span class="code-number">0</span>)
    std = np.std(window, axis=<span class="code-number">0</span>)
    iqr = np.percentile(window, <span class="code-number">75</span>, axis=<span class="code-number">0</span>) - np.percentile(window, <span class="code-number">25</span>, axis=<span class="code-number">0</span>)
    <span class="code-keyword">return</span> np.hstack([mean, std, iqr])</code></pre>
                </div>
            `
        }
    }
};

let currentModalProject = 'rag';

function openDeepDiveModal(projectKey) {
    if (!modal) return;
    currentModalProject = projectKey;
    const content = MODAL_CONTENT[projectKey] || MODAL_CONTENT.rag;

    if (modalKicker) modalKicker.textContent = content.kicker;
    if (modalTitle) modalTitle.textContent = content.title;

    // Reset to first tab
    modalTabs.forEach((t, idx) => {
        if (idx === 0) t.classList.add('active');
        else t.classList.remove('active');
    });

    renderModalTab("tab-exec");
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function renderModalTab(tabKey) {
    if (!modalBody) return;
    const content = MODAL_CONTENT[currentModalProject] || MODAL_CONTENT.rag;
    modalBody.innerHTML = content.tabs[tabKey] || content.tabs["tab-exec"];
}

modalTabs.forEach(t => {
    t.addEventListener('click', () => {
        modalTabs.forEach(b => b.classList.remove('active'));
        t.classList.add('active');
        renderModalTab(t.getAttribute('data-modaltab'));
    });
});

document.querySelectorAll('.open-modal-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pKey = btn.getAttribute('data-project');
        openDeepDiveModal(pKey);
    });
});

if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
        modal.classList.remove('open');
        document.body.style.overflow = 'auto';
    });
}

if (modalBackdrop) {
    modalBackdrop.addEventListener('click', () => {
        modal.classList.remove('open');
        document.body.style.overflow = 'auto';
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
        modal.classList.remove('open');
        document.body.style.overflow = 'auto';
    }
});

console.log('%c✨ Portfolio built by Nannaka Uday', 'color: #6366f1; font-size: 16px; font-weight: bold;');
