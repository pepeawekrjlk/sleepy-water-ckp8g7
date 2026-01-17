import React, { useState } from "react";

// ==========================================
// 1. ICONOS SVG (INLINE)
// ==========================================

interface IconProps {
  size?: number;
  className?: string;
}

const DashboardIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="3" y="3" width="7" height="7"></rect>
    <rect x="14" y="3" width="7" height="7"></rect>
    <rect x="14" y="14" width="7" height="7"></rect>
    <rect x="3" y="14" width="7" height="7"></rect>
  </svg>
);
const MessageIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);
const GradeIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z"></path>
    <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
  </svg>
);
const FolderIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
  </svg>
);
const NewsIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"></path>
    <path d="M18 14h-8"></path>
    <path d="M15 18h-5"></path>
    <path d="M10 6h8v4h-8V6Z"></path>
  </svg>
);
const SettingsIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="3"></circle>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
  </svg>
);
const ShopIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <path d="M16 10a4 4 0 0 1-8 0"></path>
  </svg>
);
const PhoneIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);
const LogoutIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
    <polyline points="16 17 21 12 16 7"></polyline>
    <line x1="21" y1="12" x2="9" y2="12"></line>
  </svg>
);
const UserIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);
const BellIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
  </svg>
);
const PaperclipIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
  </svg>
);
const DownloadIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);
const CalendarIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);
const CheckCircleIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);
const ChevronRightIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);
const MapPinIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);
const ClockIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);
const FacebookIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);
const InstagramIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);
const XIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M4 4l16 16M4 20l16-16"></path>
  </svg>
);
const FileTextIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <polyline points="10 9 9 9 8 9"></polyline>
  </svg>
);
const VideoIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polygon points="23 7 16 12 23 17 23 7"></polygon>
    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
  </svg>
);
const ImageIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
    <circle cx="8.5" cy="8.5" r="1.5"></circle>
    <polyline points="21 15 16 10 5 21"></polyline>
  </svg>
);
const PlusIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);
const StarIcon = ({
  size = 24,
  className = "",
  filled = false,
}: IconProps & { filled?: boolean }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);
const MailIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);
const CameraIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
    <circle cx="12" cy="13" r="4"></circle>
  </svg>
);
const TrophyIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M8 21h8m-4-9v9m-4.8-9a3 3 0 1 0 9.6 0M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm12 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"></path>
  </svg>
);
const GroupIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);
const LightbulbIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 18h6"></path>
    <path d="M10 22h4"></path>
    <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z"></path>
  </svg>
);
const SendIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);
const MenuIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

// --- 2. INTERFACES & TYPES ---

type Screen =
  | "landing"
  | "login"
  | "register"
  | "dashboard"
  | "messages"
  | "grades"
  | "resources"
  | "news"
  | "settings"
  | "shop"
  | "contact"
  | "logout_success";

interface UserProfile {
  name: string;
  avatar: string;
  course: string;
}

interface GradeItem {
  id: number;
  subject: string;
  grade: number;
  feedback?: string;
  hasRequestedHelp?: boolean;
}

interface MockData {
  upcomingTasks: {
    id: number;
    subject: string;
    date: string;
    title: string;
    type: string;
  }[];
  gradesQ1: GradeItem[];
  gradesQ2: GradeItem[];
  resources: {
    id: number;
    subjectId: string;
    subject: string;
    title: string;
    type: "PDF" | "Video" | "IMG";
    size: string;
    author: string;
  }[];
  shopItems: {
    id: number;
    title: string;
    author: string;
    price: string;
    tag?: string;
    image: string;
  }[];
  schedule: Record<
    string,
    { time: string; subject: string; color: string; type?: string }[]
  >;
  messagesList: {
    id: number;
    name: string;
    role: string;
    lastMsg: string;
    time: string;
    unread: boolean;
    initials: string;
    color: string;
  }[];
  subjectsList: { id: string; name: string }[];
}

// --- 3. DATOS SIMULADOS (MOCK DATA) ---

const currentUser: UserProfile = {
  name: "Lucía López",
  avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
  course: "2º Bachillerato Ciencias",
};

const mockData: MockData = {
  upcomingTasks: [
    {
      id: 1,
      subject: "Matemáticas II",
      date: "Jueves 12",
      title: "Examen Integrales",
      type: "Examen",
    },
    {
      id: 2,
      subject: "Historia",
      date: "Lunes 16",
      title: "Entrega Comentario",
      type: "Entrega",
    },
    {
      id: 3,
      subject: "Inglés",
      date: "Lunes 16",
      title: "Writing Task",
      type: "Tarea",
    },
    {
      id: 4,
      subject: "Orientación",
      date: "Martes 17",
      title: "Tutoría EBAU",
      type: "Cita",
    },
    {
      id: 5,
      subject: "Filosofía",
      date: "Miércoles 18",
      title: "Disertación Kant",
      type: "Entrega",
    },
  ],
  gradesQ1: [
    {
      id: 1,
      subject: "Matemáticas II",
      grade: 7.5,
      feedback: "Buen progreso en álgebra.",
      hasRequestedHelp: false,
    },
    {
      id: 2,
      subject: "Historia de España",
      grade: 8.0,
      feedback: "Excelente capacidad de síntesis.",
      hasRequestedHelp: false,
    },
    {
      id: 3,
      subject: "Lengua Castellana",
      grade: 4.5,
      feedback: "Mejora la ortografía del comentario y también la literatura",
      hasRequestedHelp: false,
    },
    {
      id: 4,
      subject: "Inglés",
      grade: 9.2,
      feedback: "Perfect writing skills.",
      hasRequestedHelp: false,
    },
    {
      id: 5,
      subject: "Química",
      grade: 6.2,
      feedback: "Conceptos base débiles.",
      hasRequestedHelp: false,
    },
    {
      id: 6,
      subject: "Biología",
      grade: 8.5,
      feedback: "Muy buen trabajo.",
      hasRequestedHelp: true,
    },
    {
      id: 7,
      subject: "Educación Física",
      grade: 10.0,
      feedback: "¡Sigue así!",
      hasRequestedHelp: false,
    },
  ],
  gradesQ2: [
    {
      id: 1,
      subject: "Matemáticas II",
      grade: 8.5,
      feedback: "Gran mejora en integrales.",
      hasRequestedHelp: false,
    },
    {
      id: 2,
      subject: "Historia de España",
      grade: 7.5,
      feedback: "Falta profundizar en S.XIX.",
      hasRequestedHelp: false,
    },
    {
      id: 3,
      subject: "Lengua Castellana",
      grade: 8.0,
      feedback: "Muy buen comentario literario.",
      hasRequestedHelp: false,
    },
    {
      id: 4,
      subject: "Inglés",
      grade: 9.5,
      feedback: "Outstanding performance.",
      hasRequestedHelp: false,
    },
    {
      id: 5,
      subject: "Química",
      grade: 6.0,
      feedback: "Has recuperado la materia. Bien.",
      hasRequestedHelp: false,
    },
    {
      id: 6,
      subject: "Biología",
      grade: 9.0,
      feedback: "Excelente metabolismo celular.",
      hasRequestedHelp: false,
    },
    {
      id: 7,
      subject: "Educación Física",
      grade: 9.5,
      feedback: "Buena actitud.",
      hasRequestedHelp: false,
    },
  ],
  subjectsList: [
    { id: "bio", name: "Biología" },
    { id: "mates", name: "Matemáticas" },
    { id: "historia", name: "Historia" },
    { id: "quimica", name: "Química" },
    { id: "ingles", name: "Inglés" },
    { id: "filo", name: "Filosofía" },
  ],
  resources: [
    {
      id: 1,
      subjectId: "bio",
      subject: "Biología",
      title: "Tema 4: Metabolismo Celular",
      type: "PDF",
      size: "2.4 MB",
      author: "Prof. Martínez",
    },
    {
      id: 11,
      subjectId: "bio",
      subject: "Biología",
      title: "Mitosis y Meiosis.mp4",
      type: "Video",
      size: "120 MB",
      author: "Prof. Martínez",
    },
    {
      id: 12,
      subjectId: "bio",
      subject: "Biología",
      title: "Esquema Ciclo de Krebs",
      type: "IMG",
      size: "1.2 MB",
      author: "Prof. Martínez",
    },
    {
      id: 2,
      subjectId: "mates",
      subject: "Matemáticas",
      title: "Ejercicios Resueltos Integrales",
      type: "Video",
      size: "15 min",
      author: "Dpto. Mates",
    },
    {
      id: 21,
      subjectId: "mates",
      subject: "Matemáticas",
      title: "Examen Modelo 2024.pdf",
      type: "PDF",
      size: "1.1 MB",
      author: "Dpto. Mates",
    },
    {
      id: 3,
      subjectId: "historia",
      subject: "Historia",
      title: "Esquema S.XIX Crisis",
      type: "IMG",
      size: "1.1 MB",
      author: "Prof. García",
    },
    {
      id: 31,
      subjectId: "historia",
      subject: "Historia",
      title: "Comentario Texto Constitución 1812",
      type: "PDF",
      size: "2.0 MB",
      author: "Prof. García",
    },
    {
      id: 4,
      subjectId: "quimica",
      subject: "Química",
      title: "Formulación Orgánica",
      type: "PDF",
      size: "3.0 MB",
      author: "Prof. Ruiz",
    },
    {
      id: 41,
      subjectId: "quimica",
      subject: "Química",
      title: "Tabla Periódica Interactiva",
      type: "IMG",
      size: "2.5 MB",
      author: "Prof. Ruiz",
    },
    {
      id: 5,
      subjectId: "ingles",
      subject: "Inglés",
      title: "Listening Practice B2",
      type: "Video",
      size: "10 min",
      author: "Dpto. Inglés",
    },
    {
      id: 6,
      subjectId: "filo",
      subject: "Filosofía",
      title: "Resumen Kant vs Descartes",
      type: "PDF",
      size: "1.8 MB",
      author: "Prof. Sonia",
    },
  ],
  shopItems: [
    {
      id: 1,
      title: "Historia de España 2º",
      author: "Ed. Santillana",
      price: "25.50 €",
      tag: "Más Vendido",
      image:
        "https://placehold.co/400x600/795548/ffffff?text=Historia+de+Espana",
    },
    {
      id: 2,
      title: "Matemáticas II Práctico",
      author: "Ed. Anaya",
      price: "18.90 €",
      image: "https://placehold.co/400x600/1e88e5/ffffff?text=Matematicas+II",
    },
    {
      id: 3,
      title: "Biología: La Célula",
      author: "Ed. Oxford",
      price: "32.00 €",
      tag: "Recomendado",
      image: "https://placehold.co/400x600/43a047/ffffff?text=Biologia",
    },
    {
      id: 4,
      title: "Guía EBAU Inglés",
      author: "Vaughan",
      price: "15.00 €",
      image: "https://placehold.co/400x600/e53935/ffffff?text=English+B2",
    },
    {
      id: 5,
      title: "Química Orgánica",
      author: "Ed. SM",
      price: "22.50 €",
      image: "https://placehold.co/400x600/8e24aa/ffffff?text=Quimica",
    },
    {
      id: 6,
      title: "Lengua y Literatura",
      author: "Ed. Casals",
      price: "28.00 €",
      image: "https://placehold.co/400x600/fdd835/333333?text=Lengua",
    },
    {
      id: 7,
      title: "Dibujo Técnico",
      author: "Ed. Donostiarra",
      price: "35.00 €",
      image: "https://placehold.co/400x600/546e7a/ffffff?text=Dibujo",
    },
    {
      id: 8,
      title: "Filosofía Moderna",
      author: "Ed. Vicens Vives",
      price: "20.00 €",
      tag: "Oferta",
      image: "https://placehold.co/400x600/00897b/ffffff?text=Filosofia",
    },
  ],
  schedule: {
    Lun: [
      { time: "08:00", subject: "Matemáticas", color: "teal" },
      { time: "10:00", subject: "Historia", color: "indigo" },
      { time: "12:30", subject: "Inglés", color: "blue" },
      {
        time: "17:30",
        subject: "Bachillerato's Mind Repaso lengua",
        color: "teal",
        type: "academy",
      },
    ],
    Mar: [
      { time: "09:00", subject: "Química", color: "cyan" },
      { time: "11:30", subject: "Filosofía", color: "black" },
      { time: "16:00", subject: "Ed. Física", color: "orange" },
      {
        time: "17:30",
        subject: "Bachillerato's Mind Repaso Inglés",
        color: "teal",
        type: "academy",
      },
    ],
    Mié: [
      { time: "08:00", subject: "Biología", color: "green" },
      { time: "10:00", subject: "Lengua", color: "red" },
      { time: "12:30", subject: "Tutoría", color: "gray" },
      {
        time: "17:30",
        subject: "Bachillerato's Mind Repaso Matemáticas",
        color: "teal",
        type: "academy",
      },
    ],
    Jue: [
      {
        time: "8:00",
        subject: "Examen Mate",
        color: "orange",
        type: "delivery",
      },
      { time: "10:00", subject: "Inglés", color: "blue" },
      { time: "12:00", subject: "Historia", color: "indigo" },
      {
        time: "17:30",
        subject: "Bachillerato's Mind Repaso lengua",
        color: "teal",
        type: "academy",
      },
    ],
    Vie: [
      { time: "09:00", subject: "Lengua", color: "red" },
      { time: "11:00", subject: "Filosofía", color: "black" },
      { time: "13:00", subject: "Biología", color: "green" },
    ],
  },
  messagesList: [
    {
      id: 1,
      name: "Prof. Química",
      role: "Química II",
      lastMsg: "Duda resuelta. ¡Ánimo!",
      time: "18:30",
      unread: false,
      initials: "PM",
      color: "teal",
    },
    {
      id: 2,
      name: "Prof. Historia",
      role: "Historia de España",
      lastMsg: "Recordatorio: Comentario de texto para el viernes.",
      time: "09:15",
      unread: true,
      initials: "PH",
      color: "indigo",
    },
    {
      id: 3,
      name: "Elena (Tutora)",
      role: "Orientación",
      lastMsg: "¿Podemos vernos el martes para revisar la EBAU?",
      time: "Ayer",
      unread: false,
      initials: "ET",
      color: "pink",
    },
    {
      id: 4,
      name: "Prof. Inglés",
      role: "Inglés",
      lastMsg: "Great job on your essay, Lucía.",
      time: "Ayer",
      unread: false,
      initials: "PI",
      color: "blue",
    },
    {
      id: 5,
      name: "Secretaría",
      role: "Administración",
      lastMsg: "Justificante de falta recibido correctamente.",
      time: "Lun",
      unread: false,
      initials: "SC",
      color: "slate",
    },
  ],
};

// --- 4. COMPONENTES UI REUTILIZABLES ---

const Button = ({
  children,
  onClick,
  variant = "primary",
  className = "",
  icon: Icon,
}: any) => {
  const baseStyle =
    "flex items-center justify-center gap-2 rounded-xl font-medium transition-all shadow-sm active:scale-95";
  const variants = {
    primary: "bg-indigo-700 hover:bg-indigo-800 text-white shadow-indigo-200",
    secondary:
      "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50",
    danger: "bg-red-600 text-white hover:bg-red-700 font-bold animate-pulse",
    ghost: "text-indigo-700 hover:bg-indigo-50",
    outline:
      "bg-transparent border-2 border-indigo-600 text-indigo-700 hover:bg-indigo-50",
  };
  const defaultPadding =
    className.includes("p-") || className.includes("px-") ? "" : "px-6 py-3";
  return (
    <button
      onClick={onClick}
      className={`${baseStyle} ${defaultPadding} ${
        variants[variant as keyof typeof variants]
      } ${className}`}
    >
      {Icon && <Icon size={18} />}
      {children}
    </button>
  );
};

const Card = ({ children, className = "", noPadding = false }: any) => (
  <div
    className={`bg-white rounded-xl shadow-md border border-slate-100 ${
      noPadding ? "" : "p-6"
    } ${className}`}
  >
    {children}
  </div>
);

const Input = ({
  label,
  type = "text",
  placeholder,
  icon: Icon,
  defaultValue,
}: any) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-slate-700 mb-1.5">
      {label}
    </label>
    <div className="relative">
      {Icon && (
        <Icon className="absolute left-3 top-3 text-slate-400" size={18} />
      )}
      <input
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className={`w-full ${
          Icon ? "pl-10" : "pl-4"
        } pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-600 focus:ring-2 focus:ring-teal-50 outline-none transition-all`}
      />
    </div>
  </div>
);

// --- 5. PANTALLAS (SCREENS) ---

// 0. LANDING PAGE (MODIFICADO: Solo "Bachillerato's Mind" y sin texto extra)
const LandingScreen = () => (
  <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 space-y-12">
    <div className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden shadow-xl">
      <img
        src="https://placehold.co/1000x400/teal/white?text=Bachillerato's+Mind"
        alt="Campus Virtual"
        className="object-cover w-full h-full"
      />
      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight drop-shadow-lg"></h1>
      </div>
    </div>
    <div className="text-center max-w-3xl mx-auto">
      <p className="text-xl text-slate-600 leading-relaxed">
        Formando a los líderes del mañana con una metodología centrada en la
        excelencia académica y el bienestar emocional.
      </p>
    </div>
    <div className="grid md:grid-cols-3 gap-8">
      <Card className="text-center hover:shadow-lg transition-shadow p-8">
        <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <TrophyIcon size={32} />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">Excelencia</h3>
        <p className="text-slate-500">
          Resultados académicos superiores con seguimiento personalizado.
        </p>
      </Card>
      <Card className="text-center hover:shadow-lg transition-shadow p-8">
        <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <GroupIcon size={32} />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">Comunidad</h3>
        <p className="text-slate-500">
          Un entorno seguro donde alumnos y profesores crecen juntos.
        </p>
      </Card>
      <Card className="text-center hover:shadow-lg transition-shadow p-8">
        <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <LightbulbIcon size={32} />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">Innovación</h3>
        <p className="text-slate-500">
          Herramientas digitales de vanguardia para el aprendizaje.
        </p>
      </Card>
    </div>
  </div>
);

// 1. LOGIN (MODIFICADO: Contenedor flex para centrado vertical y horizontal)
const LoginScreen = ({ onLogin, onGoRegister }: any) => (
  <div className="min-h-[calc(100vh-10rem)] flex flex-col items-center justify-center p-4">
    <Card className="w-full max-w-md text-center py-10 shadow-lg">
      <div className="mb-8 flex justify-center">
        <div className="w-16 h-16 bg-teal-600 rounded-2xl flex items-center justify-center text-white shadow-teal-200 shadow-lg">
          <DashboardIcon size={32} />
        </div>
      </div>
      <h1 className="text-2xl font-bold text-slate-800 mb-2">
        Bachillerato's Mind
      </h1>
      <p className="text-slate-500 mb-8">Tu espacio de calma y organización.</p>
      <div className="text-left">
        <Input label="Email" placeholder="lucia@ejemplo.com" icon={UserIcon} />
        <Input
          label="Contraseña"
          type="password"
          placeholder="••••••••"
          icon={LogoutIcon}
        />
      </div>
      <Button onClick={onLogin} className="w-full mb-4 py-3">
        Entrar
      </Button>
      <a
        href="#"
        className="text-sm text-slate-500 hover:text-teal-600 block mb-8"
      >
        ¿Olvidaste tu contraseña?
      </a>
      <div className="border-t border-slate-100 pt-6">
        <p className="text-slate-600 text-sm mb-2">¿No tienes cuenta?</p>
        <Button variant="ghost" onClick={onGoRegister} className="w-full py-2">
          Regístrate
        </Button>
      </div>
    </Card>
  </div>
);

// 2. REGISTRO (MODIFICADO: Contenedor flex para centrado vertical y horizontal)
const RegisterScreen = ({ onBack }: any) => (
  <div className="min-h-[calc(100vh-10rem)] flex flex-col items-center justify-center p-4">
    <Card className="w-full max-w-md shadow-lg">
      <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">
        Crear Cuenta
      </h2>
      <div className="flex justify-center mb-6">
        <div className="w-24 h-24 bg-slate-50 rounded-full flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-300 cursor-pointer hover:bg-slate-100 hover:border-indigo-400 transition-all group">
          <CameraIcon size={24} className="group-hover:text-indigo-500" />
          <span className="text-[10px] mt-1 font-medium group-hover:text-indigo-500">
            Subir Foto
          </span>
        </div>
      </div>
      <Input label="Nombre Completo" placeholder="Lucía López" />
      <Input label="Email" placeholder="lucia@ejemplo.com" />
      <Input label="Contraseña" type="password" placeholder="••••••••" />
      <Input
        label="Repetir Contraseña"
        type="password"
        placeholder="••••••••"
      />
      <div className="mb-4">
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Modalidad
        </label>
        <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-600 outline-none bg-white">
          <option>Ciencias y Tecnología</option>
          <option>Artes</option>
          <option>Humanidades y CCSS</option>
        </select>
      </div>
      <div className="flex items-center gap-2 mb-6">
        <input
          type="checkbox"
          className="rounded text-teal-600 focus:ring-teal-500"
        />
        <span className="text-sm text-slate-600">
          Acepto los términos y condiciones
        </span>
      </div>
      <Button className="w-full mb-4 py-3">Crear Cuenta</Button>
      <Button variant="ghost" onClick={onBack} className="w-full py-2">
        Volver al Login
      </Button>
    </Card>
  </div>
);

// 4. DASHBOARD (MODIFICADO: Normalizado con Notas p-6, gap-6, text-xl)
const Dashboard = () => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
    <div className="lg:col-span-8 flex flex-col gap-6">
      <Card
        className="flex-1 bg-teal-50/50 border-teal-100 shadow-md min-h-[600px]"
        noPadding
      >
        {/* HEADER DE TARJETA CON BOTÓN INTEGRADO - Padding normalizado p-6 */}
        <div className="p-6 border-b border-teal-100 flex flex-wrap justify-between items-center bg-white rounded-t-xl gap-4">
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <CalendarIcon className="text-teal-600" size={24} /> Tu Semana
          </h2>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
              <PlusIcon size={16} />{" "}
              <span className="hidden sm:inline">Añadir al Calendario</span>
            </button>
            <span className="text-sm text-teal-700 font-medium bg-teal-100 px-3 py-1 rounded-full whitespace-nowrap">
              Semana 12
            </span>
          </div>
        </div>
        {/* PADDING Y GAP NORMALIZADOS */}
        <div className="p-6 grid grid-cols-5 gap-4 h-full">
          {["Lun", "Mar", "Mié", "Jue", "Vie"].map((day) => (
            <div key={day} className="flex flex-col h-full">
              <div className="text-sm font-bold text-teal-800 mb-3 text-center uppercase tracking-wide">
                {day}
              </div>
              <div className="flex-1 space-y-3 relative">
                <div className="absolute inset-0 flex flex-col justify-between opacity-10 pointer-events-none">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="border-t border-teal-900 w-full h-full"
                    ></div>
                  ))}
                </div>
                {mockData.schedule[day]?.map((event, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg shadow-sm text-sm relative z-10 mb-2 border-l-[4px] ${
                      event.type === "exam"
                        ? "bg-red-50 border-red-500 text-red-900"
                        : event.type === "delivery"
                        ? "bg-red-100 border-red-500 text-red-900"
                        : event.type === "academy"
                        ? "bg-teal-100 border-teal-500 text-teal-900 font-bold"
                        : `bg-white border-${event.color}-500 text-${event.color}-700`
                    }`}
                  >
                    <span className="font-bold block opacity-75 mb-1">
                      {event.time}
                    </span>
                    {event.subject}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
    <div className="lg:col-span-4 flex flex-col gap-6">
      <Card className="bg-white border-indigo-100 shadow-md p-6 h-full">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <ClockIcon size={24} className="text-indigo-600" /> Próximas
            Entregas
          </h3>
          <button
            className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg transition-colors"
            title="Añadir Tarea"
          >
            <PlusIcon size={20} />
          </button>
        </div>
        <div className="space-y-4">
          {mockData.upcomingTasks.map((task) => (
            <div
              key={task.id}
              className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-4 hover:bg-white hover:shadow-sm transition-all"
            >
              <div
                className={`mt-2 w-3 h-3 rounded-full shrink-0 ${
                  task.type === "Examen"
                    ? "bg-red-500"
                    : task.type === "Entrega"
                    ? "bg-indigo-500"
                    : "bg-teal-500"
                }`}
              />
              <div>
                <p className="font-bold text-slate-800 text-base">
                  {task.title}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  {task.subject} • {task.date}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 pt-4 border-t border-slate-100">
          <button className="w-full py-3 text-base font-medium text-indigo-700 border border-indigo-200 rounded-xl hover:bg-indigo-50 flex items-center justify-center gap-2 transition-colors">
            <PlusIcon size={20} /> Añadir Tarea
          </button>
        </div>
      </Card>
    </div>
  </div>
);

// 5. MENSAJERÍA (MODIFICADO: Textos más grandes)
const Messages = () => (
  <div className="h-[calc(100vh-7rem)] flex gap-6">
    <Card className="w-1/3 flex flex-col p-0 overflow-hidden border-r-0">
      <div className="p-5 border-b border-slate-100 bg-white">
        <h3 className="font-bold text-slate-800 text-xl">Mensajes</h3>
        <div className="mt-4 relative">
          <input
            type="text"
            placeholder="Buscar..."
            className="w-full bg-slate-50 rounded-lg pl-9 pr-4 py-3 text-base outline-none focus:ring-2 focus:ring-teal-100"
          />
          <div className="absolute left-3 top-3.5 text-slate-400">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {mockData.messagesList.map((msg, idx) => (
          <div
            key={msg.id}
            className={`p-4 border-b border-slate-50 hover:bg-slate-50 cursor-pointer flex gap-3 items-center transition-colors ${
              idx === 0
                ? "bg-teal-50 border-l-4 border-l-teal-600"
                : "border-l-4 border-l-transparent"
            }`}
          >
            <div
              className={`w-12 h-12 rounded-full bg-${msg.color}-100 text-${msg.color}-700 shrink-0 flex items-center justify-center font-bold text-base`}
            >
              {msg.initials}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline">
                <p
                  className={`font-bold text-base truncate ${
                    msg.unread ? "text-slate-900" : "text-slate-700"
                  }`}
                >
                  {msg.name}
                </p>
                <span className="text-sm text-slate-400">{msg.time}</span>
              </div>
              <p
                className={`text-sm truncate ${
                  msg.unread ? "font-bold text-slate-800" : "text-slate-500"
                }`}
              >
                {msg.lastMsg}
              </p>
            </div>
            {msg.unread && (
              <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full"></div>
            )}
          </div>
        ))}
      </div>
    </Card>
    <Card className="w-2/3 flex flex-col p-0 overflow-hidden bg-slate-50/50">
      <div className="p-4 border-b border-slate-200 bg-white flex justify-between items-center shadow-sm z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold shadow-md">
            PM
          </div>
          <div>
            <span className="font-bold text-slate-800 block text-lg">
              Prof. Química
            </span>
            <span className="text-sm text-teal-600 flex items-center gap-1">
              <div className="w-2 h-2 bg-teal-500 rounded-full"></div> En línea
            </span>
          </div>
        </div>
      </div>
      <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-slate-100">
        <div className="flex justify-center">
          <span className="text-sm text-slate-400 bg-slate-200 px-3 py-1 rounded-full">
            Hoy
          </span>
        </div>
        <div className="flex justify-end">
          <div className="bg-indigo-600 text-white p-4 rounded-2xl rounded-tr-none max-w-md text-base shadow-md">
            Hola profe, no entiendo el ejercicio 4 de la página 20. ¿Podría
            explicarme el paso 2?
          </div>
        </div>
        <div className="flex justify-end">
          <img
            src="https://placehold.co/400x200/e2e8f0/64748b?text=Foto+Ejercicio+4"
            className="rounded-xl border-2 border-indigo-200 shadow-md max-w-xs"
            alt="ejercicio"
          />
        </div>
        <div className="flex justify-start">
          <div className="bg-white border border-slate-200 text-slate-800 p-4 rounded-2xl rounded-tl-none max-w-md text-base shadow-md">
            Claro Lucía. En ese paso tienes que aplicar la regla de la cadena.
          </div>
        </div>
        <div className="flex justify-end">
          <div className="bg-indigo-600 text-white p-4 rounded-2xl rounded-tr-none max-w-md text-base shadow-md">
            ¡Vale! Ahora se lo envío. Gracias.
          </div>
        </div>
      </div>
      <div className="p-4 bg-white border-t border-slate-200 flex gap-3 items-center">
        <button className="text-slate-400 hover:text-indigo-600 p-2 rounded-full hover:bg-indigo-50 transition-colors">
          <PaperclipIcon size={24} />
        </button>
        <input
          type="text"
          placeholder="Escribe tu mensaje..."
          className="flex-1 bg-slate-100 border-none rounded-full px-5 py-3 focus:ring-2 focus:ring-indigo-100 outline-none transition-all text-base"
        />
        <Button className="rounded-full w-12 h-12 p-0 flex items-center justify-center shadow-indigo-300">
          <MessageIcon size={22} />
        </Button>
      </div>
    </Card>
  </div>
);

// 6. CALIFICACIONES (MODIFICADO: Textos más grandes y solución de SOLAPAMIENTO)
const Grades = () => {
  const [showModal, setShowModal] = useState(false);
  const [term, setTerm] = useState(1);
  const currentGrades = term === 1 ? mockData.gradesQ1 : mockData.gradesQ2;

  return (
    <div className="relative">
      <Card className="min-h-[600px]">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <h2 className="text-xl font-bold text-slate-800">Calificaciones</h2>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setTerm(1)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                term === 1
                  ? "bg-white text-indigo-700 shadow-sm"
                  : "text-slate-500 hover:text-indigo-500"
              }`}
            >
              1º Cuatrimestre
            </button>
            <button
              onClick={() => setTerm(2)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                term === 2
                  ? "bg-white text-indigo-700 shadow-sm"
                  : "text-slate-500 hover:text-indigo-500"
              }`}
            >
              2º Cuatrimestre
            </button>
          </div>
          <Button variant="secondary" className="py-2 px-4 text-sm">
            Descargar Boletín
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse table-fixed min-w-[800px]">
            {" "}
            {/* Aumentado min-width para evitar solapamiento */}
            <thead>
              <tr className="text-slate-500 text-base border-b border-slate-100">
                <th className="pb-4 pl-4 font-medium w-auto">Asignatura</th>
                <th className="pb-4 font-medium w-24 text-center">Nota</th>
                <th className="pb-4 font-medium w-40 text-center">
                  Estado
                </th>{" "}
                {/* Aumentado ancho de columna Estado */}
                <th className="pb-4 pr-4 font-medium text-right w-56">
                  Acción
                </th>{" "}
                {/* Aumentado ancho de columna Acción */}
              </tr>
            </thead>
            <tbody className="text-slate-700 text-base">
              {currentGrades.map((g) => (
                <tr
                  key={g.id}
                  className={`border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors ${
                    g.grade < 5 ? "bg-red-50/30" : ""
                  }`}
                >
                  <td className="py-4 pl-4 font-medium">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-1 h-8 rounded-full ${
                          g.grade < 5 ? "bg-red-400" : "bg-teal-400"
                        }`}
                      ></div>
                      <div>
                        <span className="block truncate max-w-[150px] sm:max-w-none font-semibold text-slate-800">
                          {g.subject}
                        </span>
                        <span className="text-sm text-slate-500 italic block truncate max-w-[150px] sm:max-w-none">
                          "{g.feedback}"
                        </span>
                      </div>
                    </div>
                  </td>
                  <td
                    className={`py-4 font-bold text-xl text-center w-24 ${
                      g.grade < 5 ? "text-red-600" : "text-teal-600"
                    }`}
                  >
                    {g.grade}
                  </td>
                  <td className="py-4 text-sm text-center w-40">
                    {" "}
                    {/* Aumentado ancho */}
                    {g.grade < 5 ? (
                      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-md text-sm font-bold whitespace-nowrap">
                        Necesita mejorar
                      </span>
                    ) : (
                      <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-md text-sm font-bold">
                        Aprobado
                      </span>
                    )}
                  </td>
                  <td className="py-4 pr-4 text-right w-56">
                    {" "}
                    {/* Aumentado ancho */}
                    {g.grade < 5 && g.subject === "Lengua Castellana" ? (
                      <Button
                        variant="danger"
                        className="w-full h-11 justify-center text-sm shadow-none px-2"
                        onClick={() => setShowModal(true)}
                      >
                        Solicitar Refuerzo
                      </Button>
                    ) : g.hasRequestedHelp ? (
                      <Button
                        variant="secondary"
                        className="w-full h-11 justify-center text-sm shadow-none bg-slate-100 text-slate-400 cursor-default px-2 border"
                      >
                        Gestionar Refuerzo
                      </Button>
                    ) : (
                      <Button
                        variant="primary"
                        className="w-full h-11 justify-center text-sm shadow-none bg-indigo-600 px-2"
                        onClick={() => setShowModal(true)}
                      >
                        Solicitar Refuerzo
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      {showModal && (
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-20 rounded-xl">
          <Card className="w-96 animate-in fade-in zoom-in duration-200 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-800 mb-2">
              Solicitar Refuerzo
            </h3>
            <p className="text-slate-500 text-sm mb-4">
              Elige un horario disponible:
            </p>
            <div className="space-y-2 mb-6">
              <button className="w-full text-left p-3 rounded-lg border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50 transition-all text-sm font-medium text-slate-700">
                Martes 17:00 - 18:00
              </button>
              <button className="w-full text-left p-3 rounded-lg border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50 transition-all text-sm font-medium text-slate-700">
                Jueves 16:00 - 17:00
              </button>
            </div>
            <div className="flex gap-2">
              <Button
                className="flex-1 py-2"
                onClick={() => setShowModal(false)}
              >
                Confirmar
              </Button>
              <Button
                variant="secondary"
                className="flex-1 py-2"
                onClick={() => setShowModal(false)}
              >
                Cancelar
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

// 7. RECURSOS (MODIFICADO: Textos más grandes)
const Resources = () => {
  const [activeSubject, setActiveSubject] = useState("bio");
  return (
    <div className="flex h-[calc(100vh-7rem)] bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden">
      <aside className="w-64 bg-slate-50 border-r border-slate-200 overflow-y-auto hidden md:block">
        <div className="p-4">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">
            Mis Asignaturas
          </h3>
          <div className="space-y-1">
            {mockData.subjectsList.map((subj) => (
              <button
                key={subj.id}
                onClick={() => setActiveSubject(subj.id)}
                className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-base transition-colors ${
                  activeSubject === subj.id
                    ? "bg-white text-indigo-700 font-medium shadow-sm"
                    : "text-slate-600 hover:bg-white/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <FolderIcon
                    size={20}
                    className={
                      activeSubject === subj.id
                        ? "text-indigo-500"
                        : "text-slate-400"
                    }
                  />{" "}
                  {subj.name}
                </div>
                <span
                  className={
                    activeSubject === subj.id
                      ? "text-yellow-400"
                      : "text-slate-300"
                  }
                >
                  <StarIcon size={18} filled={activeSubject === subj.id} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </aside>
      <main className="flex-1 p-6 overflow-y-auto bg-white">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <span className="text-slate-400 font-normal">
            Recursos Bachillerato's Mind /
          </span>{" "}
          {mockData.subjectsList.find((s) => s.id === activeSubject)?.name}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockData.resources.filter((r) => r.subjectId === activeSubject)
            .length > 0 ? (
            mockData.resources
              .filter((r) => r.subjectId === activeSubject)
              .map((res) => (
                <div
                  key={res.id}
                  className="border border-slate-100 rounded-xl p-4 hover:shadow-md cursor-pointer transition-shadow flex items-center gap-4"
                >
                  <div
                    className={`p-3 rounded-lg ${
                      res.type === "PDF"
                        ? "bg-red-50 text-red-500"
                        : res.type === "Video"
                        ? "bg-blue-50 text-blue-500"
                        : "bg-amber-50 text-amber-500"
                    }`}
                  >
                    {res.type === "PDF" ? (
                      <FileTextIcon size={24} />
                    ) : res.type === "Video" ? (
                      <VideoIcon size={24} />
                    ) : (
                      <ImageIcon size={24} />
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 text-base">
                      {res.title}
                    </p>
                    <p className="text-sm text-slate-400">
                      {res.size} • {res.author}
                    </p>
                  </div>
                </div>
              ))
          ) : (
            <div className="col-span-3 text-center py-12 text-slate-400">
              <p>No hay recursos disponibles en esta carpeta.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

// 8. NOTICIAS
const News = () => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
    <div className="lg:col-span-2 space-y-8">
      <Card className="overflow-hidden border-0 shadow-lg" noPadding>
        <div className="h-64 w-full relative">
          <img
            src="https://placehold.co/800x400/00897B/ffffff?text=EBAU+2025+Confirmada"
            alt="Noticia Destacada"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-4 left-6 text-white">
            <div className="flex items-center gap-2 mb-2">
              <NewsIcon size={18} />
              <span className="font-bold text-sm uppercase tracking-wide">
                Actualidad Académica
              </span>
            </div>
          </div>
        </div>
        <div className="p-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            Fechas EBAU 2025 Publicadas
          </h2>
          <p className="text-slate-600 mb-6 leading-relaxed text-lg">
            El ministerio ha confirmado las fechas oficiales para la
            convocatoria ordinaria. Se han establecido nuevos criterios de
            corrección para las asignaturas de ciencias.
          </p>
          <Button variant="ghost" className="pl-0 text-indigo-700 font-bold">
            Leer noticia completa <ChevronRightIcon size={18} />
          </Button>
        </div>
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="hover:shadow-md transition-shadow">
            <span className="text-xs text-slate-400 mb-2 block">
              Hace 2 horas
            </span>
            <h3 className="font-bold text-slate-800 mb-2 text-lg">
              Taller de Gestión del Estrés {i}
            </h3>
            <p className="text-sm text-slate-500 mb-4 line-clamp-2">
              Aprende técnicas de respiración y organización para afrontar los
              exámenes finales con calma.
            </p>
            <span className="text-xs text-indigo-600 font-bold cursor-pointer uppercase tracking-wide">
              Leer más
            </span>
          </Card>
        ))}
      </div>
    </div>
    <div className="lg:col-span-1 space-y-6">
      <Card>
        <h3 className="font-bold text-slate-800 mb-4">Enlaces Rápidos</h3>
        <ul className="space-y-3 text-sm text-slate-600">
          <li className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
            <ChevronRightIcon size={14} /> Calendario Escolar
          </li>
          <li className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
            <ChevronRightIcon size={14} /> Menú Comedor
          </li>
          <li className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
            <ChevronRightIcon size={14} /> Justificantes de Falta
          </li>
          <li className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
            <ChevronRightIcon size={14} /> Biblioteca Virtual
          </li>
        </ul>
      </Card>
    </div>
  </div>
);

// 9. CONFIGURACIÓN
const SettingsScreen = () => (
  <div className="max-w-3xl mx-auto space-y-6">
    <Card>
      <div className="flex justify-between items-start mb-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <SettingsIcon size={20} /> Configuración Personal
        </h2>
        <div className="flex items-center gap-3">
          <img
            src={currentUser.avatar}
            alt="Avatar"
            className="w-12 h-12 rounded-full border border-slate-200"
          />
          <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors">
            Cambiar foto
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Input
          label="Nombre"
          placeholder={currentUser.name}
          defaultValue="Lucía"
        />
        <Input label="Apellidos" placeholder="López" defaultValue="López" />
        <Input label="Fecha Nacimiento" type="date" />
        <Input label="Teléfono" defaultValue="600 000 000" />
      </div>
      <Input
        label="Email"
        placeholder="lucia@email.com"
        defaultValue="lucia@email.com"
      />
      <div className="mb-4">
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Rama
        </label>
        <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white">
          <option>Ciencias y Tecnología</option>
          <option>Humanidades</option>
        </select>
      </div>
      <div className="flex justify-end">
        <Button className="py-2">Guardar Cambios</Button>
      </div>
    </Card>
    <Card>
      <h3 className="font-bold text-slate-800 mb-4">Notificaciones</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="bg-slate-200 p-2 rounded-lg">
              <MessageIcon size={18} />
            </div>
            <span className="text-slate-700 font-medium">
              Notificaciones por Email
            </span>
          </div>
          <div className="w-12 h-6 bg-slate-300 rounded-full relative cursor-pointer transition-colors">
            <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 shadow-sm"></div>
          </div>
        </div>
        <div className="flex items-center justify-between p-4 bg-teal-50 rounded-xl border border-teal-100">
          <div className="flex items-center gap-3">
            <div className="bg-teal-200 p-2 rounded-lg text-teal-800">
              <PhoneIcon size={18} />
            </div>
            <div>
              <span className="text-slate-800 font-bold block">WhatsApp</span>
              <span className="text-xs text-teal-700">
                Canal preferido para avisos urgentes
              </span>
            </div>
          </div>
          <div className="w-12 h-6 bg-teal-600 rounded-full relative cursor-pointer">
            <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 shadow-sm"></div>
          </div>
        </div>
      </div>
    </Card>
  </div>
);

// 11. TIENDA
const Shop = ({
  isLoggedIn,
  onLoginRedirect,
}: {
  isLoggedIn: boolean;
  onLoginRedirect: () => void;
}) => (
  <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {mockData.shopItems.map((item) => (
        <Card
          key={item.id}
          className="group cursor-pointer hover:shadow-xl transition-all"
          noPadding
        >
          <div className="aspect-[3/4] bg-slate-200 rounded-t-xl relative overflow-hidden flex items-center justify-center">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
            {item.tag && (
              <div
                className={`absolute top-3 right-3 text-[10px] font-bold px-2 py-1 rounded shadow-sm uppercase tracking-wide ${
                  item.tag === "Oferta"
                    ? "bg-red-100 text-red-700"
                    : "bg-yellow-100 text-yellow-800"
                }`}
              >
                {item.tag}
              </div>
            )}
          </div>
          <div className="p-4">
            <h3 className="font-bold text-slate-800 text-sm mb-1 line-clamp-2 h-10 leading-tight">
              {item.title}
            </h3>
            <p className="text-xs text-slate-500 mb-3">{item.author}</p>
            <div className="flex items-center justify-between mt-2">
              <p className="text-teal-700 font-bold text-lg">{item.price}</p>
              {isLoggedIn ? (
                <button className="bg-indigo-50 text-indigo-700 p-2 rounded-lg hover:bg-indigo-100 transition-colors">
                  <ShopIcon size={18} />
                </button>
              ) : (
                <Button
                  variant="secondary"
                  className="py-1 px-3 text-xs"
                  onClick={onLoginRedirect}
                >
                  Comprar
                </Button>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

// 12. CONTACTO (RESTAURADO)
const Contact = () => (
  <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card className="h-full flex flex-col">
        <h2 className="text-xl font-bold text-slate-800 mb-6">
          Información del Centro
        </h2>
        <div className="space-y-6 text-slate-600 flex-grow">
          <div className="flex items-start gap-4">
            <div className="bg-teal-50 p-3 rounded-lg text-teal-600">
              <MapPinIcon />
            </div>
            <div>
              <p className="font-bold text-slate-800">Dirección</p>
              <p>C/ Xàtiva, 24, 46002 Valencia</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="bg-teal-50 p-3 rounded-lg text-teal-600">
              <MailIcon />
            </div>
            <div>
              <p className="font-bold text-slate-800">Email</p>
              <p>secretaria@bachilleratosmind.es</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="bg-teal-50 p-3 rounded-lg text-teal-600">
              <PhoneIcon />
            </div>
            <div>
              <p className="font-bold text-slate-800">Teléfono</p>
              <p>96 333 44 55</p>
            </div>
          </div>
        </div>
        <div className="mt-6 rounded-lg overflow-hidden shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop"
            alt="Fachada del Centro de Estudios Bachillerato's Mind"
            className="w-full h-48 object-cover"
          />
        </div>
        <div className="mt-8 pt-6 border-t border-slate-100">
          <h3 className="font-bold text-slate-800 mb-4">Síguenos</h3>
          <div className="flex gap-4">
            <div className="p-3 bg-slate-100 rounded-full text-slate-600 hover:bg-black hover:text-white transition-colors cursor-pointer">
              <XIcon size={20} />
            </div>
            <div className="p-3 bg-slate-100 rounded-full text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors cursor-pointer">
              <InstagramIcon size={20} />
            </div>
            <div className="p-3 bg-slate-100 rounded-full text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors cursor-pointer">
              <FacebookIcon size={20} />
            </div>
          </div>
        </div>
      </Card>
      <div className="space-y-6">
        <Card>
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <MailIcon size={20} className="text-indigo-600" /> Contactar con
            Secretaría
          </h3>
          <div className="space-y-4">
            <Input
              label="Asunto"
              placeholder="Ej: Justificante médico, Pago excursión..."
            />
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Adjuntar Documento
              </label>
              <div className="border border-slate-200 rounded-xl px-4 py-2 flex items-center gap-2 bg-slate-50 text-slate-500 text-sm cursor-pointer hover:bg-slate-100">
                <PaperclipIcon size={16} /> Seleccionar archivo...
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Mensaje (Opcional)
              </label>
              <textarea
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-600 outline-none transition-all h-24 resize-none"
                placeholder="Escribe aquí tu consulta..."
              ></textarea>
            </div>
            <div className="flex justify-end">
              <Button variant="primary" icon={SendIcon} className="py-2">
                Enviar a Secretaría
              </Button>
            </div>
          </div>
        </Card>
        <Card className="bg-indigo-50 border-indigo-100 p-6">
          <h3 className="text-xl font-bold text-indigo-900 mb-2">
            Departamento de Orientación
          </h3>
          <p className="text-indigo-700 text-sm mb-4">
            ¿Dudas sobre el futuro? Pide cita con nuestros psicopedagogos.
          </p>
          <Button className="w-full bg-indigo-700 shadow-none py-2">
            Solicitar Orientación
          </Button>
        </Card>
      </div>
    </div>
  </div>
);

// 10. LOGOUT SUCCESS SCREEN
const LogoutSuccess = ({ onLogin }: any) => (
  <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4 text-center animate-in fade-in duration-500">
    <div className="w-32 h-32 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mb-8 shadow-xl">
      <img
        src="https://placehold.co/200x200/00897B/ffffff?text=Hasta+Pronto"
        alt="Logout"
        className="w-full h-full rounded-full object-cover opacity-80"
      />
    </div>
    <h2 className="text-3xl font-bold text-slate-800 mb-2">
      Sesión cerrada correctamente
    </h2>
    <p className="text-slate-500 mb-8 text-lg">
      ¡Descansa, Lucía! Mañana será otro día productivo.
    </p>
    <Button onClick={onLogin} className="shadow-lg py-3">
      Volver a Iniciar Sesión
    </Button>
  </div>
);

// --- 6. LAYOUT PRINCIPAL (MODIFICADO: Textos grandes en menú, estructura restaurada)
const MainLayout = ({
  children,
  currentScreen,
  setScreen,
  user,
  isLoggedIn,
  onLogout,
}: any) => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "dashboard", label: "Inicio", icon: DashboardIcon },
    { id: "grades", label: "Notas", icon: GradeIcon },
    { id: "messages", label: "Mensajes", icon: MessageIcon },
    { id: "resources", label: "Recursos", icon: FolderIcon },
    { id: "news", label: "Noticias", icon: NewsIcon },
    { id: "shop", label: "Tienda", icon: ShopIcon },
    { id: "contact", label: "Contacto", icon: PhoneIcon },
  ];

  const publicNavItems = [
    { id: "landing", label: "Inicio", icon: DashboardIcon },
    { id: "shop", label: "Tienda", icon: ShopIcon },
    { id: "contact", label: "Contacto", icon: PhoneIcon },
    { id: "login", label: "Login", icon: UserIcon },
  ];

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800">
      <header className="fixed top-0 left-0 right-0 h-20 bg-white border-b border-slate-200 z-50 px-4 lg:px-8 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-slate-500 hover:text-slate-700 focus:outline-none"
          >
            {isMobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
          </button>
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setScreen(isLoggedIn ? "dashboard" : "landing")}
          >
            <div className="bg-teal-600 text-white p-2 rounded-lg shadow-md group-hover:bg-teal-700 transition-colors">
              <GradeIcon size={20} />
            </div>
            <span className="font-bold text-lg tracking-tight hidden sm:block text-slate-800">
              Bachillerato's Mind
            </span>
          </div>
        </div>
        <nav className="hidden lg:flex items-center gap-2 h-full">
          {isLoggedIn ? (
            navItems.map((item) => (
              // MODIFICADO: text-base en lugar de text-sm
              <button
                key={item.id}
                onClick={() => setScreen(item.id)}
                className={`px-4 py-2 rounded-lg text-base font-medium transition-all flex items-center gap-2 ${
                  currentScreen === item.id
                    ? "bg-teal-50 text-teal-700 shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <item.icon size={16} /> {item.label}
              </button>
            ))
          ) : (
            <div className="flex items-center gap-2 h-full">
              {/* MODIFICADO: text-base en lugar de text-sm */}
              <button
                onClick={() => setScreen("landing")}
                className="px-4 py-2 rounded-lg text-base font-medium text-slate-500 hover:bg-slate-50 flex items-center justify-center h-10"
              >
                Inicio
              </button>
              <button
                onClick={() => setScreen("shop")}
                className="px-4 py-2 rounded-lg text-base font-medium text-slate-500 hover:bg-slate-50 flex items-center justify-center h-10"
              >
                Tienda
              </button>
              <button
                onClick={() => setScreen("contact")}
                className="px-4 py-2 rounded-lg text-base font-medium text-slate-500 hover:bg-slate-50 flex items-center justify-center h-10"
              >
                Contacto
              </button>
            </div>
          )}
        </nav>
        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <>
              <button className="text-slate-400 hover:text-indigo-600 transition-colors relative">
                <BellIcon size={20} />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <div className="relative">
                <button
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center gap-3 hover:bg-slate-50 p-1.5 rounded-xl transition-colors border border-transparent hover:border-slate-200"
                >
                  <div className="text-left hidden md:flex flex-col items-start justify-center mr-1">
                    <span className="text-sm font-bold text-slate-800 leading-none mb-0.5">
                      {user.name}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium leading-none">
                      {user.course}
                    </span>
                  </div>
                  <img
                    src={user.avatar}
                    alt="Avatar"
                    className="w-9 h-9 rounded-full border border-slate-200 shadow-sm"
                  />
                </button>
                {isProfileMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-2 animate-in fade-in zoom-in duration-150 z-50">
                    <button
                      onClick={() => {
                        setScreen("settings");
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                    >
                      <SettingsIcon size={16} /> Configuración
                    </button>
                    <div className="h-px bg-slate-100 my-1" />
                    <button
                      onClick={onLogout}
                      className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 font-medium"
                    >
                      <LogoutIcon size={16} /> Cerrar Sesión
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            // MODIFICADO: text-base en lugar de text-sm
            <Button
              onClick={() => setScreen("login")}
              className="shadow-none py-2 flex items-center h-10 text-base"
            >
              Acceso Alumnos
            </Button>
          )}
        </div>
      </header>
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-black/25 backdrop-blur-sm transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
          <nav className="relative bg-white w-64 max-w-[80%] h-full shadow-xl py-6 px-4 flex flex-col overflow-y-auto transition-transform transform translate-x-0">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-bold text-lg text-slate-800">Menú</h2>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-500 hover:text-slate-700 focus:outline-none"
              >
                <XIcon size={24} />
              </button>
            </div>
            <div className="space-y-1">
              {(isLoggedIn ? navItems : publicNavItems).map((item) => (
                // MODIFICADO: text-base en lugar de text-sm
                <button
                  key={item.id}
                  onClick={() => {
                    setScreen(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full px-4 py-3 rounded-lg text-base font-medium transition-all flex items-center gap-3 ${
                    currentScreen === item.id
                      ? "bg-teal-50 text-teal-700 shadow-sm"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <item.icon size={18} /> {item.label}
                </button>
              ))}
            </div>
            {isLoggedIn && (
              <div className="mt-auto pt-6 border-t border-slate-100">
                {/* MODIFICADO: text-base en lugar de text-sm */}
                <button
                  onClick={() => {
                    setScreen("settings");
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full px-4 py-3 rounded-lg text-base font-medium text-slate-600 hover:bg-slate-50 flex items-center gap-3"
                >
                  <SettingsIcon size={18} /> Configuración
                </button>
                <button
                  onClick={onLogout}
                  className="w-full px-4 py-3 rounded-lg text-base font-medium text-red-600 hover:bg-red-50 flex items-center gap-3"
                >
                  <LogoutIcon size={18} /> Cerrar Sesión
                </button>
              </div>
            )}
            {!isLoggedIn && (
              <div className="mt-auto pt-6 border-t border-slate-100">
                <p className="text-xs text-center text-slate-400">
                  Bachillerato's Mind v1.0
                </p>
              </div>
            )}
          </nav>
        </div>
      )}
      {/* RESTAURADO: Sin flex-col para evitar compresión */}
      <main className="pt-28 pb-12 px-4 lg:px-8 max-w-7xl mx-auto min-h-[calc(100vh-5rem)]">
        {children}
      </main>
    </div>
  );
};

// --- 7. APP PRINCIPAL ---

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<Screen>("landing");

  const renderScreen = () => {
    if (!isLoggedIn) {
      switch (currentScreen) {
        case "landing":
          return <LandingScreen />;
        case "contact":
          return <Contact />;
        case "shop":
          return (
            <Shop
              isLoggedIn={false}
              onLoginRedirect={() => setCurrentScreen("login")}
            />
          );
        case "login":
          return (
            <LoginScreen
              onLogin={() => {
                setIsLoggedIn(true);
                setCurrentScreen("dashboard");
              }}
              onGoRegister={() => setCurrentScreen("register")}
            />
          );
        case "register":
          return <RegisterScreen onBack={() => setCurrentScreen("login")} />;
        default:
          return <LandingScreen />;
      }
    }
    switch (currentScreen) {
      case "dashboard":
        return <Dashboard />;
      case "messages":
        return <Messages />;
      case "grades":
        return <Grades />;
      case "resources":
        return <Resources />;
      case "news":
        return <News />;
      case "settings":
        return <SettingsScreen />;
      case "shop":
        return <Shop isLoggedIn={true} onLoginRedirect={() => {}} />;
      case "contact":
        return <Contact />;
      default:
        return <Dashboard />;
    }
  };

  if (currentScreen === "logout_success")
    return (
      <LogoutSuccess
        onLogin={() => {
          setIsLoggedIn(false);
          setCurrentScreen("login");
        }}
      />
    );

  return (
    <MainLayout
      currentScreen={currentScreen}
      setScreen={setCurrentScreen}
      user={currentUser}
      isLoggedIn={isLoggedIn}
      onLogout={() => setCurrentScreen("logout_success")}
    >
      {renderScreen()}
    </MainLayout>
  );
}
