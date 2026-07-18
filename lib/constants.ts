export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  badge?: string;
  whatsappMessage: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const BUSINESS_INFO = {
  name: "Maestra Samara",
  subtitle: "Guía Espiritual & Sanadora Ancestral",
  experienceYears: 48,
  tagline: "48 años guiando caminos hacia el amor, la prosperidad y la liberación espiritual.",
  location: "La Paz, Bolivia",
  modalities: "Consultas Online y Presenciales",
  phones: {
    primary: "+591 73071322",
    primaryRaw: "59173071322",
    secondary: "+591 73555747",
    secondaryRaw: "59173555747",
  },
  defaultWhatsAppMessage: "Hola Maestra Samara, deseo agendar una consulta espiritual. ¿Podría brindarme información?",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "cartas",
    title: "Lectura de Cartas",
    shortDesc: "Claridad sobre tu presente y futuro a través de la sabiduría de las cartas.",
    fullDesc: "Revelación profunda de las vibraciones en el amor, trabajo y salud. Encuentra las respuestas que necesitas para tomar decisiones sabias.",
    iconName: "Layers",
    badge: "Popular",
    whatsappMessage: "Hola Maestra Samara, deseo información sobre la consulta de Lectura de Cartas.",
  },
  {
    id: "tarot",
    title: "Lectura de Tarot",
    shortDesc: "Interpretación mística de los arcanos para orientar las encrucijadas de tu vida.",
    fullDesc: "Análisis espiritual completo del mapa de tu alma. Comprende el porqué de tus situaciones y el camino a seguir.",
    iconName: "Compass",
    badge: "Recomendado",
    whatsappMessage: "Hola Maestra Samara, me interesa agendar una sesión de Lectura de Tarot.",
  },
  {
    id: "velas",
    title: "Lectura de Velas",
    shortDesc: "Ceromancia ancestral para descifrar mensajes del fuego y la cera.",
    fullDesc: "Las velas revelan estados energéticos, intenciones de terceros y bloqueos. El fuego guía las soluciones a tus problemas.",
    iconName: "Flame",
    whatsappMessage: "Hola Maestra Samara, quiero solicitar una sesión de Lectura de Velas.",
  },
  {
    id: "coca",
    title: "Lectura de Coca",
    shortDesc: "Sabiduría milenaria andina para consultar con la sagrada Hoja de Coca.",
    fullDesc: "Ritual ancestral andino que conecta con las energías de la Pachamama y los Apus para diagnosticar tu destino y suerte.",
    iconName: "Leaf",
    badge: "Ancestral",
    whatsappMessage: "Hola Maestra Samara, deseo consultar a través de la Lectura de Coca.",
  },
  {
    id: "liberaciones",
    title: "Liberaciones Espirituales",
    shortDesc: "Limpieza profunda contra daños, envidias, mal de ojo y energías pesadas.",
    fullDesc: "Corta ataduras oscuras y purifica tu cuerpo y espíritu. Recupera la tranquilidad, paz y armonía en tu hogar.",
    iconName: "ShieldCheck",
    badge: "Alta Eficacia",
    whatsappMessage: "Hola Maestra Samara, necesito ayuda urgente con una Liberación Espiritual.",
  },
  {
    id: "amarres",
    title: "Amarres y Uniones de Amor",
    shortDesc: "Retorno del ser amado y fortalecimiento de parejas distanciadas.",
    fullDesc: "Trabajos de magia sagrada para avivar la llama de la pasión, recuperar al ser querido y proteger la fidelidad del hogar.",
    iconName: "HeartHandshake",
    badge: "Especialidad",
    whatsappMessage: "Hola Maestra Samara, me gustaría consultar por un trabajo de Amarre o Unión de Amor.",
  },
  {
    id: "pachamama",
    title: "Ofrendas a la Pachamama",
    shortDesc: "Rituales de agradecimiento y mesa ritual para la prosperidad y salud.",
    fullDesc: "Mesas blancas y de salud para honrar a la Madre Tierra, abrir caminos económicos, protección de negocios y prosperidad.",
    iconName: "Mountain",
    whatsappMessage: "Hola Maestra Samara, quisiera preparar una Ofrenda a la Pachamama para mi prosperidad.",
  },
  {
    id: "cerveza-huevo",
    title: "Lectura con Cerveza y Huevo",
    shortDesc: "Diagnóstico bioenergético para extraer malas vibraciones y sustos.",
    fullDesc: "Método de limpia tradicional para diagnosticar enfermedades espirituales, sustos, envidias y armonizar la energía vital.",
    iconName: "Sparkles",
    whatsappMessage: "Hola Maestra Samara, requiero una Lectura y Limpieza con Cerveza y Huevo.",
  },
];

export const STEPS = [
  {
    step: "01",
    title: "Escríbenos por WhatsApp",
    desc: "Selecciona el servicio que necesitas o escríbenos directamente para asesoría inicial inmediata.",
    iconName: "MessageCircle",
  },
  {
    step: "02",
    title: "Cuéntanos tu situación",
    desc: "En una conversación 100% confidencial y respetuosa, la Maestra evaluará tu caso específico.",
    iconName: "UserCheck",
  },
  {
    step: "03",
    title: "Recibe tu lectura o guía",
    desc: "Se realiza la lectura (Online por llamada/video o presencial en La Paz) y los trabajos requeridos.",
    iconName: "Sparkles",
  },
];

export const FAQS: FAQItem[] = [
  {
    question: "¿Las consultas online tienen la misma efectividad que las presenciales?",
    answer: "Absolutamente sí. El campo energético espiritual y la lectura cósmica no tienen barreras físicas. La Maestra Samara realiza la lectura conectándose con tu nombre completo y energía en tiempo real por llamada o video.",
  },
  {
    question: "¿Cómo puedo agendar una cita presencial en La Paz, Bolivia?",
    answer: "Escríbenos directamente a WhatsApp. Te indicaremos los horarios disponibles y la ubicación de nuestro espacio de consulta confidencial en La Paz.",
  },
  {
    question: "¿Mis datos y consultas son confidenciales?",
    answer: "Totalmente. Mantenemos el nivel más estricto de privacidad y secreto profesional. Nada de lo conversado o trabajado será compartido jamás.",
  },
  {
    question: "¿Cuáles son las opciones de pago para las consultas online?",
    answer: "Aceptamos transferencias bancarias locales en Bolivia (QR / banco), giros y medios de pago internacionales rápidos para consultantes del exterior.",
  },
];
