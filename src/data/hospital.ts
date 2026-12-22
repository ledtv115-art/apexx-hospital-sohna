/**
 * CENTRAL HOSPITAL CONFIGURATION FILE
 * ---------------------------------------------------------------------------
 * All business details, editable departments, doctors, facilities, gallery
 * items, FAQs, and social links are managed from this single file.
 *
 * IMPORTANT:
 * - Set `confirmed: true` ONLY for departments, facilities, and doctors that
 *   have been officially verified by Apexx Hospital Sohna.
 * - Replace representative imagery inside `/public/images/representative/`
 *   with verified hospital photographs and set `isRepresentative: false`.
 */

export interface HospitalAddress {
  street: string;
  locality: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  full: string;
}

export interface DepartmentItem {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  overview: string;
  icon:
    | "stethoscope"
    | "scissors"
    | "bone"
    | "heartPulse"
    | "baby"
    | "sparkles"
    | "ear"
    | "microscope"
    | "activity"
    | "accessibility";
  image: string;
  imageAlt: string;
  /** Set to true once confirmed by the hospital management */
  confirmed: boolean;
  /** Representative visual placeholder flag */
  isRepresentative: boolean;
}

export interface DoctorProfile {
  id: string;
  name: string;
  qualification: string;
  specialization: string;
  consultationDetails: string;
  image: string;
  confirmed: boolean;
}

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  confirmed: boolean;
  isRepresentative: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  layout: "tall" | "wide" | "standard";
  isRepresentative: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

const FULL_ADDRESS =
  "Gurjar Pratihar Marg, Gahlot Vihar, Baluda, Sohna, Haryana 122103";

export const hospitalConfig = {
  name: "APEXX HOSPITAL SOHNA",
  shortName: "APEXX HOSPITAL",
  brandTagline: "Patient-Centred Healthcare",
  siteUrl: "https://apexxhospitalsohna.com", // Update with live production domain
  address: {
    street: "Gurjar Pratihar Marg, Gahlot Vihar",
    locality: "Baluda",
    city: "Sohna",
    state: "Haryana",
    postalCode: "122103",
    country: "IN",
    full: FULL_ADDRESS,
  } satisfies HospitalAddress,
  contact: {
    phoneDisplay: "+91 82956 62001",
    phoneHref: "tel:+918295662001",
    whatsappDisplay: "+91 82956 62001",
    whatsappNumber: "918295662001",
    whatsappUrl: "https://wa.me/918295662001",
    mapsSearchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      "Apexx Hospital Sohna, " + FULL_ADDRESS
    )}`,
    mapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      "Apexx Hospital Sohna, " + FULL_ADDRESS
    )}`,
  },
  seo: {
    title: "Apexx Hospital Sohna | Healthcare & Hospital Enquiries",
    description:
      "Contact Apexx Hospital Sohna, located at Gurjar Pratihar Marg, Baluda, Sohna, Haryana. Call to enquire about hospital services and appointments.",
    keywords: [
      "Apexx Hospital Sohna",
      "Hospital in Sohna Haryana",
      "Hospital near Gahlot Vihar Sohna",
      "Healthcare services in Sohna",
      "Medical consultation in Sohna",
      "Baluda Sohna hospital",
    ],
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Hospital", href: "/about" },
    { label: "Departments", href: "/departments" },
    { label: "Doctors", href: "/doctors" },
    { label: "Facilities", href: "/facilities" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
  hero: {
    eyebrow: "ADVANCED HEALTHCARE | PATIENT-CENTRED CARE",
    headlineLines: [
      "YOUR HEALTH.",
      "OUR PRIORITY.",
      "CARE YOU CAN TRUST.",
    ],
    description:
      "Committed to providing a caring healthcare experience with a focus on patient comfort, professional medical attention and accessible healthcare services.",
    primaryCta: "BOOK AN APPOINTMENT",
    secondaryCta: "CALL THE HOSPITAL",
    image: "/images/representative/hero-doctors.jpg",
    imageAlt: "Medical professionals representing patient-centred healthcare at Apexx Hospital Sohna",
  },
  about: {
    eyebrow: "ABOUT THE HOSPITAL",
    heading: "WELCOME TO APEXX HOSPITAL SOHNA",
    paragraphs: [
      "At Apexx Hospital Sohna, we believe healthcare should be accessible, professional and centred around patient needs. Our goal is to provide a welcoming healthcare environment where patients can seek medical assistance and information with confidence.",
      "Located on Gurjar Pratihar Marg in Gahlot Vihar, Baluda, Sohna, we aim to make hospital enquiries, appointment requests and patient communication clear, respectful and convenient for families across Sohna and nearby areas.",
    ],
    highlights: [
      "Welcoming and patient-focused atmosphere",
      "Clear enquiry process via phone and WhatsApp",
      "Convenient access from Baluda and Gahlot Vihar",
    ],
    ctaLabel: "KNOW MORE ABOUT US",
    image: "/images/representative/about-hospital.jpg",
    imageAlt: "Modern healthcare interior representing a calm patient-friendly environment",
  },
  whyChoose: [
    {
      title: "Patient-Centred Approach",
      description:
        "Every interaction is guided by respect, clear communication and attentive support for patients and their families.",
      icon: "heartHandshake" as const,
    },
    {
      title: "Professional Healthcare Environment",
      description:
        "A clean, calm and thoughtfully organized setting designed to help visitors feel assured during consultations and enquiries.",
      icon: "shieldCheck" as const,
    },
    {
      title: "Focus on Patient Comfort",
      description:
        "Emphasis on approachable service, tidy spaces and considerate guidance from initial enquiry to visit coordination.",
      icon: "smile" as const,
    },
    {
      title: "Accessible Hospital Location",
      description:
        "Situated at Gurjar Pratihar Marg, Gahlot Vihar, Baluda, Sohna, Haryana 122103 for convenient local access.",
      icon: "mapPin" as const,
    },
  ],
  /**
   * Suggested department categories — ALL editable here.
   * Currently marked `confirmed: false` until verified by hospital staff.
   */
  departments: [
    {
      id: "general-medicine",
      slug: "general-medicine",
      name: "General Medicine",
      shortDescription:
        "Routine health consultations, preventive check-in enquiries and everyday medical guidance.",
      overview:
        "Enquire with our reception desk regarding the availability of general medical consultations and physician schedules.",
      icon: "stethoscope",
      image: "/images/representative/dept-consult.jpg",
      imageAlt: "Representative medical consultation room for general medicine enquiries",
      confirmed: false,
      isRepresentative: true,
    },
    {
      id: "general-surgery",
      slug: "general-surgery",
      name: "General Surgery",
      shortDescription:
        "Enquiries related to surgical consultations, evaluation scheduling and post-visit guidance.",
      overview:
        "Contact Apexx Hospital Sohna to confirm whether general surgery consultation services are currently available.",
      icon: "scissors",
      image: "/images/representative/dept-clinic.jpg",
      imageAlt: "Representative clinical environment for general surgery enquiries",
      confirmed: false,
      isRepresentative: true,
    },
    {
      id: "orthopaedics",
      slug: "orthopaedics",
      name: "Orthopaedics",
      shortDescription:
        "Consultation enquiries for bone, joint, mobility and musculoskeletal healthcare concerns.",
      overview:
        "Please call or message us on WhatsApp to verify orthopaedic consultation availability and timings.",
      icon: "bone",
      image: "/images/representative/dept-exam.jpg",
      imageAlt: "Representative examination space for orthopaedic consultation enquiries",
      confirmed: false,
      isRepresentative: true,
    },
    {
      id: "gynaecology",
      slug: "gynaecology",
      name: "Gynaecology",
      shortDescription:
        "Information enquiries regarding women's healthcare consultations and appointment support.",
      overview:
        "Connect with our hospital desk directly to confirm women's health consultation availability.",
      icon: "heartPulse",
      image: "/images/representative/dept-care.jpg",
      imageAlt: "Representative patient-care interaction for gynaecology enquiries",
      confirmed: false,
      isRepresentative: true,
    },
    {
      id: "paediatrics",
      slug: "paediatrics",
      name: "Paediatrics",
      shortDescription:
        "Enquiries for child health consultations, general guidance and family-friendly visit scheduling.",
      overview:
        "Reach out to Apexx Hospital Sohna to confirm current paediatric consultation schedules.",
      icon: "baby",
      image: "/images/representative/dept-consult.jpg",
      imageAlt: "Representative consultation setting for paediatric enquiries",
      confirmed: false,
      isRepresentative: true,
    },
    {
      id: "dermatology",
      slug: "dermatology",
      name: "Dermatology",
      shortDescription:
        "General enquiries regarding skin, hair and routine dermatological consultation availability.",
      overview:
        "Contact our front desk to check if dermatology consultation slots are currently scheduled.",
      icon: "sparkles",
      image: "/images/representative/dept-exam.jpg",
      imageAlt: "Representative clean clinical room for dermatology enquiries",
      confirmed: false,
      isRepresentative: true,
    },
    {
      id: "ent",
      slug: "ent",
      name: "ENT",
      shortDescription:
        "Enquiries concerning ear, nose and throat medical consultations and appointment coordination.",
      overview:
        "Please confirm current ENT consultation availability directly with the hospital team.",
      icon: "ear",
      image: "/images/representative/dept-stethoscope.jpg",
      imageAlt: "Representative medical instruments for ENT consultation enquiries",
      confirmed: false,
      isRepresentative: true,
    },
    {
      id: "diagnostic-services",
      slug: "diagnostic-services",
      name: "Diagnostic Services",
      shortDescription:
        "Enquire regarding routine diagnostic support, test availability and sample guidance.",
      overview:
        "Verify available diagnostic tests, timings and reporting enquiries directly with the hospital desk.",
      icon: "microscope",
      image: "/images/representative/dept-lab.jpg",
      imageAlt: "Representative clinical diagnostic area",
      confirmed: false,
      isRepresentative: true,
    },
    {
      id: "emergency-care",
      slug: "emergency-care",
      name: "Emergency Care",
      shortDescription:
        "Please call the hospital directly to confirm current urgent or immediate assistance availability.",
      overview:
        "Do not rely on online enquiry forms for urgent medical needs. Contact the hospital desk directly by phone to confirm current availability.",
      icon: "activity",
      image: "/images/representative/hospital-exterior.jpg",
      imageAlt: "Representative modern hospital entrance",
      confirmed: false,
      isRepresentative: true,
    },
    {
      id: "physiotherapy",
      slug: "physiotherapy",
      name: "Physiotherapy",
      shortDescription:
        "Enquiries regarding mobility support, recovery guidance and session scheduling.",
      overview:
        "Call or WhatsApp the hospital to verify whether physiotherapy consultations are currently offered.",
      icon: "accessibility",
      image: "/images/representative/dept-physio.jpg",
      imageAlt: "Representative healthcare support setting for physiotherapy enquiries",
      confirmed: false,
      isRepresentative: true,
    },
  ] satisfies DepartmentItem[],

  /**
   * Confirmed doctor profiles — add ONLY verified doctors here.
   * Example structure:
   * {
   *   id: "dr-example",
   *   name: "Dr. Full Name",
   *   qualification: "MBBS, MD",
   *   specialization: "Confirmed Department",
   *   consultationDetails: "Mon – Sat, Timing confirmed by hospital",
   *   image: "/images/doctors/dr-example.jpg",
   *   confirmed: true,
   * }
   */
  doctors: [] as DoctorProfile[],

  facilities: [
    {
      id: "patient-reception",
      title: "Patient Reception",
      description:
        "A welcoming front desk focused on clear guidance and convenient visitor enquiries.",
      image: "/images/representative/facility-reception.jpg",
      imageAlt: "Representative image of a modern hospital reception desk",
      confirmed: false,
      isRepresentative: true,
    },
    {
      id: "consultation-rooms",
      title: "Consultation Rooms",
      description:
        "Private, well-organized consultation spaces intended for calm patient-doctor conversations.",
      image: "/images/representative/facility-consult.jpg",
      imageAlt: "Representative image of a calm hospital consultation room",
      confirmed: false,
      isRepresentative: true,
    },
    {
      id: "patient-waiting-area",
      title: "Patient Waiting Area",
      description:
        "Clean and comfortable seating areas designed for patients and accompanying family members.",
      image: "/images/representative/facility-waiting.jpg",
      imageAlt: "Representative image of a clean hospital waiting area",
      confirmed: false,
      isRepresentative: true,
    },
    {
      id: "patient-rooms",
      title: "Patient Rooms",
      description:
        "Neat, calm rooms planned with patient comfort, cleanliness and accessibility in mind.",
      image: "/images/representative/facility-room.jpg",
      imageAlt: "Representative image of a clean hospital patient room",
      confirmed: false,
      isRepresentative: true,
    },
    {
      id: "medical-examination-area",
      title: "Medical Examination Area",
      description:
        "Hygienic examination environments structured for orderly clinical assessments.",
      image: "/images/representative/facility-exam.jpg",
      imageAlt: "Representative image of a clean medical examination area",
      confirmed: false,
      isRepresentative: true,
    },
    {
      id: "diagnostic-facilities",
      title: "Diagnostic Facilities",
      description:
        "Dedicated diagnostic support category — please confirm available services directly with the desk.",
      image: "/images/representative/facility-lab.jpg",
      imageAlt: "Representative image of modern clinical diagnostic equipment",
      confirmed: false,
      isRepresentative: true,
    },
  ] satisfies FacilityItem[],

  gallery: [
    {
      id: "gal-exterior",
      title: "Hospital Exterior",
      category: "Architecture",
      image: "/images/representative/hospital-exterior.jpg",
      imageAlt: "Representative modern hospital building exterior",
      layout: "tall",
      isRepresentative: true,
    },
    {
      id: "gal-reception",
      title: "Reception Area",
      category: "Interiors",
      image: "/images/representative/facility-reception.jpg",
      imageAlt: "Representative hospital reception lobby",
      layout: "wide",
      isRepresentative: true,
    },
    {
      id: "gal-interior",
      title: "Hospital Interiors",
      category: "Environment",
      image: "/images/representative/about-hospital.jpg",
      imageAlt: "Representative clean modern hospital corridor",
      layout: "standard",
      isRepresentative: true,
    },
    {
      id: "gal-consult",
      title: "Doctor Consultation",
      category: "Patient Care",
      image: "/images/representative/dept-consult.jpg",
      imageAlt: "Representative doctor consultation setting",
      layout: "standard",
      isRepresentative: true,
    },
    {
      id: "gal-team",
      title: "Healthcare Professionals",
      category: "Medical Environment",
      image: "/images/representative/medical-team.jpg",
      imageAlt: "Representative medical team in a modern hospital",
      layout: "wide",
      isRepresentative: true,
    },
    {
      id: "gal-care",
      title: "Patient-Care Environment",
      category: "Comfort",
      image: "/images/representative/facility-room.jpg",
      imageAlt: "Representative comfortable patient room",
      layout: "standard",
      isRepresentative: true,
    },
  ] satisfies GalleryItem[],

  faqs: [
    {
      id: "faq-location",
      question: "Where is Apexx Hospital located?",
      answer:
        "Apexx Hospital Sohna is located at Gurjar Pratihar Marg, Gahlot Vihar, Baluda, Sohna, Haryana 122103.",
    },
    {
      id: "faq-contact",
      question: "How can I contact the hospital?",
      answer:
        "You can call Apexx Hospital Sohna directly on +91 82956 62001 or reach out via WhatsApp using the same number (+91 82956 62001).",
    },
    {
      id: "faq-appointment",
      question: "How can I enquire about an appointment?",
      answer:
        "You can submit an appointment enquiry using the form on this website, which opens WhatsApp with your details pre-filled, or call +91 82956 62001. Please note that all appointment requests require confirmation from the hospital desk.",
    },
    {
      id: "faq-departments",
      question: "What medical departments are available?",
      answer:
        "The department categories shown on this website are editable reference categories. Please contact Apexx Hospital Sohna on +91 82956 62001 to confirm which medical departments and services are currently available.",
    },
    {
      id: "faq-doctors",
      question: "How can I get information about doctors?",
      answer:
        "For verified details regarding consulting doctors, their specializations and current consultation timings, please call +91 82956 62001 or send an enquiry via WhatsApp.",
    },
    {
      id: "faq-directions",
      question: "How can I reach the hospital?",
      answer:
        "Use the Get Directions button in the Contact section to open Google Maps for Gurjar Pratihar Marg, Gahlot Vihar, Baluda, Sohna, Haryana 122103. You may also call the hospital desk for route guidance.",
    },
  ] satisfies FaqItem[],

  /** Add ONLY verified official social media profiles here */
  socialLinks: [] as SocialLink[],
};

export function buildWhatsAppEnquiryUrl(message: string): string {
  return `${hospitalConfig.contact.whatsappUrl}?text=${encodeURIComponent(
    message
  )}`;
}

export function getConfirmedDepartments(): DepartmentItem[] {
  return hospitalConfig.departments.filter((dept) => dept.confirmed);
}

export function getConfirmedDoctors(): DoctorProfile[] {
  return hospitalConfig.doctors.filter((doc) => doc.confirmed);
}
