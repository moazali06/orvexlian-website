// data/servicesData.js

export const techStackData = {
 'programming-languages': {
    label: 'Programming Languages',
    frontEnd: ['Angular', 'REACT JS', 'NEXT JS'], // Front End tools
    backEnd: ['NODE JS', 'Django', 'FastAPI']    // Back End tools
  },
  'design-prototyping':{
    label:'Design & Prototyping',
    items:['Adobe Photoshop','Adobe Illustrator','Adobe Indesign','Figma']
  },
  'video-graphics':{
    label:'Video & Motion Graphics',
    items:['Adobe Premiere Pro','Adobe After Effects','ScreenFlow','Adobe Audition']
  },
  mobile: { label: "Mobile Application Framework", items: ["ReactNative", "Flutter"] },
  shopify: { label: "Shopify", items: ["Shopify Store Setup", "Liquid Templating", "Shopify Apps & Extensions"] },
  woocommerce: { label: "WooCommerce", items: ["WooCommerce Core", "WordPress CMS"] },
  ecommerce_custom: { label: "Custom Ecommerce", items: ["Next.js Commerce", "Headless CMS"] },
  marketing: { label: "Performance Marketing", items: ["Google Analytics", "Adobe Analytics"] },
  graphic: { label: "Graphic Designing", items: ["Adobe Photoshop", "Figma", "Adobe Premiere Pro"] },
database:{
  label:"Databases",
  items:["MySQL","SQLite","MongoDB","Redis"]
},
cloud:{
label:"Cloud Platforms",
items:["Amazon Web Services (AWS)","Google Cloud Platform (GCP)","Microsoft Azure","DigitalOcean"]
}
};

export const servicesData = {
  "software-development": {
    title: "Software Development",
    subtitle: "Custom Enterprise Solutions for Modern Businesses.",
    gradientColor: "#8b5cf6",
    techStackKeys: ["programming-languages", "mobile",'database','cloud'],
    
    // "How We Help Your Business" Section
    processGroups: [
      {
        items: [
          { title: "Discovery & Planning", description: "Understanding your idea, target audience, and goals." },
          { title: "Wireframing & UI/UX Design", description: "Creating intuitive layouts and visually appealing designs." }
        ]
      },
      {
        items: [
          { title: "App Development", description: "Building with the latest frameworks and clean, scalable code." },
          { title: "Testing & Quality Assurance", description: "Ensuring smooth performance, security, and error-free experience." }
        ]
      }
    ],

    // "What We Do" Section
    whatWeDo: {
      title: "What We Do",
      description: "Whether you need a consumer app, business tool, or enterprise platform, our team brings your vision to life with user-focused development and cutting-edge technology.",
      image: "/src/assets/img/software-development.webp", 
      stats: { value: "215+", label: "Satisfied Clients" }
    },

    // "Specialization" Section
    specializations: [
      {
        title: "Web Application Development",
        description: "Robust, responsive, and scalable web apps that deliver seamless user experiences.",
        features: ["Requirement Analysis & Research", "UX/UI Planning & Prototyping", "Scalable Web Architecture"]
      },
      {
        title: "Enterprise Solutions",
        description: "Complex systems built to handle high performance, data integration, and business automation.",
        features: ["Business Process Analysis", "High-Performance System Design", "Enterprise-Level Security"]
      },
      {
        title: "API & System Integration",
        description: "We connect platforms and streamline workflows through secure, efficient API integrations.",
        features: ["Integration Strategy & Planning", "Secure API Development", "Data Synchronization & Automation"]
      },
      {
        title: "Custom Software Development",
        description: "We create unique software solutions built around your specific business goals and processes.",
        features: ["Requirement-Driven Development", "Tailored System Architecture", "Long-Term Scalability Planning"]
      },
       {
        title: "Cloud Solutions & DevOps",
        description: "We design, deploy, and optimize cloud-based systems with automated workflows, ensuring scalability, security.",
        features: ["Cloud Architecture Design", "CI/CD & Deployment Automation", "Monitoring, Security & Optimization"]
      },
       {
        title: "SAAS Development",
        description: "We design and develop robust, cloud-based SaaS products that are secure, scalable, and built for long-term growth. From architecture planning to deployment, we help businesses launch and manage subscription-based platforms with confidence.",
        features: ["Scalable cloud-native architecture", "Secure data and user management", "Subscription & billing integration"]
      },
       {
        title: "MVP Development",
        description: "We help startups and businesses bring ideas to life by building functional, market-ready MVPs. Our approach focuses on speed, usability, and essential features to validate concepts and attract early users or investors.",
        features: ["Rapid development and deployment", "Core feature-focused implementation", "Early user and market validation"]
      },
       {
        title: "Software Consulting",
        description: "Our software consulting services guide you through every stage of your digital journey. We analyze your goals, recommend the right technologies, and help optimize performance, scalability, and cost efficiency.",
        features: ["Technical strategy and roadmap", "Architecture & tech-stack evaluation", "Cost, performance, and risk optimization"]
      }
    ],

    // "FAQ" Section
    faqs: [
      { 
        q: "What Software Development Services Does Tech Hyves Offer?", 
        a: "We design and build custom software for iOS, Android, and web, including UI/UX design, backend/API development, and testing." 
      },
      { 
        q: "How Long Does It Take To Develop A Custom App?", 
        a: "The timeline depends on complexity, but usually ranges from 3 to 6 months for a full-scale production-ready application." 
      },
      { 
        q: "Do you work with startups as well as established businesses?", 
        a: "Yes, we work with startups, SMEs, and enterprises, helping them build reliable, scalable, and future-ready software solutions." 
      },
      { 
        q: "Do you provide support after the software is launched?", 
        a: "Absolutely. We offer ongoing maintenance and support to ensure your software remains secure, updated, and performs optimally." 
      }
    ]
  },

  "ecommerce": {
    title: "Ecommerce Solutions",
    subtitle: "Build your online store with high-converting platforms.",
    gradientColor: "#8b5cf6",
    techStackKeys: ["shopify", "woocommerce", "ecommerce_custom"],
    
    processGroups: [
      {
        items: [
          { title: "Market Research", description: "Analyzing competitors and user behavior to optimize your sales funnel." },
          { title: "Store Strategy", description: "Defining conversion paths and high-performance product structures." }
        ]
      },
      {
        items: [
          { title: "Platform Setup", description: "Configuring robust Shopify or WooCommerce environments for scale." },
          { title: "Payment Integration", description: "Securing checkout experiences and local payment gateway automation." }
        ]
      },
      
    ],

    whatWeDo: {
      title: "What We Do",
      description: "From concept to launch, we build ecommerce platforms that users love and businesses rely on for high-volume sales and seamless management.",
      image: "/src/assets/img/Ecommerce.webp",
      stats: { value: "180+", label: "Stores Launched" }
    },

    specializations: [
      {
        title: "Shopify Development",
        description: "Custom Shopify stores optimized for speed, conversion, and brand identity.",
        features: ["Theme Customization", "Custom App Integration", "Speed & SEO Optimization"]
      },
      {
        title: "Headless Ecommerce",
        description: "Modern commerce using Next.js and headless APIs for lightning-fast performance.",
        features: ["API-first approach", "Omnichannel Selling", "Next.js Integration"]
      },
      {
        title: "Headless Ecommerce",
        description: "Modern commerce using Next.js and headless APIs for lightning-fast performance.",
        features: ["API-first approach", "Omnichannel Selling", "Next.js Integration"]
      }
    ],

    faqs: [
      { 
        q: "What mobile app development services does Rex offer?", 
        a: "We design and build custom mobile apps for iOS, Android, and cross-platform solutions, including UI/UX design, backend/API development, testing, and deployment." 
      },
      { 
        q: "Can my app be built for both Android and iOS?", 
        a: "Yes, we develop native apps for each platform as well as efficient cross-platform apps using technologies like Flutter or React Native." 
      },
      { 
        q: "How long does it take to develop a mobile app?", 
        a: "Project timelines vary based on app complexity and features, but after reviewing your requirements we provide a clear development schedule during the planning phase." 
      },
      { 
        q: "Do you provide support after the app is launched?", 
        a: "Absolutely. We offer post-launch support and maintenance to keep your app secure, up-to-date, and performing at its best." 
      }
    ]
  },
  "mobile-app-development": {
    title: "Mobile App Development",
    subtitle: "Powerful Mobile Apps that Inspire, Engage, and Convert.",
    techStackKeys: ["programming-languages","mobile", "database","cloud"],
    
    processGroups: [
      {
        items: [
          { title: "Discovery & Planning", description: "Understanding your idea, target audience, and goals." },
          { title: "Wireframing & UI/UX Design", description: "Creating intuitive layouts and visually appealing designs." }
        ]
      },
      {
        items: [
          { title: "App Development", description: "Building with the latest framBuilding clean, scalable code using industry-leading frameworks and technologies." },
          { title: "Testing & Quality Assurance", description: "Ensuring smooth performance, security, and error-free experience." }
        ]
      },
      
    ],

    whatWeDo: {
      title: "What We Do",
      description: "Whether you need a consumer app, business tool, e-commerce experience, or enterprise platform our team brings your vision to life with user-focused development and cutting-edge technology. From concept to launch, we build apps that users love and businesses rely on.",
      image: "/src/assets/img/Mobile-AppDevelopment.webp",
      stats: { value: "180+", label: "Stores Launched" }
    },

    specializations: [
      {
        title: "iOS App Development",
        description: "We build smooth, secure, and high-quality applications tailored for the entire Apple ecosystem.",
        features: ["iOS Ecosystem Research", "Apple UI/UX Guidelines", "App Store Readiness"]
      },
      {
        title: "Cross-Platform App Development",
        description: "Build once, deploy everywhere efficient and scalable solutions using Flutter or React Native.",
        features: ["Multi-Platform Strategy", "Shared Code Architecture", "Consistent Cross-Device Experience"]
      },
      {
        title: "UI/UX Design for Mobile",
        description: "We craft intuitive, attractive, and user-centric interfaces that enhance every touchpoint.",
        features: ["Mobile User Research", "Interaction & Usability Design", "Visual Design & Prototyping"]
      },
      {
        title: "API & Backend Development",
        description: "Secure, scalable backend systems that power your mobile app with real-time functionality.",
        features: ["API Architecture & Design", "Secure Backend Implementation", "Performance Optimization & Scaling"]
      }
    ],

    faqs: [
      { 
        q: "What mobile app development services does Rex offer?", 
        a: "We design and build custom mobile apps for iOS, Android, and cross-platform solutions, including UI/UX design, backend/API development, testing, and deployment." 
      },
      { 
        q: "Can my app be built for both Android and iOS?", 
        a: "Yes, we develop native apps for each platform as well as efficient cross-platform apps using technologies like Flutter or React Native." 
      },
      { 
        q: "How long does it take to develop a mobile app?", 
        a: "Project timelines vary based on app complexity and features, but after reviewing your requirements we provide a clear development schedule during the planning phase." 
      },
      { 
        q: "Do you provide support after the app is launched?", 
        a: "Absolutely. We offer post-launch support and maintenance to keep your app secure, up-to-date, and performing at its best." 
      }
    ]
  },
   "mobile-app-development": {
    title: "Mobile App Development",
    subtitle: "Powerful Mobile Apps that Inspire, Engage, and Convert.",
    techStackKeys: ["programming-languages","mobile", "database","cloud"],
    
    processGroups: [
      {
        items: [
          { title: "Discovery & Planning", description: "Understanding your idea, target audience, and goals." },
          { title: "Wireframing & UI/UX Design", description: "Creating intuitive layouts and visually appealing designs." }
        ]
      },
      {
        items: [
          { title: "App Development", description: "Building with the latest framBuilding clean, scalable code using industry-leading frameworks and technologies." },
          { title: "Testing & Quality Assurance", description: "Ensuring smooth performance, security, and error-free experience." }
        ]
      },
      
    ],

    whatWeDo: {
      title: "What We Do",
      description: "Whether you need a consumer app, business tool, e-commerce experience, or enterprise platform our team brings your vision to life with user-focused development and cutting-edge technology. From concept to launch, we build apps that users love and businesses rely on.",
      image: "/src/assets/img/Mobile-AppDevelopment.webp",
      stats: { value: "180+", label: "Stores Launched" }
    },

    specializations: [
      {
        title: "iOS App Development",
        description: "We build smooth, secure, and high-quality applications tailored for the entire Apple ecosystem.",
        features: ["iOS Ecosystem Research", "Apple UI/UX Guidelines", "App Store Readiness"]
      },
      {
        title: "Cross-Platform App Development",
        description: "Build once, deploy everywhere efficient and scalable solutions using Flutter or React Native.",
        features: ["Multi-Platform Strategy", "Shared Code Architecture", "Consistent Cross-Device Experience"]
      },
      {
        title: "UI/UX Design for Mobile",
        description: "We craft intuitive, attractive, and user-centric interfaces that enhance every touchpoint.",
        features: ["Mobile User Research", "Interaction & Usability Design", "Visual Design & Prototyping"]
      },
      {
        title: "API & Backend Development",
        description: "Secure, scalable backend systems that power your mobile app with real-time functionality.",
        features: ["API Architecture & Design", "Secure Backend Implementation", "Performance Optimization & Scaling"]
      }
    ],

    faqs: [
      { 
        q: "What mobile app development services does Rex offer?", 
        a: "We design and build custom mobile apps for iOS, Android, and cross-platform solutions, including UI/UX design, backend/API development, testing, and deployment." 
      },
      { 
        q: "Can my app be built for both Android and iOS?", 
        a: "Yes, we develop native apps for each platform as well as efficient cross-platform apps using technologies like Flutter or React Native." 
      },
      { 
        q: "How long does it take to develop a mobile app?", 
        a: "Project timelines vary based on app complexity and features, but after reviewing your requirements we provide a clear development schedule during the planning phase." 
      },
      { 
        q: "Do you provide support after the app is launched?", 
        a: "Absolutely. We offer post-launch support and maintenance to keep your app secure, up-to-date, and performing at its best." 
      }
    ]
  },
   "web-development": {
    title: "Web Development",
    subtitle: "High-Performance Websites that Convert and Scale.",
    techStackKeys: ["programming-languages","mobile", "database","cloud"],
    
    processGroups: [
      {
        items: [
          { title: "Discovery & Planning", description: "Understanding your idea, target audience, and goals." },
          { title: "Wireframing & UI/UX Design", description: "Creating intuitive layouts and visually appealing designs." }
        ]
      },
      {
        items: [
          { title: "Development phase", description: "Front-end + back-end coding using modern technologies." },
          { title: "Testing & Quality Assurance", description: "Bug fixing, performance checks, speed improvements, and security hardening." }
        ]
      },
      
    ],

    whatWeDo: {
      title: "What We Do",
      description: "Whether you need a corporate website, e-commerce store, portfolio, or custom web services, we combine design, technology, and strategy to create a powerful digital presence for your brand.",
      image: "/src/assets/img/Web-Development.webp",
      stats: { value: "180+", label: "Stores Launched" }
    },

    specializations: [
      {
        title: "Custom Website Development",
        description: "Tailor-made websites built around your brand, objectives, and long term scalability.",
        features: ["Client Requirement Analysis", "Custom UI/UX Planning", "Scalable Website Architecture"]
      },
      {
        title: "E-Commerce Development",
        description: "High-performing ecommerce solutions with seamless checkout, product management, and user-friendly interface.",
        features: ["Store Strategy & Planning", "Secure Payment Integration", "Conversion-Focused UX Design"]
      },
      {
        title: "Front-End Development",
        description: "Pixel-perfect, responsive, and interactive front-end experiences using modern frameworks.",
        features: ["Responsive UI Implementation", "Interactive User Experiences", "Performance & Accessibility Optimization"]
      },
      {
        title: "Back-End Development",
        description: "We craft intuitive, attractive, and user-centric interfaces that enhance every touchpoint.",
        features: ["API & System Architecture", "Database & Server Logic", "Security & Performance Optimization"]
      },
      {
        title: "CMS Development",
        description: "Easy-to-manage websites with full control over content and scalability.",
        features: ["CMS Platform Selection", "Custom Content Structures", "Maintenance & Improvement"]
      }
    ],

    faqs: [
      { 
        q: "What web development services does Rex offer?", 
        a: "Hyves provides full-stack web development including custom websites, e-commerce platforms, responsive design, CMS integration, and web applications tailored to your business needs." 
      },
      { 
        q: "Will my website work well on mobile devices?", 
        a: "Yes, all our websites are built to be responsive and mobile-friendly so they look great and function smoothly on phones, tablets, and desktops." 
      },
      { 
        q: "How long does it take to build a website?", 
        a: "The timeline depends on your project’s complexity and features — simple sites may take a few weeks, while larger custom solutions can take longer. Exact timing is provided after we review your requirements." 
      },
      { 
        q: "Can you optimize my website for search engines?", 
        a: "Absolutely. Along with development, we implement SEO-friendly practices to help improve your site’s visibility and ranking on search engines." 
      }
    ]
  },
  "b2b": {
    title: "B2B",
    subtitle: "Tech Hyves partners with B2B companies to design, develop, and market high-impact digital products that deliver measurable results.",
    
    processGroups: [
      {
        items: [
          { title: "Strategy-Led Execution", description: "We align technology and marketing with your business objectives so every decision drives impact." },
          { title: "Measurable Results", description: "Clear KPIs, transparent reporting, and performance-focused delivery across all digital channels." }
        ]
      },
      {
        items: [
          { title: "Scalable by Design", description: "From MVPs to enterprise platforms, we build solutions that grow with your business." },
          { title: "Built for Performance", description: "Every solution is optimized for speed, security, and reliability ensuring consistent results and long-term success." }
        ]
      },
      
    ],

    whatWeDo: {
      title: "Why Tech Hyves (B2B TRUST BLOCK)",
      description: "We work closely with founders, managers, and leadership teams to deliver reliable execution, predictable outcomes, and scalable growth.",
      image: "/src/assets/img/Mobiles.webp",
      stats: { value: "250+", label: "Satisfied Clients" }
    },

    specializations: [
      {
        title: "Business Requirement Analysis",
        description: "We deeply understand your business goals, processes, and challenges to design solutions that deliver real impact.",
        features: ["Business workflow assessment", "Stakeholder and process analysis", "Strategic planning and documentation"]
      },
      {
        title: "B2B UX/UI & Experience Design",
        description: "User-focused interfaces built for efficiency, clarity, and productivity across B2B platforms.",
        features: ["UX research and user journey mapping", "Wireframing and prototyping", "Conversion-focused interface design"]
      },
      {
        title: "Scalable B2B Architecture",
        description: "Robust system architecture designed to support complex operations, high traffic, and long-term scalability.",
        features: ["Modular and scalable system design", "Cloud-based infrastructure", "Performance optimization"]
      }
    ],
    faqs: [
      { 
        q: "How do you scope and price a B2B engagement?", 
        a: "We start with a discovery call to map out deliverables, integrations, timelines, and compliance requirements, then provide a transparent fixed-scope or milestone-based quote with no hidden fees." 
      },
      { 
        q: "How do you handle security, IP ownership, and NDAs?", 
        a: "We sign mutual NDAs before sharing architecture or business data, follow role-based access and encrypted environments during delivery, and transfer 100% of custom IP and source ownership upon agreed milestones." 
      },
      { 
        q: "Can you integrate with our existing enterprise stack and workflows?", 
        a: "Yes—we design around your current CRM, ERP, auth providers, APIs, and CI/CD pipelines so teams can adopt the solution without disrupting live operations." 
      },
      { 
        q: "What does post-launch support and SLA coverage look like?", 
        a: "Every engagement includes a post-launch stabilization window, followed by optional retainer plans covering monitoring, bug fixes, performance tuning, and priority response SLAs." 
      }
    ]
    
  },
  "graphic-designing": {
    title: "Graphic Desiging",
    subtitle: "We create impactful, visually compelling designs that communicate your brand message clearly and leave a lasting impression across all digital and print platforms.",
    techStackKeys: ["design-prototyping","video-graphics"],
    
    processGroups: [
      {
        items: [
          { title: "Research & Concept", description: "Understanding your brand vision, audience, and design objectives." },
          { title: "Creative Direction", description: "Defining visual style, color systems, typography, and layout direction." }
        ]
      },
      {
        items: [
          { title: "Design Execution", description: "Creating high-quality graphics using modern tools and design standards." },
          { title: "Review & Refinement", description: "Polishing designs through feedback to ensure clarity, consistency, and impact." }
        ]
      },
      
    ],

    whatWeDo: {
      title: "What We Do",
      description: "Our design team focuses on creativity, consistency, and brand alignment—ensuring every visual asset enhances recognition, engagement, and long-term brand value.",
      image: "/src/assets/img/Graphic-Designing.webp",
      stats: { value: "180+", label: "Stores Launched" }
    },

    specializations: [
      {
        title: "UI/UX",
        description: "User experience makes or breaks your digital brand. Rex is a leading UI/UX design company in Pakistan, offering professional UI/UX services as part of our graphic design services. We create intuitive, engaging, and mobile-friendly interfaces that enhance user experience and boost conversions.",
        features: ["User Experience Research", "Intuitive Interface Design", "Conversion-Focused Layouts"]
      },
      {
        title: "Branding",
        description: "Tech Hyves delivers strategic graphic design solutions that strengthen your brand presence. Our team crafts visually compelling designs that communicate your values with clarity and sophistication. From corporate identities to marketing collateral, we ensure your brand stands out.",
        features: ["Brand Identity Design", "Consistent Visual Language", "Strategic Brand Positioning"]
      },
      {
        title: "Animation",
        description: "Bring your ideas to life with REX Animation services. Our team creates engaging, high-quality animations tailored to your brand. From explainer videos to motion graphics, we make your story visually unforgettable.",
        features: ["Custom Motion Graphics", "Story-Driven Visuals", "Multi-Platform Animations"]
      },
      {
        title: "Social Media Design",
        description: "Hyves crafts visually striking social media designs that strengthen your brand presence. Our content drives engagement and ensures a consistent, professional look across all platforms. Platform-Optimized Content, Designs tailored for Instagram, LinkedIn, Facebook, and more.",
        features: ["Platform-Optimized Creatives", "Consistent Brand Aesthetics", "Engagement-Driven Visuals"]
      },
      {
        title: "Illustration",
        description: "Tech Hyves delivers custom illustrations that bring ideas and concepts to life with precision and creativity. Our illustrations enhance storytelling, marketing, and digital content with a distinctive, professional style.",
        features: ["Custom Illustration Design", "Visual Storytelling", "Multi-Use Creative Assets"]
      }
    ],

    faqs: [
      { 
        q: "What graphic design services does Hyves offer?", 
        a: "We create professional visual assets including logo design, branding, brochures, posters, social media graphics, banners, and more that help strengthen your brand’s visual identity." 
      },
      { 
        q: "Can I request revisions if I’m not satisfied with the initial design?", 
        a: "Yes, you can request changes and refinements during the design process to ensure the final result aligns with your vision and brand needs." 
      },
      { 
        q: "How long does a typical graphic design project take?", 
        a: "The timeline depends on the complexity and requirements of the design. Simple projects like social media graphics may take a few days, while complete branding packages or detailed print designs may take longer." 
      },
      { 
        q: "Will I receive source files and formats for print and digital use?", 
        a: "Yes, after the project is completed and finalized, we provide all necessary deliverables in print‑ready and digital formats such as PSD, AI, PDF, PNG, and JPG." 
      }
    ]
  },
   "staff-augmentation": {
    title: "Staff Augmentation",
    subtitle: "Enhance Your Team’s Expertise with Trusted Professionals",
    techStackKeys: ["programming-languages","mobile", "database","cloud"],
    
    processGroups: [
      {
        items: [
          { title: "Discovery", description: "We dive deep into your business goals, culture, and project specs. This allows us to craft a staffing strategy that aligns perfectly with your long-term objectives." },
          { title: "Precision Sourcing", description: "We tap into our elite talent pool to find your ideal match. From developers to consultants, we hand-pick and vet specialists who bring the exact skills your project demands." }
        ]
      },
      {
        items: [
          { title: "Seamless Onboarding", description: "We handle the heavy lifting of integration. Our team ensures every new resource is fully aligned with your culture, tools, and expectations from day one for immediate impact." },
          { title: "Proactive Management", description: "We don’t just “place and forget.” Through continuous feedback, performance coaching, and expert oversight, we ensure your project stays on track, on budget, and high quality." }
        ]
      },
      
    ],

    whatWeDo: {
      title: "What We Do",
      description: "We help businesses navigate evolving tech landscapes by providing high-caliber professionals for app and web development services and ecommerce solutions, who integrate seamlessly into your existing workflows and culture.",
      image: "/src/assets/img/staff-augmentation.webp",
      stats: { value: "180+", label: "Stores Launched" }
    },

    specializations: [
      {
        title: "Onshoring",
        description: "Work with professionals located within your region aligned time-zones, cultural synergy, immediate collaboration. Ideal when your project demands close integration and frequent, real-time communication.",
        features: ["Same or overlapping time zones", "Strong cultural and language alignment", "Real-time collaboration and faster feedback"]
      },
      {
        title: "Nearshoring",
        description: "Access talent in nearby regions: minimal time-zone difference, cost-effective, efficient communication. A balanced choice for businesses seeking strong collaboration without premium local rates.",
        features: ["Minimal time-zone difference", "Cost-effective compared to local hiring", "Smooth communication and collaboration"]
      },
      {
        title: "Offshoring",
        description: "Tap into global expertise for specialized skills or long-term scalable teams. Maximize cost efficiency while retaining high-quality deliverables and continuous productivity across time zones.",
        features: ["Access to global talent pool", "High cost efficiency for long-term scaling", "24/7 productivity across time zones"]
      },
      {
        title: "Flexible Engagement Models",
        description: "Choose from short-term, long-term, or project-based engagement models that adapt to your business needs. Scale your team up or down without the overhead of permanent hiring while maintaining full control over workflows and priorities.",
        features: ["Short-term or long-term hiring options", "Scale teams up or down as needed", "No long-term hiring commitments"]
      },
      {
        title: "Skilled & Vetted Talent",
        description: "Access pre-screened professionals with proven technical expertise and industry experience. Our rigorous vetting process ensures you get reliable, high-performing talent ready to contribute from day one.",
        features: ["Pre-screened developers and specialists", "Expertise across multiple technologies", "Ready-to-integrate professionals"]
      },
      {
        title: "Seamless Team Integration",
        description: "Our experts integrate smoothly into your existing team, tools, and processes. With aligned workflows and transparent communication, we ensure collaboration feels natural, efficient, and productive.",
        features: ["Fast onboarding with your in-house team", "Aligned workflows and processes", "Full transparency and control"]
      }
    ],
  },

};

export const aboutserviceData= [
  {
    "title": "Software Development",
    "desc": "We build scalable, secure, and high-performance software solutions tailored to business needs.",
    "points": ["Custom Software", "Enterprise Systems", "Scalable Architecture"]
  },
  {
    "title": "Web Development",
    "desc": "We design and develop modern, responsive, and SEO-friendly websites that deliver great user experience.",
    "points": ["Frontend Development", "Backend Development", "Full Stack Solutions"]
  },
  {
    "title": "Mobile App Development",
    "desc": "We create intuitive and high-performing mobile applications for Android and iOS with seamless user experience.",
    "points": ["Android Apps", "iOS Apps", "Cross Platform Apps"]
  },
  {
    "title": "Graphic Designing",
    "desc": "We craft visually appealing and creative designs that strengthen your brand identity.",
    "points": ["Brand Identity", "UI/UX Design", "Marketing Creatives"]
  },
  {
    "title": "Staff Augmentation",
    "desc": "We provide skilled developers and IT professionals to extend your in-house team efficiently.",
    "points": ["Dedicated Developers", "Remote Teams", "Project-Based Hiring"]
  },
  {
    "title": "Ecommerce Solutions",
    "desc": "We build powerful and scalable eCommerce platforms to help you sell online effectively.",
    "points": ["Online Stores", "Payment Integration", "Inventory Management"]
  }
]