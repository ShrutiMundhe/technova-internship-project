// --- DATA ARRAYS ---
const servicesData = [
    { title: "Cloud Computing", desc: "Reliable infrastructure for modern apps." },
    { title: "App Development", desc: "iOS and Android native solutions." },
    { title: "AI Integration", desc: "Smart automation for your business workflow." },
    { title: "Cybersecurity", desc: "Advanced protection for your digital assets." },
    { title: "UI/UX Design", desc: "Beautiful, user-centric interface design." },
    { title: "Data Analytics", desc: "Actionable insights from your raw data." }
];

const processData = [
    { step: "01", title: "Discovery", desc: "We learn about your business goals and technical needs." },
    { step: "02", title: "Planning", desc: "Drafting the architecture, timeline, and project milestones." },
    { step: "03", title: "Development", desc: "Writing clean, scalable code following agile methodologies." },
    { step: "04", title: "Deployment", desc: "Rigorous testing and smooth launch to your live environment." }
];

const industryData = [
    "Healthcare", "Finance & Banking", "E-Commerce", "Education Tech", "Manufacturing", "Real Estate"
];

// Existing arrays...
const missionData = [
    { title: "Innovation", desc: "Always pushing the boundaries of what code can do." },
    { title: "Integrity", desc: "Transparent pricing and honest timelines, always." },
    { title: "Impact", desc: "Building software that creates real-world value." }
];

const statsData = [
    { number: "250+", label: "Projects Completed" },
    { number: "50+", label: "Expert Developers" },
    { number: "15", label: "Countries Served" }
];

const teamData = [
    { name: "Alice Johnson", role: "CEO & Founder", img: "https://ui-avatars.com/api/?name=Alice+Johnson&background=2563eb&color=fff&size=150" },
    { name: "David Chen", role: "CTO", img: "https://ui-avatars.com/api/?name=David+Chen&background=1e293b&color=fff&size=150" },
    { name: "Sarah Smith", role: "Lead Designer", img: "https://ui-avatars.com/api/?name=Sarah+Smith&background=2563eb&color=fff&size=150" }
];

const faqData = [
    { q: "What is your typical project timeline?", a: "Most standard web projects take 4-8 weeks, while complex enterprise software can take 3-6 months." },
    { q: "Do you offer post-launch support?", a: "Yes, we offer monthly maintenance packages to ensure your software stays updated and secure." }
];
const pricingData = [
    { tier: "Basic", price: "$99", features: ["1 Web Project", "Basic Support", "Standard Hosting", "Templates"], featured: false },
    { tier: "Pro", price: "$299", features: ["3 Web Projects", "Priority Support", "Cloud Hosting", "Custom Design"], featured: true },
    { tier: "Enterprise", price: "$899", features: ["Unlimited Projects", "24/7 Dedicated Support", "Dedicated Server", "AI Integration"], featured: false }
];
const extendedTeamData = [
    { name: "Michael Chang", role: "Frontend Developer", img: "https://ui-avatars.com/api/?name=Michael+Chang&background=f8fafc&color=333&size=150" },
    { name: "Emma Wilson", role: "Backend Engineer", img: "https://ui-avatars.com/api/?name=Emma+Wilson&background=f8fafc&color=333&size=150" },
    { name: "James Carter", role: "UI/UX Designer", img: "https://ui-avatars.com/api/?name=James+Carter&background=f8fafc&color=333&size=150" },
    { name: "Sophia Martinez", role: "Project Manager", img: "https://ui-avatars.com/api/?name=Sophia+Martinez&background=f8fafc&color=333&size=150" }
];
const generalFaqData = [
    { q: "What industries do you specialize in?", a: "We build custom solutions for Healthcare, Finance, E-Commerce, and Education." },
    { q: "How do we get started?", a: "You can reach out via our contact form, and we'll schedule a free discovery call." }
];

const billingFaqData = [
    { q: "What payment methods do you accept?", a: "We accept all major credit cards, PayPal, and bank transfers for enterprise plans." },
    { q: "Can I change my plan later on?", a: "Yes, you can upgrade or downgrade your plan at any time from your account dashboard." }
];

const techFaqData = [
    { q: "What tech stack do you use?", a: "We specialize in the MERN stack (MongoDB, Express, React, Node.js), Python, and AWS." },
    { q: "Are your applications secure?", a: "Absolutely. We follow industry best practices for cybersecurity and data encryption." }
];
const openRolesData = [
    { title: "Senior Frontend Developer", dept: "Engineering", location: "Remote", type: "Full-Time" },
    { title: "Cloud Solutions Architect", dept: "Infrastructure", location: "Austin, TX", type: "Full-Time" },
    { title: "UX/UI Designer", dept: "Design", location: "Hybrid", type: "Contract" },
    { title: "Digital Marketing Specialist", dept: "Marketing", location: "Remote", type: "Part-Time" }
];
const projectsData = [
    { title: "FinTech Dashboard", category: "web", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=60", desc: "A responsive analytics dashboard for a leading bank." },
    { title: "HealthTrack App", category: "app", img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=500&q=60", desc: "Native iOS/Android application for patient monitoring." },
    { title: "Global Cloud Migration", category: "cloud", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=500&q=60", desc: "Moving a legacy enterprise system to AWS." },
    { title: "E-Commerce Replatform", category: "web", img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=500&q=60", desc: "A high-conversion frontend built for a retail giant." }
];

const blogPostsData = [
    { 
        id: 1, 
        title: "The Future of AI in Software Development", 
        subtitle: "How AI is changing the way we build software.",
        author: "David Chen",
        date: "2024-07-28",
        category: "AI",
        tags: ["AI", "Development", "Future"],
        featured: true,
        related: [2, 3]
    },
    { 
        id: 2, 
        title: "A Deep Dive into Cloud-Native Technologies", 
        subtitle: "Exploring the benefits of cloud-native for your business.",
        author: "Alice Johnson",
        date: "2024-07-25",
        category: "Cloud",
        tags: ["Cloud", "DevOps"],
        featured: true,
        related: [1, 3]
    },
    { 
        id: 3, 
        title: "The Importance of User-Centric Design", 
        subtitle: "Why focusing on the user is key to a successful product.",
        author: "Sarah Smith",
        date: "2024-07-22",
        category: "Design",
        tags: ["UI/UX", "Design"],
        featured: false,
        related: [1, 2]
    }
];
const blogData = [
    { 
        title: "The Future of AI in Cloud Computing", 
        category: "Engineering", 
        date: "Oct 12, 2023", 
        author: "David Chen", 
        img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80", 
        excerpt: "How generative AI is changing the way we scale infrastructure and manage data centers globally.",
        featured: true 
    },
    { 
        title: "5 UI/UX Trends for 2024", 
        category: "Design", 
        date: "Oct 05, 2023", 
        author: "Sarah Smith", 
        img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=500&q=60", 
        excerpt: "Minimalism is out, bento grids are in. Here is what you need to know about modern interface design.",
        featured: false 
    },
    { 
        title: "Why We Switched to the MERN Stack", 
        category: "Engineering", 
        date: "Sep 28, 2023", 
        author: "Emma Wilson", 
        img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=500&q=60", 
        excerpt: "A deep dive into our engineering team's decision to standardize our tech stack.",
        featured: false 
    },
    { 
        title: "TechNova Named Top Workplace", 
        category: "Company News", 
        date: "Sep 15, 2023", 
        author: "Alice Johnson", 
        img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=500&q=60", 
        excerpt: "We are incredibly proud to announce that TechNova has been recognized by Tech Industry Weekly.",
        featured: false 
    }
];
const projectGalleryData = [
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80"
];

const projectResultsData = [
    { metric: "300%", label: "Increase in Load Speed" },
    { metric: "45%", label: "Boost in User Retention" },
    { metric: "0", label: "Security Breaches" }
];

const projectTestimonial = {
    quote: "TechNova didn't just build a dashboard; they revolutionized how our advisors interact with data. Their team's technical expertise and attention to UX was unmatched.",
    name: "Michael Scott",
    role: "VP of Digital Operations, GlobalBank"
};
const benefitsData = [
    { title: "99.9% Uptime", desc: "Enterprise-grade reliability ensuring your apps never go down." },
    { title: "Auto-Scaling", desc: "Automatically handle traffic spikes without manual intervention." },
    { title: "Data Encryption", desc: "Military-grade security protocols for all data at rest and in transit." }
];
// --- RENDER FUNCTIONS ---
function renderDynamicContent() {
    // 1. Home Page Services
    const servicesGrid = document.getElementById('services-grid');
    if (servicesGrid) {
        // Only show first 3 on home page
        servicesGrid.innerHTML = servicesData.slice(0, 3).map(s => `
            <div class="card">
                <h3>${s.title}</h3>
                <p>${s.desc}</p>
                <a href="service-details.html" style="color: var(--primary-color); text-decoration: none; font-weight: bold; display: inline-block; margin-top: 15px;">Learn More →</a>
            </div>
        `).join('');
    }

    // 2. Services Page (Full Grid)
    const servicesPageGrid = document.getElementById('services-page-grid');
    if (servicesPageGrid) {
        servicesPageGrid.innerHTML = servicesData.map(s => `
            <div class="card">
                <h3>${s.title}</h3>
                <p>${s.desc}</p>
                <a href="service-details.html" style="color: var(--primary-color); text-decoration: none; font-weight: bold; display: inline-block; margin-top: 15px;">Learn More →</a>
            </div>
        `).join('');
    }

    // 3. Services Page Process
    const processGrid = document.getElementById('process-grid');
    if (processGrid) {
        processGrid.innerHTML = processData.map(p => `<div class="process-card"><div class="process-step">${p.step}</div><h3>${p.title}</h3><p>${p.desc}</p></div>`).join('');
    }

    // 4. Services Page Industries
    const indContainer = document.getElementById('industry-container');
    if (indContainer) {
        indContainer.innerHTML = industryData.map(ind => `<span class="industry-tag">${ind}</span>`).join('');
    }

    // 5. About Page Mission
    const missionGrid = document.getElementById('mission-grid');
    if (missionGrid) {
        missionGrid.innerHTML = missionData.map(m => `<div class="card"><h3>${m.title}</h3><p>${m.desc}</p></div>`).join('');
    }

    // 6. About Page Stats
    const statsGrid = document.getElementById('stats-grid');
    if (statsGrid) {
        statsGrid.innerHTML = statsData.map(s => `<div class="stat-item"><h3>${s.number}</h3><p>${s.label}</p></div>`).join('');
    }

    // 7. About Page Team
    const teamGrid = document.getElementById('team-grid');
    if (teamGrid) {
        teamGrid.innerHTML = teamData.map(t => `<div class="team-card"><img src="${t.img}" alt="${t.name}"><h3>${t.name}</h3><p>${t.role}</p></div>`).join('');
    }
    // 8. Contact Page FAQ Snippet
    const faqGrid = document.getElementById('faq-snippet-grid');
    if (faqGrid) {
        faqGrid.innerHTML = faqData.map(f => `<div class="faq-card"><h4>${f.q}</h4><p>${f.a}</p></div>`).join('');
    }
    // 9. Pricing Page Grid
    const pricingGrid = document.getElementById('pricing-grid');
    if (pricingGrid) {
        pricingGrid.innerHTML = pricingData.map(p => `
            <div class="pricing-card ${p.featured ? 'featured' : ''}">
                ${p.featured ? '<div class="popular-badge">Most Popular</div>' : ''}
                <h3>${p.tier}</h3>
                <div class="price">${p.price}<span>/mo</span></div>
                <ul class="pricing-features">
                    ${p.features.map(f => `<li>✓ ${f}</li>`).join('')}
                </ul>
                <a href="contact.html" class="btn">Choose Plan</a>
            </div>
        `).join('');
    }
    // 10. Team Page - Extended Team Grid
    const extTeamGrid = document.getElementById('extended-team-grid');
    if (extTeamGrid) {
        extTeamGrid.innerHTML = extendedTeamData.map(t => `<div class="team-card"><img src="${t.img}" alt="${t.name}"><h3>${t.name}</h3><p>${t.role}</p></div>`).join('');
    }
    // 11. FAQ Page - General & Technical Grids
    const genFaqGrid = document.getElementById('general-faq-grid');
    if (genFaqGrid) {
        genFaqGrid.innerHTML = generalFaqData.map(f => `<div class="faq-card"><h4>${f.q}</h4><p>${f.a}</p></div>`).join('');
    }

    const billingFaqGrid = document.getElementById('billing-faq-grid');
    if (billingFaqGrid) {
        billingFaqGrid.innerHTML = billingFaqData.map(f => `<div class="faq-card"><h4>${f.q}</h4><p>${f.a}</p></div>`).join('');
    }

    const techFaqGrid = document.getElementById('tech-faq-grid');
    if (techFaqGrid) {
        techFaqGrid.innerHTML = techFaqData.map(f => `<div class="faq-card"><h4>${f.q}</h4><p>${f.a}</p></div>`).join('');
    }
    // 12. Careers Page - Open Roles List
    const rolesContainer = document.getElementById('open-roles-container');
    if (rolesContainer) {
        rolesContainer.innerHTML = openRolesData.map(role => `
            <div class="job-card">
                <div class="job-info">
                    <h3>${role.title}</h3>
                    <p>${role.dept}</p>
                    <div class="job-tags">
                        <span>📍 ${role.location}</span>
                        <span>💼 ${role.type}</span>
                    </div>
                </div>
                <a href="contact.html" class="btn">Apply Now</a>
            </div>
        `).join('');
    }
    // 13. Projects Page - Filterable Grid
    const projGrid = document.getElementById('projects-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    if (projGrid && filterBtns) {
        // Function to build HTML for projects
        const renderProjects = (filterType) => {
            projGrid.innerHTML = ''; // Clear grid
            
            const filtered = filterType === 'all' 
                ? projectsData 
                : projectsData.filter(p => p.category === filterType);

            projGrid.innerHTML = filtered.map(p => `
                <div class="project-card">
                    <img src="${p.img}" alt="${p.title}" class="project-img">
                    <div class="project-content">
                        <div class="project-category">${p.category}</div>
                        <h3 class="project-title">${p.title}</h3>
                        <p>${p.desc}</p>
                        <a href="project-details.html" class="project-link">Read Case Study →</a>
                    </div>
                </div>
            `).join('');
        };

        // Initial render (show all)
        renderProjects('all');

        // Add click events to buttons
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Remove active class from all, add to clicked
                filterBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                
                // Re-render based on data-filter attribute
                const filterValue = e.target.getAttribute('data-filter');
                renderProjects(filterValue);
            });
        });
    }

    // 14. Blog Page - Featured Post & Grid
    const featuredContainer = document.getElementById('featured-post-container');
    const blogGrid = document.getElementById('blog-grid');

    if (featuredContainer && blogGrid && typeof blogData !== 'undefined') {
        // Find the featured post
        const featuredPost = blogData.find(post => post.featured);
        if (featuredPost) {
            featuredContainer.innerHTML = `
                <div class="featured-post">
                    <img src="${featuredPost.img}" alt="${featuredPost.title}" class="featured-img">
                    <div class="featured-content">
                        <div class="blog-meta">${featuredPost.category} • ${featuredPost.date}</div>
                        <h2>${featuredPost.title}</h2>
                        <p style="margin: 15px 0; color: #64748b;">${featuredPost.excerpt}</p>
                        <a href="blog-article.html" class="btn" style="align-self: flex-start;">Read Article</a>
                    </div>
                </div>
            `;
        }

        // Filter out the featured post for the grid below it
        const regularPosts = blogData.filter(post => !post.featured);
        blogGrid.innerHTML = regularPosts.map(post => `
            <div class="blog-card">
                <img src="${post.img}" alt="${post.title}">
                <div class="blog-card-content">
                    <div class="blog-meta">${post.category} • ${post.date}</div>
                    <h3 class="blog-card-title">${post.title}</h3>
                    <p style="color: #64748b; margin-bottom: 15px;">${post.excerpt}</p>
                    <a href="blog-article.html" style="color: var(--primary-color); text-decoration: none; font-weight: bold;">Read More →</a>
                </div>
            </div>
        `).join('');
    }

    // 15. Blog Article Page - Related Posts
    const relatedPostsGrid = document.getElementById('related-posts-grid');
    if (relatedPostsGrid && typeof blogData !== 'undefined') {
        const related = blogData.slice(1, 4);
        
        relatedPostsGrid.innerHTML = related.map(post => `
            <div class="blog-card">
                <img src="${post.img}" alt="${post.title}" style="width:100%; height:200px; object-fit:cover;">
                <div class="blog-card-content">
                    <div class="blog-meta">${post.category}</div>
                    <h3 class="blog-card-title">${post.title}</h3>
                    <a href="blog-article.html" style="color: var(--primary-color); text-decoration: none; font-weight: bold;">Read Article →</a>
                </div>
            </div>
        `).join('');
    }
    // 16. Project Details Page - Gallery, Results, and Testimonial
    const galleryGrid = document.getElementById('project-gallery-grid');
    if (galleryGrid && typeof projectGalleryData !== 'undefined') {
        galleryGrid.innerHTML = projectGalleryData.map(imgSrc => `
            <img src="${imgSrc}" class="gallery-img" alt="Project Screenshot">
        `).join('');
    }

    const resultsGrid = document.getElementById('project-results-grid');
    if (resultsGrid && typeof projectResultsData !== 'undefined') {
        resultsGrid.innerHTML = projectResultsData.map(result => `
            <div class="stat-item">
                <h3 style="color: white; font-size: 3.5rem;">${result.metric}</h3>
                <p style="color: #cbd5e1;">${result.label}</p>
            </div>
        `).join('');
    }

    const testimonialContainer = document.getElementById('project-testimonial-container');
    if (testimonialContainer && typeof projectTestimonial !== 'undefined') {
        testimonialContainer.innerHTML = `
            <p class="client-quote">"${projectTestimonial.quote}"</p>
            <p class="client-name">${projectTestimonial.name}</p>
            <p style="color: #64748b;">${projectTestimonial.role}</p>
        `;
    }
    // 17. Service Details Page - Key Benefits
    const benefitsGrid = document.getElementById('benefits-grid');
    if (benefitsGrid && typeof benefitsData !== 'undefined') {
        benefitsGrid.innerHTML = benefitsData.map(b => `
            <div class="card" style="border-top: 4px solid var(--primary-color);">
                <h3>${b.title}</h3>
                <p style="color: #64748b; margin-top: 10px;">${b.desc}</p>
            </div>
        `).join('');
    }
}


// --- CHATBOT LOGIC ---
// --- CHATBOT LOGIC ---
function initChatbot() {
    const chatBtn = document.getElementById('chat-btn');
    const chatBox = document.getElementById('chat-box');
    const chatInput = document.getElementById('chat-input');
    const chatContent = document.getElementById('chat-content');

    if(!chatBtn) return; // safety check

    // 1. Inject Predefined Options via JS (Saves editing 13 HTML files!)
    const suggestionsHTML = `
        <div class="chat-suggestions" id="chat-suggestions">
            <button class="chat-chip">Services</button>
            <button class="chat-chip">Pricing</button>
            <button class="chat-chip">Contact</button>
        </div>
    `;
    // Insert the buttons right above the text input
    chatInput.insertAdjacentHTML('beforebegin', suggestionsHTML);

    // Toggle chat visibility
    chatBtn.addEventListener('click', () => chatBox.classList.toggle('hidden'));

    // 2. Centralized Reply Logic
    const processMessage = (userMessage) => {
        // Display user's message
        chatContent.innerHTML += `<p style="text-align: right; margin-bottom: 10px;"><strong>You:</strong> ${userMessage}</p>`;
        
        const inputVal = userMessage.toLowerCase();
        
        // Simulate a slight delay so it feels like a real bot typing
        setTimeout(() => {
            let reply = "I can connect you to our support team for more details.";
            
            // Expanded keyword logic
            if(inputVal.includes("hi") || inputVal.includes("hello")) reply = "Hi! How can TechNova help you today?";
            if(inputVal.includes("service")) reply = "We specialize in Cloud, Apps, and AI! Check out our Services page.";
            if(inputVal.includes("price") || inputVal.includes("pricing")) reply = "Our plans start at $99/month. Visit the Pricing page to learn more.";
            if(inputVal.includes("contact") || inputVal.includes("support")) reply = "You can reach us at hello@technova.com or call +1 (555) 123-4567.";

            // Display bot's reply
            chatContent.innerHTML += `<p style="color: #2563eb; margin-bottom: 10px;"><strong>Bot:</strong> ${reply}</p>`;
            
            // Auto-scroll to the bottom of the chat
            chatContent.scrollTop = chatContent.scrollHeight; 
        }, 600);
    };

    // 3. Handle Typed Text (Pressing Enter)
    chatInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter' && this.value.trim() !== "") {
            processMessage(this.value);
            this.value = ""; // Clear input field
        }
    });

    // 4. Handle Predefined Button Clicks
    const chips = document.querySelectorAll('.chat-chip');
    chips.forEach(chip => {
        chip.addEventListener('click', (e) => {
            processMessage(e.target.innerText);
        });
    });
}

// --- INITIALIZE EVERYTHING ---
document.addEventListener('DOMContentLoaded', () => {
    renderDynamicContent();
    initChatbot();
});