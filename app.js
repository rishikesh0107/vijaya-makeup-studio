/* ==========================================================================
   Aura Muse JavaScript Logic
   ========================================================================== */

// 1. Course Details Data
const courseData = {
    bridal: {
        title: "Master Class in Bridal Makeup",
        subtitle: "Professional Certification Program",
        duration: "3 Months",
        level: "Pro Level",
        price: "$2,499",
        image: "assets/bridal_makeup_masterclass.png",
        description: "Become a highly sought-after bridal makeup specialist. This comprehensive course takes you from skincare essentials to advanced airbrushing techniques and traditional/modern bridal stylings.",
        syllabus: [
            "HD & Airbrush Makeup application techniques",
            "Traditional Bridal, Reception, and Cocktail looks",
            "Veil placement, hair styling, and accessory pinning",
            "Professional client consultation & contract creation",
            "Bridal photography lighting & final portfolio shoot"
        ]
    },
    editorial: {
        title: "Advanced Editorial & Fashion Styling",
        subtitle: "Master Level Certification",
        duration: "2 Months",
        level: "Master Level",
        price: "$1,899",
        image: "assets/runway_editorial_makeup.png",
        description: "Step into the fast-paced world of fashion shows, photography sets, and beauty campaigns. Learn how to work alongside directors, photographers, and stylists to create compelling visuals.",
        syllabus: [
            "Runway & fashion show backstage prep",
            "Monochromatic, creative, & high-contrast makeup",
            "Vintage decade-looks (1920s - 1990s)",
            "Lighting effects on textures, glitter, and pigment",
            "Directing professional photoshoots & portfolio building"
        ]
    },
    sfx: {
        title: "Special Effects & Prosthetics (SFX)",
        subtitle: "Advanced Technical Certification",
        duration: "4 Weeks",
        level: "Advanced",
        price: "$1,299",
        image: "assets/sfx_makeup_prosthetics.png",
        description: "Transform concepts into physical reality. This course covers chemical handling, moulding, painting, and applying prosthetics for film, television, and theatre.",
        syllabus: [
            "Moulding, sculpting, & casting prosthetics",
            "3D wound, burn, & scar fabrication",
            "Character aging & theatrical creature makeup design",
            "Silicon, latex, & gelatine application safety",
            "On-set movie makeup guidelines & script breakdown"
        ]
    },
    everyday: {
        title: "Everyday Glamour & Self-Styling",
        subtitle: "Beginner Certificate Program",
        duration: "2 Weeks",
        level: "Beginner",
        price: "$690",
        image: "assets/everyday_glamour_makeup.png",
        description: "Perfect for beauty enthusiasts. Learn to choose the right cosmetic formulas for your skin type, curate your makeup bag, and build flawless daytime and night-out looks.",
        syllabus: [
            "Advanced skincare prep & routine setting",
            "Daytime 'no-makeup' makeup look",
            "Evening classic smokey eye & red lip alignment",
            "Brush types, sanitization, & product shelf lives",
            "Face contouring, brow shaping, & lash application"
        ]
    }
};

// 2. Initial Student Reviews Data
const defaultReviews = [
    {
        name: "Samantha Bennett",
        course: "bridal",
        rating: 5,
        comment: "Aura Muse changed my life! The bridal masterclass taught me techniques I couldn't find in online tutorials. Within a month of graduating, I booked 6 weddings. The instructors are extremely supportive."
    },
    {
        name: "Chloe Chen",
        course: "editorial",
        rating: 5,
        comment: "Fascinating curriculum. We got to style real models in professional photo studios. The portfolio pictures they provided helped me secure backstage work at NYFW! Recommend 10/10."
    },
    {
        name: "Nadia Petrov",
        course: "sfx",
        rating: 4,
        comment: "Very intense but incredibly rewarding. Kenji Sato is a genius when it comes to mould design and painting silicon. The materials provided were top-notch. Highly recommended for aspiring film crew."
    },
    {
        name: "Grace Sterling",
        course: "bridal",
        rating: 5,
        comment: "Excellent support even after graduating. The business setup module was eye-opening. I learned how to manage pricing, draft client contracts, and run bridal marketing campaigns."
    }
];

// 3. Student Roadmap Data
const timelineData = {
    1: {
        badge: "Weeks 1 - 4",
        title: "Foundations & Face Mapping",
        desc: "Beginners build a strong theoretical foundation. We cover dermatological health, sanitation guidelines, tool selection, face shape mapping, and the core rules of color balancing and foundation matching.",
        bullets: [
            "Skin analysis & advanced sanitation practices",
            "Foundation matching across diverse skin tones",
            "Day-to-night transformation basics"
        ],
        image: "assets/makeup_studio_interior.png"
    },
    2: {
        badge: "Weeks 5 - 8",
        title: "Creative Labs & HD Application",
        desc: "Transition to high-definition makeup, highlighting, and contouring. Students delve deep into specialized eye applications, brow shaping, and product layers suited for high-resolution cameras and videography.",
        bullets: [
            "Airbrush machinery handling & smooth styling",
            "Advanced brow shaping and lash styling",
            "Bridal contouring & spotlight highlighting"
        ],
        image: "assets/bridal_makeup_masterclass.png"
    },
    3: {
        badge: "Weeks 9 - 10",
        title: "Live Runway Backstage Experience",
        desc: "Step into the spotlight. Students work under tight time limits, replicating real-world fashion show prep. You'll work alongside photographers to test how makeup translates under varying light temperatures.",
        bullets: [
            "Fashion runway timeline replication",
            "Studio flash vs. natural light adaptations",
            "Portfolio shoots with professional fashion models"
        ],
        image: "assets/runway_editorial_makeup.png"
    },
    4: {
        badge: "Weeks 11 - 12",
        title: "Graduation, Portfolio & Placements",
        desc: "The final stretch. Students compile their portfolios, present their graduation masterpieces, and participate in mock client interviews. Our placement team conducts recruitment sessions with leading brands.",
        bullets: [
            "Business registration & digital portfolio launch",
            "Graduation Showcase assessment",
            "Direct recruitment rounds with partner brands"
        ],
        image: "assets/everyday_glamour_makeup.png"
    }
};

// 4. Initialize elements and events
document.addEventListener("DOMContentLoaded", () => {
    // Header Scroll Styling
    const header = document.querySelector(".header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // Mobile Drawer Setup
    const menuBtn = document.querySelector(".mobile-nav-toggle");
    const closeBtn = document.querySelector(".close-drawer");
    const drawer = document.querySelector(".mobile-drawer");
    const drawerLinks = document.querySelectorAll(".drawer-link");

    menuBtn.addEventListener("click", () => drawer.classList.add("open"));
    closeBtn.addEventListener("click", () => drawer.classList.remove("open"));
    drawerLinks.forEach(link => {
        link.addEventListener("click", () => drawer.classList.remove("open"));
    });

    // FAQs Accordion
    const faqTriggers = document.querySelectorAll(".faq-trigger");
    faqTriggers.forEach(trigger => {
        trigger.addEventListener("click", () => {
            const parent = trigger.parentElement;
            const isActive = parent.classList.contains("active");
            
            // Close all items
            document.querySelectorAll(".faq-item").forEach(item => {
                item.classList.remove("active");
            });

            if (!isActive) {
                parent.classList.add("active");
            }
        });
    });

    // Student Journey Roadmap (Timeline)
    const timelineButtons = document.querySelectorAll(".timeline-tab-btn");
    timelineButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            timelineButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const phase = btn.getAttribute("data-phase");
            updateTimelineContent(phase);
        });
    });

    // Reviews Initialization
    initReviews();

    // Filters for reviews
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const filter = btn.getAttribute("data-filter");
            displayReviews(filter);
        });
    });

    // Submission Form of Reviews
    const reviewForm = document.getElementById("review-submission-form");
    reviewForm.addEventListener("submit", handleReviewSubmit);

    // Event Registration Form Submission
    const eventRegForm = document.getElementById("event-reg-form");
    eventRegForm.addEventListener("submit", handleEventRegistration);

    // Admission Inquiry Form Submission
    const inquiryForm = document.getElementById("inquiry-form");
    inquiryForm.addEventListener("submit", handleInquirySubmit);

    // Scroll Reveal Triggers
    initScrollReveal();

    // Numeric Counters Trigger
    initCounters();
});

// Update Timeline Content Panel
function updateTimelineContent(phase) {
    const data = timelineData[phase];
    const detailPanel = document.getElementById("timeline-detail-content");
    
    // Add transition fade-out
    detailPanel.style.opacity = "0";
    
    setTimeout(() => {
        let bulletsHTML = "";
        data.bullets.forEach(bullet => {
            bulletsHTML += `<li><i class="fa-solid fa-circle-check"></i> ${bullet}</li>`;
        });

        detailPanel.innerHTML = `
            <div class="timeline-text">
                <span class="badge-accent">${data.badge}</span>
                <h4>${data.title}</h4>
                <p>${data.desc}</p>
                <ul class="timeline-bullet-list">
                    ${bulletsHTML}
                </ul>
            </div>
            <div class="timeline-media">
                <img src="${data.image}" alt="${data.title}">
            </div>
        `;
        // Fade in back
        detailPanel.style.opacity = "1";
    }, 250);
}

// Course Detail Modal Actions
function openCourseModal(courseKey) {
    const course = courseData[courseKey];
    if (!course) return;

    const modal = document.getElementById("course-modal");
    const modalBody = document.getElementById("course-modal-body");

    let syllabusHTML = "";
    course.syllabus.forEach(item => {
        syllabusHTML += `<li><i class="fa-solid fa-circle-check"></i> ${item}</li>`;
    });

    modalBody.innerHTML = `
        <div class="course-detail-layout">
            <div class="course-detail-img-side">
                <img src="${course.image}" alt="${course.title}">
            </div>
            <div class="course-detail-info-side">
                <span class="badge-accent">${course.level}</span>
                <h3>${course.title}</h3>
                <span class="course-detail-subtitle">${course.subtitle}</span>
                
                <div class="course-detail-meta">
                    <span><i class="fa-regular fa-clock"></i> ${course.duration}</span>
                    <span><i class="fa-solid fa-tag"></i> ${course.price}</span>
                </div>
                
                <p>${course.description}</p>
                
                <h4>WHAT YOU WILL LEARN:</h4>
                <ul class="syllabus-list">
                    ${syllabusHTML}
                </ul>
                
                <a href="#admissions" class="btn btn-primary btn-block" style="margin-top: 30px;" onclick="selectCourseAndScroll('${courseKey}')">Inquire About This Course</a>
            </div>
        </div>
    `;

    modal.classList.add("active");
    document.body.style.overflow = "hidden"; // disable scroll
}

function closeCourseModal() {
    const modal = document.getElementById("course-modal");
    modal.classList.remove("active");
    document.body.style.overflow = ""; // enable scroll
}

// Helper to autofill course selection in admissions form and scroll down
function selectCourseAndScroll(courseKey) {
    closeCourseModal();
    const select = document.getElementById("inq-course");
    select.value = courseKey;
    
    // Smooth scroll delay to prevent modal closing interference
    setTimeout(() => {
        const admissionsSec = document.getElementById("admissions");
        admissionsSec.scrollIntoView({ behavior: "smooth" });
    }, 100);
}

// Reviews Manager
function initReviews() {
    // Check if reviews exist in localStorage, if not seed with default
    if (!localStorage.getItem("auramuse_reviews")) {
        localStorage.setItem("auramuse_reviews", JSON.stringify(defaultReviews));
    }
    displayReviews("all");
}

function displayReviews(filter) {
    const reviewsFeed = document.getElementById("reviews-feed");
    const reviews = JSON.parse(localStorage.getItem("auramuse_reviews")) || [];
    reviewsFeed.innerHTML = "";

    // Filter reviews
    const filteredReviews = filter === "all" 
        ? reviews 
        : reviews.filter(rev => rev.course === filter);

    if (filteredReviews.length === 0) {
        reviewsFeed.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--muted-rose); font-style: italic; padding: 40px 0;">No reviews available for this course category yet.</p>`;
        return;
    }

    filteredReviews.forEach(rev => {
        // Build star string
        let starsHTML = "";
        for (let i = 1; i <= 5; i++) {
            if (i <= rev.rating) {
                starsHTML += `<i class="fa-solid fa-star"></i>`;
            } else {
                starsHTML += `<i class="fa-regular fa-star"></i>`;
            }
        }

        const courseLabel = courseData[rev.course] ? courseData[rev.course].title : rev.course;

        const card = document.createElement("div");
        card.className = "review-card scroll-reveal revealed";
        card.innerHTML = `
            <div class="review-card-header">
                <div class="reviewer-meta">
                    <h4>${escapeHtml(rev.name)}</h4>
                    <span class="reviewer-course">${courseLabel}</span>
                </div>
                <div class="review-stars">
                    ${starsHTML}
                </div>
            </div>
            <p class="review-card-text">"${escapeHtml(rev.comment)}"</p>
        `;
        reviewsFeed.appendChild(card);
    });
}

function handleReviewSubmit(e) {
    e.preventDefault();
    const nameInput = document.getElementById("rev-name");
    const courseSelect = document.getElementById("rev-course");
    const ratingInput = document.querySelector('input[name="rating"]:checked');
    const commentInput = document.getElementById("rev-comment");

    if (!nameInput.value || !courseSelect.value || !ratingInput || !commentInput.value) {
        showToast("Please fill all review fields and provide a star rating.");
        return;
    }

    const newReview = {
        name: nameInput.value,
        course: courseSelect.value,
        rating: parseInt(ratingInput.value),
        comment: commentInput.value
    };

    // Retrieve, append, save
    const reviews = JSON.parse(localStorage.getItem("auramuse_reviews")) || [];
    reviews.unshift(newReview); // add to beginning
    localStorage.setItem("auramuse_reviews", JSON.stringify(reviews));

    // Reset Form
    e.target.reset();

    // Re-render
    const activeFilter = document.querySelector(".filter-btn.active").getAttribute("data-filter");
    displayReviews(activeFilter);

    showToast("Thank you! Your review has been added successfully.");
}

// 7. Event Booking Modals & Digital Ticket Generation
function openRegistrationModal(eventName, eventDate) {
    const modal = document.getElementById("event-modal");
    
    // Set variables
    document.getElementById("event-hidden-title").value = eventName;
    document.getElementById("event-hidden-date").value = eventDate;
    document.getElementById("event-subtitle-info").innerText = `Complete booking for: ${eventName} (${eventDate})`;
    
    // Toggle modal visibility
    document.getElementById("event-form-container").classList.remove("hidden");
    document.getElementById("event-ticket-container").classList.add("hidden");
    
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeRegistrationModal() {
    const modal = document.getElementById("event-modal");
    modal.classList.remove("active");
    document.body.style.overflow = "";
}

function handleEventRegistration(e) {
    e.preventDefault();
    const name = document.getElementById("reg-name").value;
    const email = document.getElementById("reg-email").value;
    const phone = document.getElementById("reg-phone").value;
    const eventTitle = document.getElementById("event-hidden-title").value;
    const eventDate = document.getElementById("event-hidden-date").value;

    if (!name || !email || !phone) {
        showToast("Please complete the registration form.");
        return;
    }

    // Generate ticket
    const regSerial = `AM-${Math.floor(1000 + Math.random() * 9000)}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    
    // Populate Ticket Display fields
    document.getElementById("ticket-event-name").innerText = eventTitle;
    document.getElementById("ticket-val-name").innerText = name;
    document.getElementById("ticket-val-date").innerText = eventDate;
    document.getElementById("ticket-serial").innerText = `#${regSerial}`;

    // Generate simulated barcode lines
    const barcodeDiv = document.getElementById("ticket-barcode");
    barcodeDiv.innerHTML = "";
    const lineCount = 28;
    for (let i = 0; i < lineCount; i++) {
        const span = document.createElement("span");
        // Randomize widths of barcode columns
        const width = [1, 2, 3, 4][Math.floor(Math.random() * 4)];
        span.style.width = `${width}px`;
        barcodeDiv.appendChild(span);
    }

    // Store in localStorage registrations list
    const userRegs = JSON.parse(localStorage.getItem("auramuse_registrations")) || [];
    userRegs.push({ name, email, phone, eventTitle, eventDate, ticketSerial: regSerial });
    localStorage.setItem("auramuse_registrations", JSON.stringify(userRegs));

    // Hide form, show ticket
    document.getElementById("event-form-container").classList.add("hidden");
    document.getElementById("event-ticket-container").classList.remove("hidden");

    // Reset Form
    e.target.reset();

    showToast("Registration confirmed! VIP Ticket generated.");
}

// 8. General Inquiry Form Actions
function handleInquirySubmit(e) {
    e.preventDefault();
    const name = document.getElementById("inq-name").value;
    const email = document.getElementById("inq-email").value;
    const phone = document.getElementById("inq-phone").value;
    const courseVal = document.getElementById("inq-course").value;

    if (!name || !email || !phone || !courseVal) return;

    // Simulate saving inquiry
    const inquiries = JSON.parse(localStorage.getItem("auramuse_inquiries")) || [];
    inquiries.push({ name, email, phone, course: courseVal, date: new Date().toISOString() });
    localStorage.setItem("auramuse_inquiries", JSON.stringify(inquiries));

    e.target.reset();
    showToast("Inquiry submitted successfully! An advisor will call you within 24 hours.");
}

// 9. Toast Notification System
function showToast(message) {
    const toast = document.getElementById("toast-notification");
    const msgSpan = document.getElementById("toast-message");
    
    msgSpan.innerText = message;
    toast.classList.add("active");

    setTimeout(() => {
        toast.classList.remove("active");
    }, 4000);
}

// 10. Scroll Reveal Animation Logic
function initScrollReveal() {
    const revealElements = document.querySelectorAll(".scroll-reveal");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => observer.observe(el));
}

// 11. Numeric Increment Counters Animation
function initCounters() {
    const counterBoxes = document.querySelectorAll(".counter-box");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const numSpan = entry.target.querySelector(".counter-num");
                const target = parseInt(entry.target.getAttribute("data-target"));
                animateNumber(numSpan, target);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3
    });

    counterBoxes.forEach(box => observer.observe(box));
}

function animateNumber(element, target) {
    let start = 0;
    const duration = 2000; // 2 seconds
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing out quadratic
        const easeProgress = progress * (2 - progress);
        const currentNum = Math.floor(easeProgress * target);
        
        element.innerText = currentNum;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.innerText = target;
        }
    }

    requestAnimationFrame(update);
}

// Helper: Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function(m) { return map[m]; });
}

// Close modal if clicked backdrop
window.addEventListener("click", (e) => {
    const courseModal = document.getElementById("course-modal");
    const eventModal = document.getElementById("event-modal");
    if (e.target === courseModal) {
        closeCourseModal();
    }
    if (e.target === eventModal) {
        closeRegistrationModal();
    }
});
