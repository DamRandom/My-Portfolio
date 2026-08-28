const projects = [
  {
    title: "Rose-Reverie",
    image: "/images/projects/rose-reverie.png",
    description:
      "Un sitio web moderno y profesional desarrollado para un salón de belleza, con el objetivo de mostrar servicios y ofrecer una experiencia intuitiva al usuario.",
    descriptionEn:
      "A modern and professional website developed for a beauty salon, aiming to showcase services and provide an intuitive user experience.",
    github: "https://github.com/DamRandom/Rose-Reverie",
    vercel: "https://daly-hair-style.vercel.app/",
    tags: [
      "beautysalon",
      "hairstudio",
      "frenchstyle",
      "brandidentity",
      "modernui",
    ],
    overlayLogo: "/images/projects/rose-reverie-logo.png",
    overlayBackground: "#182526",
  },

  {
    title: "Edward Barradas",
    image: "/images/projects/edward-barradas-studio.png",
    description:
      "Portafolio editorial para Edward Barradas, un espacio visual centrado en fotografía masculina, retrato y exploración de la estética homoerótica.",
    descriptionEn:
      "Editorial portfolio for Edward Barradas, a visual space focused on male photography, portraiture, and the exploration of homoerotic aesthetics.",
    github: "https://github.com/DamRandom/Edward-Barradas-Studio",
    vercel: "https://edward-barradas-studio.vercel.app/",
    tags: [
      "photography",
      "portrait",
      "editorialdesign",
      "visualarts",
      "nextjs",
    ],
    overlayLogo: "/images/projects/edward-barradas-logo.png",
    overlayBackground: "#F3F0E8",
  },
  {
    title: "Florytela",
    image: "/images/projects/florytela.png",
    description:
      "Sitio web editorial y elegante desarrollado para Florytela by Adriana Martínez, una marca de mandiles de autor en Lima que combina diseño personalizado, confección artesanal y funcionalidad profesional.",
    descriptionEn:
      "Elegant editorial website developed for Florytela by Adriana Martínez, a Lima-based designer apron brand combining custom design, craftsmanship, and professional functionality.",
    github: "https://github.com/DamRandom/Florytela",
    vercel: "https://florytela.vercel.app/",
    tags: [
      "aprons",
      "customdesign",
      "fashionbrand",
      "craftsmanship",
      "productdesign",
    ],
    overlayLogo: "/images/projects/florytela-logo.png",
    overlayBackground: "#F8F8F7",
  },
  {
    title: "LitHub",
    image: "/images/projects/lithub.png",
    description:
      "LitHub es una plataforma personal de gestión de libros que permite seguimiento de lectura, añadir libros y recibir recomendaciones.",
    descriptionEn:
      "LitHub is a personal book management platform that allows reading tracking, adding books, and receiving recommendations.",
    github: "https://github.com/DamRandom/LitHub",
    vercel: "https://lit-hub-peach.vercel.app/",
    tags: [
      "readingtracker",
      "bookdashboard",
      "digitallibrary",
      "epubreader",
      "personaltools",
    ],
    overlayLogo: "/images/projects/lithub-logo.png",
    overlayBackground: "#F4F5F7",
  },

  {
    title: "PowerHaus",
    image: "/images/projects/powerhaus.png",
    description:
      "PowerHaus es una plataforma de comercio electrónico moderna que ofrece electrodomésticos innovadores y de alta calidad.",
    descriptionEn:
      "PowerHaus is a modern e-commerce platform offering innovative and high-quality home appliances.",
    github: "https://github.com/DamRandom/PowerHaus",
    vercel: "https://power-haus.vercel.app/",
    tags: ["ecommerce", "homeappliances", "onlinestore", "retail", "modernui"],
    overlayLogo: "/images/projects/powerhaus-logo.png",
    overlayBackground: "#F9F8F5",
  },

  {
    title: "DB Hair Salon",
    image: "/images/projects/db.png",
    description:
      "Sitio web elegante y moderno desarrollado para DB Hair Salon, un salón premium en Tampa enfocado en cuidado capilar, coloración, styling y experiencias de belleza personalizadas.",
    descriptionEn:
      "Elegant and modern website developed for DB Hair Salon, a premium salon in Tampa focused on hair care, coloring, styling, and personalized beauty experiences.",

    github: "https://github.com/DamRandom/DB-HairSalon",
    vercel: "https://db-hair-salon.vercel.app",
    tags: ["hairsalon", "haircare", "haircolor", "balayage", "luxurybeauty"],
    overlayLogo: "/images/projects/db-logo.png",
    overlayBackground: "#3C3C3B",
  },
  {
    title: "Datalyze",
    image: "/images/projects/datalyze.png",
    description:
      "Interfaz web para un sistema predictivo que analiza y visualiza la composición del personal docente en la UCI.",
    descriptionEn:
      "Web interface for a predictive system that analyzes and visualizes faculty composition at UCI.",
    github: "https://github.com/DamRandom/Datalyze",
    vercel: "https://datalyze.vercel.app",
    tags: [
      "predictivemodels",
      "dataviz",
      "educationanalytics",
      "datainsights",
      "nextjs",
    ],
    overlayLogo: "/images/projects/datalyze-logo.jpg",
    overlayBackground: "#F8F9FA",
  },
  {
    title: "Yas-Service",
    image: "/images/projects/yas-services.png",
    description:
      "Landing page de servicios que presenta de forma clara envíos de remesas, entregas de paquetes y planificación de viajes.",
    descriptionEn:
      "Service landing page clearly presenting remittances, package deliveries and travel planning.",
    github: "https://github.com/DamRandom/Yas-Service",
    vercel: "https://yas-service.vercel.app",
    tags: [
      "remittances",
      "packagedelivery",
      "travelsupport",
      "nextjs",
      "serviceplatform",
    ],
    overlayLogo: "/images/projects/yas-services-logo.png",
    overlayBackground: "#0A0F12",
  },

  {
    title: "Mariner Group Home",
    image: "/images/projects/MGH-shot.png",
    description:
      "Landing page elegante y accesible para Mariner Group Home, un proveedor de servicios para el hogar y la comunidad en Florida.",
    descriptionEn:
      "Elegant and accessible landing page for Mariner Group Home, a home and community service provider in Florida.",
    github: "https://github.com/DamRandom/Mariner-Group-Home",
    vercel: "https://mariner-group-home.vercel.app",
    tags: [
      "communitycare",
      "accessibledesign",
      "uiux",
      "homeservices",
      "nextjs",
    ],
    overlayLogo: "/images/projects/MGH-logo.png",
    overlayBackground: "#F7F7F5",
  },

  {
    title: "Caring-Hearts",
    image: "/images/projects/caring-hearts.png",
    description:
      "Sitio web para un negocio que ofrece servicios de cuidado de la salud mental con un diseño calmado y profesional.",
    descriptionEn:
      "Website for a business offering mental health care services with a calm and professional design.",
    github: "https://github.com/DamRandom/Caring-Hearts",
    vercel: "https://caring-hearts.vercel.app",
    tags: ["mentalhealth", "therapyservices", "calmdesign", "minimalui"],
    overlayLogo: "/images/projects/caring-hearts-logo.png",
    overlayBackground: "#4A5443",
  },
];

export default projects;
