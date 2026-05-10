"use client";

import { useEffect, useRef, useState } from "react";
import type { ElementType, ReactNode } from "react";
import {
  MapPin,
  QrCode,
  WifiOff,
  ShieldCheck,
  Database,
  Navigation,
  Route,
  Smartphone,
  Download,
  Eye,
  FileText,
  Users,
  Building2,
  Rocket,
  CheckCircle2,
  Menu,
  X,
  Landmark,
  Compass,
  Layers,
  PlayCircle,
  Sparkles,
  BarChart3,
  Maximize2,
  ImageOff,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const navItems = [
  "Home",
  "Overview",
  "Problem",
  "Solution",
  "Features",
  "Architecture",
  "Demo",
  "Results",
  "Commercialization",
  "Pricing",
  "Roadmap",
  "Resources",
  "Team",
];

const features: {
  icon: ElementType;
  title: string;
  text: string;
}[] = [
  {
    icon: Navigation,
    title: "Real-Time Location Tracking",
    text: "Tracks visitor movement using Android Fused Location Provider for responsive outdoor location guidance.",
  },
  {
    icon: MapPin,
    title: "Geofenced Heritage Zones",
    text: "Detects when visitors enter predefined Sigiriya locations and triggers contextual heritage content.",
  },
  {
    icon: QrCode,
    title: "QR Visit Verification",
    text: "Confirms physical visits at selected points of interest using QR code scanning.",
  },
  {
    icon: Route,
    title: "Interactive Explanation Map",
    text: "Displays current position, heritage markers, visited places, and unvisited locations.",
  },
  {
    icon: WifiOff,
    title: "Offline Data Handling",
    text: "Stores user interactions locally during low connectivity and syncs later when online.",
  },
  {
    icon: Database,
    title: "Firebase Synchronization",
    text: "Supports authentication, real-time data storage, visit records, and progress synchronization.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Authentication",
    text: "Uses Firebase Authentication to manage users and protect individual exploration data.",
  },
  {
    icon: Smartphone,
    title: "Mobile Heritage Experience",
    text: "Designed as an Android-based smart tourism companion for heritage site exploration.",
  },
];

const results = [
  {
    label: "Ease of Use",
    value: "4.5",
    percentage: 90,
    desc: "Simple and understandable interface",
  },
  {
    label: "Navigation",
    value: "4.3",
    percentage: 86,
    desc: "Clear movement and map guidance",
  },
  {
    label: "System Accuracy",
    value: "4.2",
    percentage: 84,
    desc: "Reliable outdoor location detection",
  },
  {
    label: "User Satisfaction",
    value: "4.6",
    percentage: 92,
    desc: "Strong visitor experience feedback",
  },
];

const pricing = [
  {
    name: "Basic Heritage Site",
    price: "$19",
    desc: "For small museums, pilot projects, and single-location heritage experiences.",
    features: [
      "Up to 10 heritage locations",
      "QR code setup",
      "Basic interactive map",
      "Firebase sync",
      "Visitor progress tracking",
      "Basic support",
    ],
  },
  {
    name: "Standard Smart Tourism",
    price: "$35",
    desc: "For medium heritage sites and cultural attractions.",
    features: [
      "Up to 30 heritage locations",
      "Geofencing support",
      "QR management",
      "Offline synchronization",
      "Multilingual content support",
      "Monthly usage report",
    ],
    highlight: true,
  },
  {
    name: "Premium Multi-Site",
    price: "$49",
    desc: "For tourism boards, multi-site operators, and cultural networks.",
    features: [
      "Up to 3 connected heritage sites",
      "Admin dashboard concept",
      "Visitor analytics",
      "Media-rich explanations",
      "QR campaign management",
      "Priority support",
    ],
  },
];

const roadmap = [
  {
    phase: "Phase 01",
    title: "Accuracy Improvement & Field Testing",
    text: "Improve GPS/geofence tuning and test with a larger number of real visitors under actual site conditions.",
  },
  {
    phase: "Phase 02",
    title: "Multilingual Support & Audio Guides",
    text: "Add Sinhala, Tamil, English, and audio explanation support for wider accessibility.",
  },
  {
    phase: "Phase 03",
    title: "AR Heritage Content",
    text: "Introduce augmented reality content to visualize historical structures and cultural stories.",
  },
  {
    phase: "Phase 04",
    title: "Visitor Analytics Dashboard",
    text: "Provide heritage managers with insights into popular routes, visitor flow, and engagement patterns.",
  },
  {
    phase: "Phase 05",
    title: "Multi-Site Expansion",
    text: "Scale to Anuradhapura, Polonnaruwa, Dambulla, Galle Fort, and other Sri Lankan heritage sites.",
  },
  {
    phase: "Phase 06",
    title: "Tourism Partnerships",
    text: "Partner with tourism boards, cultural institutions, museums, and smart tourism platforms.",
  },
];

const architectureImages = [
  {
    src: "/images/system-overview.png",
    title: "System Overview",
  },
  {
    src: "/images/system-architecture.png",
    title: "System Architecture",
  },
  {
    src: "/images/location-workflow.png",
    title: "Location Tracking Workflow",
  },
  {
    src: "/images/geofencing-workflow.png",
    title: "Geofencing Detection Process",
  },
  {
    src: "/images/qr-workflow.png",
    title: "QR Code Verification Workflow",
  },
  {
    src: "/images/firebase-structure.png",
    title: "Firebase Database Structure",
  },
];

const resources = [
  {
    title: "Final Thesis",
    type: "Research PDF",
    description:
      "Complete final research thesis explaining the problem, methodology, implementation, testing, results, limitations, and future recommendations.",
    viewUrl: "/resources/final-thesis.pdf",
    downloadUrl: "/resources/final-thesis.pdf",
    available: true,
  },
  {
  title: "Presentation Slides",
  type: "Presentation PDF + PPTX",
  description:
    "Final presentation slides summarizing the research project, prototype, results, and commercialization profile.",
  viewUrl: "/resources/presentation-slides.pdf",
  downloadUrl: "/resources/presentation-slides.pptx",
  available: true,
},
  {
    title: "Research Abstract",
    type: "Summary PDF",
    description:
      "Short academic abstract presenting the research problem, aim, methodology, results, and smart heritage tourism value.",
    viewUrl: "/resources/research-abstract.pdf",
    downloadUrl: "/resources/research-abstract.pdf",
    available: true,
  },
  {
    title: "Project Brochure",
    type: "Commercial Profile PDF",
    description:
      "Public-facing brochure presenting Sigiriya GuideX as a smart heritage tourism product with features, benefits, pricing, and roadmap.",
    viewUrl: "/resources/project-brochure.pdf",
    downloadUrl: "/resources/project-brochure.pdf",
    available: true,
  },
  {
    title: "User Manual",
    type: "Guide PDF",
    description:
      "Step-by-step guide explaining how users access the app, use the map, scan QR codes, track progress, and use offline features.",
    viewUrl: "/resources/user-manual.pdf",
    downloadUrl: "/resources/user-manual.pdf",
    available: true,
  },
  {
    title: "Technical Documentation",
    type: "System PDF",
    description:
      "Technical documentation covering architecture, location tracking, geofencing, QR verification, Firebase integration, offline sync, and testing.",
    viewUrl: "/resources/technical-docs.pdf",
    downloadUrl: "/resources/technical-docs.pdf",
    available: true,
  },
];

const solutionSteps: {
  step: string;
  icon: ElementType;
}[] = [
  { step: "Open App", icon: Compass },
  { step: "Track Location", icon: Navigation },
  { step: "Detect Zone", icon: MapPin },
  { step: "Scan QR", icon: QrCode },
  { step: "Show Explanation", icon: Layers },
];

type ModalImage = {
  src: string;
  title: string;
};

function SectionBadge({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 inline-flex rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-300 shadow-[0_0_30px_rgba(16,185,129,0.12)]">
      {children}
    </div>
  );
}

function SectionTitle({
  badge,
  title,
  text,
}: {
  badge: string;
  title: string;
  text?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.25 }}
      className="mx-auto mb-14 max-w-3xl text-center"
    >
      <SectionBadge>{badge}</SectionBadge>
      <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-5 text-lg leading-8 text-gray-400">{text}</p>}
    </motion.div>
  );
}

function SmartImage({
  src,
  alt,
  className,
  fallbackName,
}: {
  src: string;
  alt: string;
  className: string;
  fallbackName: string;
}) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-400/30 bg-emerald-500/5 p-6 text-center">
        <ImageOff className="h-10 w-10 text-emerald-300" />
        <p className="mt-3 text-sm font-bold text-white">Image not found</p>
        <p className="mt-1 text-xs leading-5 text-gray-400">
          Add this file inside{" "}
          <span className="text-emerald-300">public/images</span>
        </p>
        <p className="mt-2 rounded-xl bg-black/40 px-3 py-2 text-xs text-emerald-300">
          {fallbackName}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
    />
  );
}

function ExpandButton({
  src,
  title,
  onOpen,
  iconOnly = false,
}: {
  src: string;
  title: string;
  onOpen: (image: ModalImage) => void;
  iconOnly?: boolean;
}) {
  return (
    <button
      onClick={() => onOpen({ src, title })}
      className={`absolute bottom-3 left-3 z-20 inline-flex items-center justify-center rounded-xl border border-emerald-400/40 bg-black/75 font-bold text-emerald-300 backdrop-blur-xl transition hover:bg-emerald-500 hover:text-black ${
        iconOnly ? "h-9 w-9 p-0" : "gap-1.5 px-2.5 py-1.5 text-xs"
      }`}
      aria-label={`View full ${title}`}
      title="View full"
    >
      <Maximize2 className="h-3.5 w-3.5" />
      {!iconOnly && "View Full"}
    </button>
  );
}

function DiagramCard({
  src,
  title,
  onOpen,
}: {
  src: string;
  title: string;
  onOpen: (image: ModalImage) => void;
}) {
  const fileName = src.replace("/images/", "");

  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className="group overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B1512] p-5 transition hover:border-emerald-400/60 hover:shadow-[0_0_55px_rgba(16,185,129,0.18)]"
    >
      <div className="relative flex h-[430px] items-center justify-center overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-black via-[#07110e] to-emerald-950/30 p-5">
        <SmartImage
          src={src}
          alt={`${title} blurred background`}
          fallbackName={fileName}
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-15 blur-2xl"
        />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.16),transparent_48%)]" />

        <SmartImage
          src={src}
          alt={title}
          fallbackName={fileName}
          className="relative z-10 max-h-[390px] w-auto max-w-full rounded-xl object-contain shadow-[0_0_45px_rgba(0,0,0,0.65)]"
        />

        <div className="absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-black/70 to-transparent" />
        <ExpandButton src={src} title={title} onOpen={onOpen} />
      </div>

      <h3 className="mt-5 text-2xl font-black text-emerald-300">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-gray-400">
        Research diagram translated into a public-facing technical visual.
      </p>
    </motion.div>
  );
}

function ScreenshotCard({
  src,
  title,
  caption,
  onOpen,
}: {
  src: string;
  title: string;
  caption: string;
  onOpen: (image: ModalImage) => void;
}) {
  const fileName = src.replace("/images/", "");

  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className="group overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B1512] p-5 transition hover:border-emerald-400/60 hover:shadow-[0_0_55px_rgba(16,185,129,0.18)]"
    >
      <div className="relative flex h-[430px] items-center justify-center overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-black via-[#07110e] to-emerald-950/30 p-5">
        <SmartImage
          src={src}
          alt={`${title} blurred background`}
          fallbackName={fileName}
          className="absolute inset-0 h-full w-full scale-125 object-cover opacity-20 blur-2xl"
        />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.14),transparent_55%)]" />

        <div className="relative z-10 flex h-[390px] w-[210px] items-center justify-center overflow-hidden rounded-[2rem] border border-white/15 bg-black p-2 shadow-[0_0_45px_rgba(0,0,0,0.75)]">
          <SmartImage
            src={src}
            alt={title}
            fallbackName={fileName}
            className="h-full w-full rounded-[1.5rem] object-contain"
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-black/70 to-transparent" />
        <ExpandButton src={src} title={title} onOpen={onOpen} />
      </div>

      <h3 className="mt-5 text-2xl font-black text-emerald-300">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-gray-400">{caption}</p>
    </motion.div>
  );
}

function WideImageCard({
  src,
  title,
  caption,
  onOpen,
}: {
  src: string;
  title: string;
  caption: string;
  onOpen: (image: ModalImage) => void;
}) {
  const fileName = src.replace("/images/", "");

  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className="group overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B1512] p-5 transition hover:border-emerald-400/60 hover:shadow-[0_0_55px_rgba(16,185,129,0.18)]"
    >
      <div className="relative flex h-[430px] items-center justify-center overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-black via-[#07110e] to-emerald-950/30 p-5">
        <SmartImage
          src={src}
          alt={`${title} blurred background`}
          fallbackName={fileName}
          className="absolute inset-0 h-full w-full scale-125 object-cover opacity-20 blur-2xl"
        />

        <SmartImage
          src={src}
          alt={title}
          fallbackName={fileName}
          className="relative z-10 max-h-[350px] w-auto max-w-full rounded-xl object-contain shadow-[0_0_45px_rgba(0,0,0,0.75)]"
        />

        <div className="absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-black/70 to-transparent" />
        <ExpandButton src={src} title={title} onOpen={onOpen} />
      </div>

      <h3 className="mt-5 text-2xl font-black text-emerald-300">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-gray-400">{caption}</p>
    </motion.div>
  );
}

function QRTestingGallery({
  onOpen,
}: {
  onOpen: (image: ModalImage) => void;
}) {
  const images = [
    {
      src: "/images/qr-testing-1.jpg",
      title: "QR Code Testing 1",
    },
    {
      src: "/images/qr-testing-2.jpg",
      title: "QR Code Testing 2",
    },
    {
      src: "/images/qr-testing-3.jpg",
      title: "QR Code Testing 3",
    },
  ];

  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className="group overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B1512] p-5 transition hover:border-emerald-400/60 hover:shadow-[0_0_55px_rgba(16,185,129,0.18)]"
    >
      <div className="grid h-[430px] grid-cols-2 gap-3 overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-black via-[#07110e] to-emerald-950/30 p-4">
        <div className="relative overflow-hidden rounded-2xl bg-black/60">
          <SmartImage
            src={images[0].src}
            alt={images[0].title}
            fallbackName="qr-testing-1.jpg"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <ExpandButton
            src={images[0].src}
            title={images[0].title}
            onOpen={onOpen}
            iconOnly
          />
        </div>

        <div className="grid gap-3">
          {images.slice(1).map((image) => (
            <div
              key={image.src}
              className="relative overflow-hidden rounded-2xl bg-black/60"
            >
              <SmartImage
                src={image.src}
                alt={image.title}
                fallbackName={image.src.replace("/images/", "")}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <ExpandButton
                src={image.src}
                title={image.title}
                onOpen={onOpen}
                iconOnly
              />
            </div>
          ))}
        </div>
      </div>

      <h3 className="mt-5 text-2xl font-black text-emerald-300">
        QR Code Testing
      </h3>
      <p className="mt-2 text-sm leading-6 text-gray-400">
        QR scanning process during prototype testing and physical visit
        verification.
      </p>
    </motion.div>
  );
}

function ResourceCard({
  title,
  type,
  description,
  viewUrl,
  downloadUrl,
  available,
}: {
  title: string;
  type: string;
  description: string;
  viewUrl: string;
  downloadUrl: string;
  available: boolean;
}) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className={`rounded-[2rem] border p-6 transition ${
        available
          ? "border-white/10 bg-white/[0.04] hover:border-emerald-400/50 hover:bg-emerald-500/10 hover:shadow-[0_0_45px_rgba(16,185,129,0.16)]"
          : "border-white/10 bg-white/[0.025] opacity-75"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10">
          <FileText className="h-7 w-7 text-emerald-300" />
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            available
              ? "bg-emerald-500/15 text-emerald-300"
              : "bg-yellow-500/10 text-yellow-300"
          }`}
        >
          {available ? "Available" : "Coming Soon"}
        </span>
      </div>

      <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-emerald-300/80">
        {type}
      </p>

      <h3 className="mt-2 text-2xl font-black text-white">{title}</h3>

      <p className="mt-3 min-h-[78px] text-sm leading-6 text-gray-400">
        {description}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {available ? (
          <>
            <a
              href={viewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-3 text-sm font-bold text-emerald-300 transition hover:bg-emerald-500 hover:text-black"
            >
              <Eye className="h-4 w-4" />
              View
            </a>

            <a
              href={downloadUrl}
              download
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-bold text-black transition hover:bg-emerald-400"
            >
              <Download className="h-4 w-4" />
              Download
            </a>
          </>
        ) : (
          <>
            <button
              disabled
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold text-gray-500"
            >
              <Eye className="h-4 w-4" />
              View
            </button>

            <button
              disabled
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-2xl bg-white/5 px-4 py-3 text-sm font-bold text-gray-500"
            >
              <Download className="h-4 w-4" />
              Download
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
}

function ImageModal({
  image,
  onClose,
}: {
  image: ModalImage | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {image && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-[2rem] border border-emerald-400/30 bg-[#07110e] p-4 shadow-[0_0_90px_rgba(16,185,129,0.22)]"
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-sm text-emerald-300">Full View</p>
                <h3 className="text-xl font-bold text-white">{image.title}</h3>
              </div>
              <button
                onClick={onClose}
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:bg-emerald-500 hover:text-black"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex max-h-[75vh] items-center justify-center overflow-hidden rounded-2xl bg-black">
              <img
                src={image.src}
                alt={image.title}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ProgressBar({ percentage }: { percentage: number }) {
  return (
    <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-lime-300"
      />
    </div>
  );
}

export default function Home() {
  const [open, setOpen] = useState(false);
  const [modalImage, setModalImage] = useState<ModalImage | null>(null);
  const demoVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = demoVideoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      {
        threshold: 0.45,
      }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#020806] text-white">
      <ImageModal image={modalImage} onClose={() => setModalImage(null)} />

      <div className="fixed inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[150px]" />
        <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-green-700/20 blur-[130px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08),transparent_35%)]" />

        <motion.div
          animate={{ y: [0, -30, 0], opacity: [0.25, 0.55, 0.25] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[8%] top-[25%] h-24 w-24 rounded-full border border-emerald-400/30 bg-emerald-400/10 blur-sm"
        />

        <motion.div
          animate={{ y: [0, 35, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[10%] top-[55%] h-32 w-32 rounded-full border border-green-300/20 bg-green-400/10 blur-sm"
        />

        <motion.div
          animate={{ x: [0, 25, 0], opacity: [0.15, 0.4, 0.15] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[18%] left-[30%] h-20 w-20 rounded-full border border-lime-300/20 bg-lime-400/10 blur-sm"
        />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:70px_70px]" />
      </div>

      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/55 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#home" className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: 8, scale: 1.06 }}
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/20 ring-1 ring-emerald-400/40"
            >
              <Landmark className="h-5 w-5 text-emerald-300" />
            </motion.div>
            <div>
              <p className="font-black leading-none text-white">
                Sigiriya GuideX
              </p>
              <p className="text-xs text-emerald-300">Smart Heritage Tourism</p>
            </div>
          </a>

          <div className="hidden items-center gap-5 text-sm text-gray-300 xl:flex">
            {navItems.slice(0, 12).map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="transition hover:text-emerald-300"
              >
                {item}
              </a>
            ))}
          </div>

          <a
            href="#resources"
            className="hidden rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-emerald-400 lg:block"
          >
            Downloads
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="rounded-xl border border-white/10 p-2 xl:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </nav>

        {open && (
          <div className="border-t border-white/10 bg-black px-5 py-4 xl:hidden">
            <div className="grid gap-3">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="text-gray-300 transition hover:text-emerald-300"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <section
        id="home"
        className="relative mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-20 pt-32"
      >
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <SectionBadge>SE4051 Research Project Digital Showcase</SectionBadge>

            <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Real-Time{" "}
              <span className="bg-gradient-to-r from-emerald-300 via-green-400 to-lime-300 bg-clip-text text-transparent">
                Heritage
              </span>{" "}
              Guidance
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
              A mobile-based heritage exploration system that tracks visitor
              location in real time, detects geofenced heritage zones, verifies
              physical visits using QR codes, and delivers context-aware
              explanations through an interactive map.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <motion.a
                whileHover={{ y: -4, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href="#demo"
                className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-6 py-4 font-bold text-black shadow-[0_0_45px_rgba(16,185,129,0.35)] transition hover:bg-emerald-400"
              >
                <PlayCircle className="h-5 w-5" />
                View Prototype
              </motion.a>
              <motion.a
                whileHover={{ y: -4, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href="#results"
                className="inline-flex items-center gap-2 rounded-2xl border border-emerald-400/40 bg-white/5 px-6 py-4 font-bold text-white transition hover:bg-emerald-500/10"
              >
                <BarChart3 className="h-5 w-5" />
                Explore Research Evidence
              </motion.a>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="mt-10 grid gap-4 sm:grid-cols-4"
            >
              {["Tracking", "Geofencing", "QR Verify", "Offline Sync"].map(
                (item) => (
                  <motion.div
                    variants={scaleIn}
                    whileHover={{ y: -6 }}
                    key={item}
                    className="rounded-2xl border border-emerald-400/20 bg-white/[0.04] p-4 text-center backdrop-blur"
                  >
                    <p className="text-xs uppercase tracking-widest text-gray-500">
                      Core
                    </p>
                    <p className="mt-1 font-bold text-emerald-300">{item}</p>
                  </motion.div>
                )
              )}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <motion.div
              animate={{ scale: [1, 1.04, 1], opacity: [0.45, 0.75, 0.45] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-[3rem] bg-emerald-500/20 blur-3xl"
            />

            <div className="relative rounded-[3rem] border border-emerald-400/30 bg-[#0B1512]/80 p-5 shadow-2xl backdrop-blur-xl">
              <div className="relative h-[520px] overflow-hidden rounded-[2.5rem] border border-white/10 bg-black">
                <SmartImage
                  src="/images/hero-sigiriya.jpg"
                  alt="Sigiriya heritage site"
                  fallbackName="hero-sigiriya.jpg"
                  className="h-full w-full rounded-[2.5rem] object-cover object-bottom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
              </div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="mt-5 rounded-3xl border border-emerald-400/30 bg-black/80 px-5 py-4 backdrop-blur-xl"
              >
                <p className="text-sm text-gray-400">Live System Flow</p>
                <p className="mt-1 whitespace-nowrap text-[11px] font-bold leading-6 text-emerald-300 sm:text-xs md:text-sm lg:text-[13px] xl:text-[15px]">
                  Location → Geofence → QR Verify → Explanation → Firebase Sync
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="overview" className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            badge="Project Overview"
            title="A Smart Tourism Platform for Context-Aware Heritage Exploration"
            text="Sigiriya GuideX transforms a year-long research project into a deployable public-facing digital heritage product."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 lg:col-span-2"
            >
              <h3 className="text-2xl font-bold">Research Identity</h3>
              <p className="mt-4 leading-8 text-gray-300">
                This project is based on the research title “Real-Time User
                Location Tracking and Explanation Map System for Heritage Site:
                A Case Study of Sigiriya”. It improves visitor navigation,
                heritage understanding, and exploration progress using mobile
                location intelligence and cloud-based synchronization.
              </p>
              <p className="mt-4 leading-8 text-gray-300">
                The system combines real-time location tracking, geofencing,
                QR-based visit verification, Firebase authentication, offline
                data handling, and an interactive explanation map to support
                smarter heritage exploration.
              </p>
            </motion.div>

            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-emerald-400/30 bg-emerald-500/10 p-8"
            >
              <h3 className="text-2xl font-bold">Project Details</h3>
              <div className="mt-5 space-y-3 text-sm text-gray-300">
                <p>
                  <span className="text-emerald-300">Researcher:</span> Herath
                  H.M.H.S
                </p>
                <p>
                  <span className="text-emerald-300">Project ID:</span>{" "}
                  25-26J-420
                </p>
                <p>
                  <span className="text-emerald-300">Domain:</span> Digital
                  Heritage / Smart Tourism
                </p>
                <p>
                  <span className="text-emerald-300">Case Study:</span>{" "}
                  Sigiriya, Sri Lanka
                </p>
                <p>
                  <span className="text-emerald-300">Platform:</span> Android
                  Mobile Application
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="problem" className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            badge="Problem & Need"
            title="Traditional Heritage Exploration Is Not Enough"
            text="Static boards and ordinary guided tours cannot always provide personalized, location-aware, and progress-based experiences for visitors."
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-5"
          >
            {[
              "Static information delivery",
              "Limited personalization",
              "Weak visit verification",
              "Connectivity issues",
              "No progress visibility",
            ].map((item, index) => (
              <motion.div
                variants={fadeUp}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 180, damping: 18 }}
                key={item}
                className="rounded-3xl border border-white/10 bg-[#0B1512] p-6 transition hover:border-emerald-400/40 hover:shadow-[0_0_35px_rgba(16,185,129,0.12)]"
              >
                <p className="mb-4 text-4xl font-black text-emerald-400/40">
                  0{index + 1}
                </p>
                <h3 className="text-lg font-bold">{item}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  Visitors need a clearer, more interactive, and reliable way to
                  explore complex heritage environments such as Sigiriya.
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="solution" className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            badge="Solution Overview"
            title="A Real-Time Explanation Map for Sigiriya"
            text="The system connects visitor movement, geofenced heritage zones, QR verification, Firebase synchronization, and explanation content into one guided experience."
          />

          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            className="rounded-[2rem] border border-emerald-400/30 bg-gradient-to-br from-emerald-500/10 to-white/[0.03] p-8 md:p-12"
          >
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              className="grid gap-8 md:grid-cols-5"
            >
              {solutionSteps.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    variants={fadeUp}
                    whileHover={{ y: -8 }}
                    key={item.step}
                    className="text-center"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500 text-black shadow-[0_0_30px_rgba(16,185,129,0.25)]">
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="mt-4 font-bold">{item.step}</h3>
                    <p className="mt-2 text-xs text-gray-500">
                      Step {index + 1}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
            <p className="mx-auto mt-10 max-w-4xl text-center text-lg leading-8 text-gray-300">
              The application checks the visitor’s location against predefined
              heritage zones. When a zone is detected or a QR code is verified,
              the map updates, contextual information is displayed, and progress
              is stored through Firebase with offline support.
            </p>
          </motion.div>
        </div>
      </section>

      <section id="features" className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            badge="Key Features"
            title="Built for Smart, Guided, and Reliable Heritage Exploration"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          >
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  variants={fadeUp}
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 180, damping: 18 }}
                  key={feature.title}
                  className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-emerald-400/50 hover:bg-emerald-500/10 hover:shadow-[0_0_40px_rgba(16,185,129,0.14)]"
                >
                  <Icon className="h-9 w-9 text-emerald-300 transition group-hover:scale-110" />
                  <h3 className="mt-5 text-xl font-bold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {feature.text}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section id="architecture" className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            badge="System Architecture"
            title="From Visitor Movement to Firebase Synchronization"
            text="Use this section to place your thesis diagrams: system overview, architecture, location workflow, geofencing process, QR workflow, and Firebase database structure."
          />

          <div className="grid gap-8 lg:grid-cols-2">
            {architectureImages.map((image) => (
              <DiagramCard
                key={image.title}
                src={image.src}
                title={image.title}
                onOpen={setModalImage}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="demo" className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            badge="Prototype / Demonstration"
            title="What Was Actually Built"
            text="The prototype includes an Android app, map interface, location tracking, geofencing, QR scanner, Firebase backend, offline sync, and progress tracking."
          />

          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            className="rounded-[2rem] border border-emerald-400/30 bg-black p-4 shadow-[0_0_55px_rgba(16,185,129,0.12)]"
          >
            <video
              ref={demoVideoRef}
              className="h-[520px] w-full rounded-[1.5rem] object-cover"
              controls
              muted
              playsInline
              loop
              preload="metadata"
              poster="/images/hero-sigiriya.jpg"
            >
              <source src="/videos/demo.mp4" type="video/mp4" />
            </video>
          </motion.div>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <ScreenshotCard
              src="/images/map-screen.png"
              title="Interactive Map Screen"
              caption="Interactive explanation map showing location, heritage markers, and progress."
              onOpen={setModalImage}
            />

            <ScreenshotCard
              src="/images/home-screen.png"
              title="Home Screen"
              caption="Mobile application home screen for the visitor experience."
              onOpen={setModalImage}
            />

            <ScreenshotCard
              src="/images/visited-location.png"
              title="Visited Location Progress"
              caption="Visited and unvisited heritage location progress tracking."
              onOpen={setModalImage}
            />

            <QRTestingGallery onOpen={setModalImage} />

            <WideImageCard
              src="/images/firebase-screen.png"
              title="Firebase Backend Evidence"
              caption="Firebase backend used for authentication, storage, and synchronization."
              onOpen={setModalImage}
            />
          </div>
        </div>
      </section>

      <section id="results" className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            badge="Research Translation & Validation"
            title="Evidence-Based Prototype Validation"
            text="The project was evaluated through location tracking, geofencing, QR verification, offline synchronization, and user testing."
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            className="grid gap-6 md:grid-cols-4"
          >
            {results.map((result) => (
              <motion.div
                variants={scaleIn}
                whileHover={{ y: -8, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 180, damping: 18 }}
                key={result.label}
                className="rounded-3xl border border-emerald-400/30 bg-emerald-500/10 p-8 text-center transition hover:shadow-[0_0_45px_rgba(16,185,129,0.16)]"
              >
                <p className="text-5xl font-black text-emerald-300">
                  {result.value}
                </p>
                <p className="mt-1 text-sm text-gray-500">out of 5</p>
                <p className="mt-4 font-bold text-white">{result.label}</p>
                <p className="mt-2 text-sm text-gray-400">{result.desc}</p>
                <ProgressBar percentage={result.percentage} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            className="mt-10 grid gap-6 md:grid-cols-2"
          >
            {[
              "Location tracking successfully tracked user movement in real time using Fused Location Provider.",
              "Geofencing correctly detected user entry into predefined heritage zones.",
              "QR verification confirmed physical visits and updated exploration progress.",
              "Offline synchronization stored interactions locally and synchronized with Firebase when online.",
            ].map((text) => (
              <motion.div
                variants={fadeUp}
                whileHover={{ x: 6 }}
                key={text}
                className="flex gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-emerald-400/40 hover:bg-emerald-500/10"
              >
                <CheckCircle2 className="h-7 w-7 shrink-0 text-emerald-300" />
                <p className="text-gray-300">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="commercialization" className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            badge="Commercialization"
            title="From Research Prototype to Smart Heritage Product"
            text="Sigiriya GuideX can be adopted by tourism authorities, heritage managers, museums, cultural organizations, educational institutions, and tour operators."
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            className="grid gap-6 md:grid-cols-3"
          >
            {[
              {
                icon: Building2,
                title: "Heritage Institutions",
                text: "Deploy digital guidance for museums, cultural parks, and heritage destinations.",
              },
              {
                icon: Users,
                title: "Tourism Stakeholders",
                text: "Improve visitor engagement, self-guided navigation, and heritage learning.",
              },
              {
                icon: Rocket,
                title: "Future Scale",
                text: "Expand to multiple Sri Lankan heritage destinations with analytics and multilingual support.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  variants={fadeUp}
                  whileHover={{ y: -8 }}
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-[#0B1512] p-8 transition hover:border-emerald-400/40 hover:shadow-[0_0_35px_rgba(16,185,129,0.12)]"
                >
                  <Icon className="h-10 w-10 text-emerald-300" />
                  <h3 className="mt-5 text-2xl font-bold">{item.title}</h3>
                  <p className="mt-4 leading-7 text-gray-400">{item.text}</p>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            className="mt-8 rounded-3xl border border-emerald-400/30 bg-emerald-500/10 p-8"
          >
            <h3 className="text-2xl font-bold">Deployment Model</h3>
            <p className="mt-4 leading-8 text-gray-300">
              Configure heritage site locations, define geofences, upload
              explanation content, generate QR codes, connect Firebase backend,
              deploy the mobile app to visitors, and improve the experience
              using visitor feedback and future analytics.
            </p>
          </motion.div>
        </div>
      </section>

      <section id="pricing" className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            badge="Subscription Model"
            title="Reasonable Pricing for Heritage Site Deployment"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            className="grid gap-6 lg:grid-cols-3"
          >
            {pricing.map((plan) => (
              <motion.div
                variants={fadeUp}
                whileHover={{ y: -12, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 180, damping: 18 }}
                key={plan.name}
                className={`rounded-3xl border p-8 ${
                  plan.highlight
                    ? "border-emerald-400 bg-emerald-500/10 shadow-[0_0_60px_rgba(16,185,129,0.20)]"
                    : "border-white/10 bg-white/[0.04]"
                } hover:shadow-[0_0_55px_rgba(16,185,129,0.18)]`}
              >
                {plan.highlight && (
                  <div className="mb-5 inline-flex rounded-full bg-emerald-400 px-4 py-2 text-xs font-black uppercase tracking-widest text-black">
                    Recommended
                  </div>
                )}
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <p className="mt-3 text-gray-400">{plan.desc}</p>
                <div className="mt-6">
                  <span className="text-5xl font-black text-emerald-300">
                    {plan.price}
                  </span>
                  <span className="text-gray-400"> / month</span>
                </div>

                <div className="mt-8 space-y-4">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex gap-3">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-300" />
                      <p className="text-sm text-gray-300">{feature}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-gray-500">
            Pricing is presented as an academic commercialization model and can
            be adjusted after larger field testing and stakeholder validation.
          </p>
        </div>
      </section>

      <section id="roadmap" className="px-5 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionTitle
            badge="Future Roadmap"
            title="Scaling Toward Smart Heritage Tourism"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            className="relative space-y-5"
          >
            <div className="absolute bottom-8 left-7 top-8 hidden w-px bg-gradient-to-b from-emerald-400 via-emerald-500/40 to-transparent md:block" />

            {roadmap.map((item, index) => (
              <motion.div
                variants={fadeUp}
                whileHover={{ x: 8 }}
                transition={{ type: "spring", stiffness: 180, damping: 18 }}
                key={item.title}
                className="relative flex gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-emerald-400/40 hover:bg-emerald-500/10"
              >
                <div className="z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 font-black text-black shadow-[0_0_30px_rgba(16,185,129,0.25)]">
                  {index + 1}
                </div>
                <div>
                  <p className="text-sm font-bold text-emerald-300">
                    {item.phase}
                  </p>
                  <h3 className="mt-1 text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-gray-400">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="resources" className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            badge="Resources / Downloads"
            title="Download Research and Project Materials"
            text="Access the thesis, presentation slides, research abstract, brochure, user manual, and technical documentation prepared for the digital showcase and commercialization profile."
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {resources.map((resource) => (
              <ResourceCard
                key={resource.title}
                title={resource.title}
                type={resource.type}
                description={resource.description}
                viewUrl={resource.viewUrl}
                downloadUrl={resource.downloadUrl}
                available={resource.available}
              />
            ))}
          </motion.div>
        </div>
      </section>

      <section id="team" className="px-5 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionTitle
            badge="Team & Contribution"
            title="Individual Research Contribution"
          />

          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            whileHover={{ y: -8 }}
            className="rounded-[2rem] border border-emerald-400/30 bg-emerald-500/10 p-8 md:p-12"
          >
            <h3 className="text-3xl font-bold">Herath H.M.H.S</h3>
            <p className="mt-3 text-emerald-300">
              Real-Time User Location Tracking and Explanation Map System
            </p>
            <p className="mt-6 leading-8 text-gray-300">
              Contributed to the design and development of the real-time user
              location tracking and explanation map system, including Fused
              Location Provider integration, geofencing, QR verification,
              Firebase authentication, Firebase data synchronization, offline
              handling, and map-based progress tracking.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                "Location Tracking",
                "QR Verification",
                "Firebase Integration",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-emerald-400/20 bg-black/30 p-4 text-center text-sm text-emerald-300"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-5 py-24">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="mx-auto max-w-6xl rounded-[2.5rem] border border-emerald-400/30 bg-gradient-to-br from-emerald-500/20 to-black p-10 text-center shadow-[0_0_80px_rgba(16,185,129,0.14)] md:p-16"
        >
          <Sparkles className="mx-auto h-12 w-12 text-emerald-300" />
          <h2 className="mt-6 text-3xl font-black md:text-5xl">
            Smart Heritage Exploration for the Future of Tourism
          </h2>
          <p className="mx-auto mt-5 max-w-3xl leading-8 text-gray-300">
            Sigiriya GuideX demonstrates how real-time mobile technology,
            context-aware maps, QR verification, and cloud synchronization can
            transform cultural heritage exploration into a modern digital
            experience.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <a
              href="#demo"
              className="rounded-2xl bg-emerald-500 px-6 py-4 font-bold text-black transition hover:bg-emerald-400"
            >
              Watch Demo
            </a>
            <a
              href="#resources"
              className="rounded-2xl border border-emerald-400/40 px-6 py-4 font-bold text-white transition hover:bg-emerald-500/10"
            >
              Download Resources
            </a>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-white/10 px-5 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 md:flex-row">
          <div>
            <p className="font-bold">Sigiriya GuideX</p>
            <p className="text-sm text-gray-400">
              Real-Time Heritage Navigation & Explanation Map System
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#home"
              className="rounded-2xl border border-emerald-400/30 px-5 py-3 text-sm text-emerald-300 transition hover:bg-emerald-500/10"
            >
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}