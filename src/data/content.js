import educationImage from "../../Education.webp";
import hospitalityImage from "../../Toursism.webp";
import realEstateImage from "../../Real State.webp";
import textileImage from "../../Textile.webp";
import jewelleryImage from "../../Jwellwery.webp";
import solarImage from "../../Solar Power.webp";
import itImage from "../../IT.webp";
import pharmaceuticalImage from "../../Pharmacueticals.webp";
import foodImage from "../../Food.webp";

const contactPhone = "+91 9149104660";
const growthConsultationMessage = "Hello ARTHASS! I'd like to book a growth consultation. Please share the details.";
const growthConsultationHref = `https://wa.me/${contactPhone.replace(/\D/g, "")}?text=${encodeURIComponent(growthConsultationMessage)}`;

export const site = {
  name: "ARTHASS",
  descriptor: "Digital Growth & Creative",
  tagline: "Strategy. Production. Performance.",
  footerLine: "For a smarter, stronger digital presence.",
  primaryCta: { label: "Book a Growth Consultation", href: growthConsultationHref },
  social: {
    facebook: "https://www.facebook.com/share/1VNBVPMx3A/",
    instagram: "https://www.instagram.com/arthass.digital?exln=aHp3YmV4MXdjaHpn",
    linkedin: "https://www.linkedin.com/company/arthass/",
    youtube: "#", 
  },
  contact: {
    phone: contactPhone,
    additionalPhones: ["+91 96903 35557", "+91 84331 61393"],
    email: "contact@arthass.com",
    whatsapp: "", 
    serviceArea: "Mathura and Agra; remote projects considered where suitable.",
    hours: "", 
  },
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Industries We Support", href: "/industries/" },
  { label: "Clients", href: "/clients/" },
  { label: "Blog", href: "/blog/" },
  { label: "Resources", href: "/resources/" },
  { label: "Contact", href: "/contact/" },
];

export const approach = {
  eyebrow: "The ARTHASS approach",
  heading: "One connected system. Three growth engines.",
  whyChooseHeading: "Why Choose ARTHASS?",
  whyChoose: [
    "Creative & Innovative Thinking",
    "Customized Digital Solutions",
    "Quality-Driven Approach",
    "Modern Technology & Design",
    "Client-Focused Partnership",
    "Growth-Oriented Strategies",
  ],
  aboutSections: [
    {
      title: "What Makes Us Different?",
      text: "We bring creativity, technology, and business understanding together to deliver digital solutions that make a difference. Every project is an opportunity to create something meaningful, memorable, and impactful.",
    },
    {
      title: "Our Philosophy",
      text: "We believe great digital experiences begin with great ideas. Our philosophy is simple: understand the vision, create with purpose, and deliver with excellence. Every detail matters, and every brand deserves a unique identity.",
    },
    {
      title: "What We Believe In",
      text: "Creativity without limits, innovation without compromise, and quality in every detail. We believe in building meaningful relationships, embracing new possibilities, and creating work that delivers lasting value.",
    },
    {
      title: "Turning Ideas Into Impact",
      text: "Every great achievement starts with an idea. We transform concepts into creative identities, engaging websites, and powerful digital campaigns that help businesses move forward with confidence.",
    },
    {
      title: "Our Creative Approach",
      lead: "Listen. Understand. Imagine. Create. Deliver.",
      text: "We follow a thoughtful creative process that puts your goals first. From the initial concept to the final execution, we focus on details that make your brand stand out.",
    },
    {
      title: "A Partnership That Matters",
      text: "Your success is more than a project milestone for us. We believe in long-term partnerships built on trust, transparency, collaboration, and a shared commitment to achieving bigger goals.",
    },
  ],
  visionMissionEyebrow: "Where we are headed",
  vision: {
    icon: "eye",
    title: "Our Vision",
    text: "At ARTHASS, we aim to deliver premier web design, development, and digital marketing solutions that drive profitable online growth. We continuously improve our technology, innovation, customer service, and commitment to clients.",
  },
  mission: {
    icon: "target",
    title: "Our Mission",
    text: "To stay ahead in the evolving digital world by investing in skilled people, modern technologies, and improved processes. We strive to deliver excellent service and become a trusted growth partner for businesses.",
  },
  items: [
    {
      icon: "lightbulb",
      tone: "violet",
      title: "Strategy",
      text: "We start by understanding your business, audience, offer and growth challenge. The result is a clearer direction, focused priorities and a plan tied to meaningful business objectives.",
    },
    {
      icon: "play",
      tone: "red",
      title: "Production",
      text: "We turn strategy into communication people can see, understand and remember—from photography and video to social content, campaign creative and digital experiences.",
    },
    {
      icon: "chart",
      tone: "green",
      title: "Performance",
      text: "We help distribute the right message through suitable channels, measure what happens next and use the evidence to improve the work over time.",
    },
  ],
};

export const aboutIntro = {
  heading: "Creative ideas, built for growth",
  text: "ARTHASS brings planning, creative production and campaign delivery together to help businesses connect with the right audiences. From print and outdoor advertising to social media, search, paid campaigns and web development, we shape the right mix around your goals. Based in Mathura, we support businesses in Agra and nearby markets with reliable, joined-up marketing.",
};

export const aboutPageIntro = {
  heading: "Driven by Vision, Engineered for Market Leadership",
  text: "ARTHASS was founded to turn bold ideas into lasting digital impact. Meet the executive leaders behind our technology, strategy, and client growth results.",
  slogan: "Ideas That Inspire. Designs That Speak. Strategies That Deliver.",
  closing: "We don't just build digital solutions; we create experiences that leave a lasting impression.",
};

export const services = {
  heading: "Everything you need to grow digitally",
  sub: "Explore our complete range of strategy, development, advertising and creative services. Choose what you need, or let us connect the right mix around your goals.",
  heroEyebrow: "Our Services",
  heroHeading: "Services",
  heroText: "Utilize our services to enhance your comprehension and encourage intelligent interaction. Embrace the capabilities of technology to innovate and secure a competitive advantage, bringing tangible value to your business. Allow us to assist you in progressing towards and attaining your objectives.",
  heroCta: "Get Your Project",
  contentSections: [
    {
      title: "Our Work Process",
      text: "Every successful project begins with understanding your vision and business objectives. At ARTHASS, we follow a structured approach that includes understanding your requirements, planning the right strategy, designing and developing solutions, refining every detail, and delivering a polished final result. Our goal is to make every step smooth, transparent, and effective.",
    },
    {
      title: "Why Our Approach Matters",
      text: "We believe every business is unique and deserves a solution that reflects its individual goals. Instead of following a one-size-fits-all approach, we focus on understanding your challenges, identifying opportunities, and creating customized strategies that deliver meaningful value and support long-term business growth.",
    },
    {
      title: "What You Can Expect",
      text: "Working with ARTHASS means receiving personalized attention, creative thinking, reliable execution, and transparent communication. We focus on quality at every stage, use modern technologies, and ensure that every solution is aligned with your expectations, business requirements, and future goals.",
    },
    {
      title: "Our Commitment",
      text: "At ARTHASS, we are committed to building relationships based on trust, quality, and collaboration. We value every project and work with dedication to meet client expectations. Our focus goes beyond project delivery; we aim to provide dependable support, continuous improvement, and lasting value to every business we work with.",
    },
  ],
  items: [
    { icon: "camera", tone: "red", title: "Digital Marketing", text: "Nowadays digital marketing is one of the popular ways to boost or promote brands and products through the internet and other digital channels. Some businesses have a specific audience.", href: "#contact" },
    { icon: "globe", tone: "violet", title: "Websites & Landing Pages", text: "A clear digital destination that explains your offer and guides visitors to a useful next step.", href: "#contact" },
    { icon: "globe", tone: "green", title: "App Development", text: "Build mobile applications that make your services easier to access and use.", href: "#contact" },
    { icon: "chart", tone: "violet", title: "ERP", text: "We help you to manage your business activities by integrating your back and front office applications.", href: "#contact" },
    { icon: "share", tone: "violet", title: "Meta Ads", text: "Run audience-focused campaigns across Facebook and Instagram to build awareness and generate enquiries.", href: "#contact" },
    { icon: "megaphone", tone: "red", title: "Google Ads", text: "Reach people actively searching for your products or services with targeted Google campaigns.", href: "#contact" },
    { icon: "share", tone: "green", title: "Social Media Marketing", text: "Move from random posting to a purposeful content system with audience-led themes.", href: "#contact" },
    { icon: "compass", tone: "violet", title: "Growth Strategy", text: "Build a clearer plan for your marketing: audience, message, channel priorities and measurable objectives.", href: "#contact" },
    { icon: "megaphone", tone: "green", title: "Performance Marketing", text: "Plan, launch and improve paid campaigns with clear objectives and appropriate tracking.", href: "#contact" },
    { icon: "search", tone: "red", title: "SEO & Local Search", text: "Help relevant audiences find your business through technical foundations and useful content.", href: "#contact" },
    { icon: "funnel", tone: "violet", title: "Lead Generation", text: "Make enquiries easier to capture, route and review through forms, tracking and follow-up.", href: "#contact" },
    { icon: "play", tone: "green", title: "Video Production", text: "Create polished videos, reels and campaign content that bring your brand story to life.", href: "#contact" },
  ],
};

export const industries = {
  heading: "Industries We Support",
  sub: "We create focused strategy, production and digital growth capabilities for organisations across specialised industries.",
  heroEyebrow: "Tailored Sector Expertise",
  heroHeading: "Industries We Empower",
  heroText: "From B2B enterprise IT and telecommunications to EdTech LMS portals and high-scale E-Commerce, we tailor growth blueprints to your industry metrics.",
  introHeading: "Every Industry Has a Vision. We Give It a Digital Direction.",
  introText: "From ambitious startups to established enterprises, ARTHASS empowers businesses across industries with creative thinking, powerful technology, and result-driven digital solutions. We don't just understand businesses — we understand what it takes to make them stand out, scale faster, and lead with confidence.",
  introTagline: "Different Industries. Unique Challenges. One Creative Partner.",
  closingHeading: "Your Industry. Our Innovation. Your Growth.",
  closingText: "No matter where your business stands today, we're here to help you take it further.",
  cta: "Discuss a project",
  items: [
    { title: "Education Growth Marketing", tags: "Strategy | Creative | Digital", image: educationImage, tone: "violet" },
    { title: "Hospitality & Tourism", tags: "Strategy | Creative | Marketing", image: hospitalityImage, tone: "green" },
    { title: "Real Estate Marketing", tags: "Design | Development | Marketing", image: realEstateImage, tone: "red" },
    { title: "Textile", tags: "Design | Manufacturing | Innovation", image: textileImage, tone: "violet" },
    { title: "Jewellery", tags: "Design | Craftsmanship | Luxury", image: jewelleryImage, tone: "red" },
    { title: "Solar Power", tags: "Clean Energy | Sustainability | Green Future", image: solarImage, tone: "green" },
    { title: "IT", tags: "Software | Cloud | Digital Solutions", image: itImage, tone: "violet" },
    { title: "Pharmaceutical", tags: "Healthcare | Research | Better Life", image: pharmaceuticalImage, tone: "cyan" },
    { title: "Food", tags: "Nutrition | Quality | Healthy Living", image: foodImage, tone: "green" },
  ],
};

export const testimonials = [];

export const process = {
  heading: "How we work",
  sub: "A clear, collaborative process keeps the work focused—from understanding your goals to learning what to improve next.",
  steps: [
    { icon: "search", title: "Discover", text: "We learn about your organisation, audience, goals and current challenges." },
    { icon: "compass", title: "Plan", text: "Together, we agree priorities, messaging, channels, deliverables and success measures." },
    { icon: "camera", title: "Create", text: "We produce the content and digital assets shaped by the agreed plan." },
    { icon: "megaphone", title: "Launch", text: "We publish or activate approved work across the selected channels." },
    { icon: "chart", title: "Measure", text: "We review relevant performance signals and the quality of enquiries." },
    { icon: "trend", title: "Improve", text: "We use what we learn to refine the creative, targeting and next cycle." },
  ],
};

export const faqs = {
  heading: "Frequently Asked Questions",
  items: [
    { q: "What does ARTHASS do?", a: "ARTHASS connects marketing strategy, creative production and performance-led digital marketing. Depending on the agreed scope, this can include content, photo/video production, social media, SEO, paid campaigns, websites and enquiry workflows." },
    { q: "Can I combine multiple services?", a: "Yes. We can combine strategy, development, advertising and creative production into a connected plan, or work on a specific service based on your goals." },
    { q: "Does ARTHASS guarantee leads or admissions?", a: "No responsible marketing partner can guarantee admissions or sales independently of market conditions, institutional reputation, pricing, offer quality, follow-up and other factors. We focus on clear strategy, agreed deliverables, tracking and continuous improvement." },
    { q: "Where does ARTHASS operate?", a: "Our initial focus is Mathura and Agra, with expansion towards NCR when appropriate. Remote collaboration may be possible depending on the project scope." },
    { q: "How can we start?", a: "Use the enquiry form to share your organisation, location, objective and current challenge. We can then determine whether a consultation is the right next step." },
  ],
};

export const resources = {
  heading: "Resources",
  subheading: "Knowledge That Inspires. Insights That Drive Growth.",
  intro: "Explore fresh ideas, practical insights, creative inspiration, and digital strategies designed to help businesses make smarter decisions and stay ahead in an evolving digital world.",
  topics: [
    {
      title: "Digital Insights",
      text: "Discover valuable perspectives on digital transformation, online business growth, emerging technologies, and the latest industry developments.",
    },
    {
      title: "Marketing & Growth Guides",
      text: "Explore practical marketing strategies, advertising insights, lead generation techniques, and tips to build a stronger online presence.",
    },
    {
      title: "Design & Creative Inspiration",
      text: "Get inspired by modern design trends, brand identity ideas, creative campaigns, and visual storytelling.",
    },
    {
      title: "Technology & Innovation",
      text: "Stay informed about modern technologies, website development trends, AI innovations, automation, and digital solutions.",
    },
    {
      title: "Tips & Tutorials",
      text: "Learn through practical guides, step-by-step tutorials, and useful resources that simplify digital concepts.",
    },
    {
      title: "Industry Updates",
      text: "Keep up with changing digital trends, new opportunities, business developments, and innovations shaping the future.",
    },
  ],
  closingHeading: "Explore. Learn. Innovate. Grow.",
  closingText: "The digital world never stands still. Stay curious, explore new possibilities, and discover ideas that move your business forward.",
  signature: "ARTHASS – Your Gateway to Digital Knowledge.",
};

export const cta = {
  heading: "Ready to Take Your Digital Growth to the Next Level?",
  body: "Tell us what growth needs to look like for your business. Share your current challenge and the outcome you want to improve.",
  button: "Book a Growth Consultation",
};

export const contactForm = {
  heading: "Tell us what you want your marketing to achieve.",
  intro: "Share a little about your organisation, your current challenge and the outcome you want to improve. We will review the context and determine whether there is a sensible next step.",
  sectors: ["Education", "Hospitality & Tourism", "Real Estate", "Textile", "Jewellery", "Solar Power", "IT", "Pharmaceutical", "Food", "Other"],
  submit: "Send Enquiry",
  privacy: "Please share only information needed to understand your enquiry. Do not submit sensitive personal information or confidential records through this form.",
  draft: "Your email app should open with your enquiry. Review it and press Send there; the enquiry has not been sent yet.",
  error: "This form cannot send enquiries yet because a receiving email address has not been configured. No information was sent.",
};

export const footer = {
  quickLinks: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "/services/" },
    { label: "About", href: "/about/" },
    { label: "Blog", href: "/blog/" },
    { label: "Resources", href: "/resources/" },
    { label: "Industries We Support", href: "/industries/" },
    { label: "Clients", href: "/clients/" },
    { label: "Contact", href: "/contact/" },
  ],
  services: [
    "AI Image Creation",
    "AI Image and Video Generation",
    "App Development",
    "Creative Production",
    "Digital Marketing",
    "ERP",
    "GMB Profile",
    "Google Ads",
    "Growth Strategy",
    "Lead Generation",
    "Meta Ads",
    "Performance Marketing",
    "SEO & Local Search",
    "Social Media Marketing",
    "Video Production",
    "Websites & Landing Pages",
  ],
  education: {
    eyebrow: "For schools & colleges",
    heading: "Digital growth for educational institutions.",
    text: "Help families discover what makes your school or college special. From admissions campaigns and campus storytelling to websites and local visibility, we connect the right marketing work to your institution's goals.",
    links: ["Admissions campaigns", "School & college branding", "Campus photo & video", "Websites & local search"],
    cta: "Discuss your institution",
  },
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms & Conditions", href: "#" },
  ],
};
