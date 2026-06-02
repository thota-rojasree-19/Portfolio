export const projects = [
  {
    id: 1,
    title: "Smart Connect",
    subtitle: "Real-Time Chat Application",
    description:
      "A full-featured real-time chat application built with MERN stack and Socket.IO. Supports private messaging, group chats, online status indicators, typing indicators, and media sharing.",
    longDescription:
      "Smart Connect is a production-grade real-time messaging platform. It features JWT-based authentication, real-time communication via WebSockets, responsive UI for all devices, and scalable MongoDB data models.",
    image: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=600&q=80",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "JWT", "Tailwind CSS"],
    category: "fullstack",
    github: "https://github.com/thota-rojasree-19/Smart-Connect",
    live: "https://smart-connect-gules.vercel.app",
    features: [
      "Real-time messaging with Socket.IO",
      "JWT Authentication & Authorization",
      "Private & Group Chats",
      "Online/Offline status",
      "Typing indicators",
      "Responsive design",
    ],
    status: "completed",
    year: "2024",
  },
  {
    id: 2,
    title: "Book Dine Hub",
    subtitle: "Restaurant Booking Platform",
    description:
      "A comprehensive restaurant discovery and table booking platform. Users can browse restaurants, view menus, make reservations, and manage bookings with a seamless UX.",
    longDescription:
      "Book Dine Hub combines restaurant discovery with real-time table reservation management. Features include search & filter, real-time availability, booking management dashboard, and review system.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "CSS3"],
    category: "fullstack",
    github: "https://github.com/thota-rojasree-19/Book-Dine-Hub",
    live: "https://book-dine-hub.vercel.app/",
    features: [
      "Restaurant search & filtering",
      "Real-time table availability",
      "Booking management system",
      "User reviews & ratings",
      "Admin dashboard",
      "Email confirmations",
    ],
    status: "completed",
    year: "2024",
  },
  {
    id: 3,
    title: "NeoKart",
    subtitle: "Modern E-Commerce Platform",
    description:
      "A feature-rich e-commerce platform with product catalog, cart management, secure checkout, order tracking, and admin panel for inventory management.",
    longDescription:
      "NeoKart is a full-stack e-commerce solution with React frontend and Node.js backend. Includes product management, cart & wishlist, payment gateway integration, and comprehensive admin controls.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "JavaScript"],
    category: "fullstack",
    github: "https://github.com/thota-rojasree-19/NeoKart",
    live: "https://neo-kart-one.vercel.app/",
    features: [
      "Product catalog with search & filter",
      "Shopping cart & wishlist",
      "Secure checkout flow",
      "Order tracking system",
      "Admin inventory panel",
      "Responsive mobile UI",
    ],
    status: "completed",
    year: "2024",
  },
  {
  id: 4,
  title: "HairSense",
  subtitle: "AI-Powered Hair Analysis Tool",
  description:
    "An intelligent hair care recommendation system that analyzes hair type, scalp condition, and lifestyle to suggest personalized hair care routines using AI.",
  longDescription:
    "HairSense uses machine learning and image analysis to detect hair type and scalp conditions. It provides personalized product recommendations, care routines, and diet tips powered by Generative AI.",
  image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",
  tech: ["React.js", "Python", "FastAPI", "Machine Learning", "Generative AI", "MongoDB"],
  category: "ai",
  github: "https://github.com/thota-rojasree-19/HairSense",   // ← Replace with your GitHub link
  live: "https://hair-sense-two.vercel.app/",     // ← Replace with live URL if deployed
  features: [
    "AI-based hair type detection",
    "Scalp condition analysis",
    "Personalized care routine generator",
    "Product recommendation engine",
    "Generative AI-powered suggestions",
    "Responsive mobile-first UI",
  ],
  status: "completed",
  year: "2024",
},

{
  id: 5,
  title: "Tweets Sentiment Analysis",
  subtitle: "NLP-Powered Social Media Analyzer",
  description:
    "A machine learning application that analyzes Twitter/X tweets to classify sentiment as positive, negative, or neutral using NLP techniques and deep learning models.",
  longDescription:
    "Tweets Sentiment Analysis leverages Natural Language Processing and ML models to process real-time or batch tweet data, visualize sentiment trends, and generate insightful analytics dashboards.",
  image: "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=600&q=80",
  tech: ["Python", "NLP", "Machine Learning", "React.js", "FastAPI", "Pandas"],
  category: "ai",
  github: "https://github.com/thota-rojasree-19/Tweets-Sentiment-Analysis",
  live: "#",
  features: [
    "Real-time tweet sentiment classification",
    "Positive / Negative / Neutral detection",
    "NLP preprocessing pipeline",
    "Interactive sentiment dashboard",
    "Batch tweet analysis support",
    "Visual charts & trend graphs",
  ],
  status: "completed",
  year: "2024",
},
{
  id: 6,
  title: "HireHive",
  subtitle: "Smart Recruitment Platform",
  description:
    "A full-stack recruitment platform connecting job seekers and recruiters with smart job matching, resume upload, application tracking, and recruiter dashboards.",
  longDescription:
    "HireHive streamlines the hiring process with an intelligent job board, candidate profile management, resume parsing, application status tracking, and real-time recruiter-candidate communication.",
  image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=80",
  tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT"],
  category: "fullstack",
  github: "https://github.com/thota-rojasree-19/HireHive",
  live: "#",
  features: [
    "Smart job matching algorithm",
    "Resume upload & parsing",
    "Application status tracking",
    "Recruiter & candidate dashboards",
    "JWT-based authentication",
    "Real-time notifications",
  ],
  status: "completed",
  year: "2025",
},
];

export const categories = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full Stack" },
  { id: "ai", label: "AI / GenAI" },
];