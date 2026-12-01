import type { ComponentType } from "react";
import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";

// ---------------------------------------------------------------------------
// Everything on the website comes from this one file.
// Edit the text below and push to GitHub; the site rebuilds automatically.
// ---------------------------------------------------------------------------

type IconComponent = ComponentType<{ className?: string }>;

export interface SocialLink {
  name: string;
  url: string;
  icon: IconComponent;
  navbar: boolean;
}

export interface Experience {
  id: string;
  org: string;
  title: string;
  /** Optional extra line under the title, e.g. the supervisor. */
  subtitle?: string;
  location?: string;
  dates: string;
  /** Image in /public, shown as a round logo. Initials are shown if missing. */
  logoUrl?: string;
  /** Short text shown in the round badge when there is no logo image. */
  logoText?: string;
  description: string;
  /** Optional preview image (e.g. a poster) that links to `media.href`. */
  media?: {
    imageUrl: string;
    href: string;
    label: string;
  };
}

export interface Education {
  id: string;
  school: string;
  href?: string;
  logoUrl?: string;
  /** Short text shown in the round badge when there is no logo image. */
  logoText?: string;
  /** One line per degree / result. */
  lines: string[];
  dates: string;
}

export interface Hobby {
  name: string;
  detail?: string;
  href?: string;
}

export const DATA: {
  name: string;
  firstName: string;
  initials: string;
  url: string;
  description: string;
  summary: string;
  avatarUrl: string;
  interests: string[];
  navbar: { href: string; icon: IconComponent; label: string }[];
  contact: {
    email: string;
    social: Record<string, SocialLink>;
  };
  work: Experience[];
  education: Education[];
  hobbies: Hobby[];
} = {
  name: "Billa Cherish",
  firstName: "Cherish",
  initials: "BC",
  url: "https://persive07.github.io",
  description:
    "Data Science & AI undergrad at IIT Guwahati. Previously a Software Engineering Intern at Google.",
  summary:
    "I'm a final-year B.Tech student in Data Science and Artificial Intelligence at IIT Guwahati, with a minor in Computer Science and Engineering. I enjoy work where machine learning meets solid engineering: from backend infrastructure at [Google](#work), to fuzzy clustering research at [Hanyang University](#work) in Seoul, to multimodal deepfake detection for my [bachelor thesis](#work).",
  // Put your photo in /public with this exact name (a square image works best).
  avatarUrl: "/me.jpg",
  interests: [
    "Computer Vision",
    "Machine Learning",
    "Deep Learning",
    "Multimodal Learning",
    "Software Engineering",
  ],
  navbar: [{ href: "#", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "cherishbilla28@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Persive07",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/cherishb/",
        icon: Icons.linkedin,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:cherishbilla28@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      id: "btp",
      org: "Bachelor Thesis, IIT Guwahati",
      title: "Multimodal Deepfake Detection on Unseen Generators",
      subtitle: "Under Dr. Prashant W. Patil",
      location: "Guwahati, India",
      dates: "2026",
      logoUrl: "/iitg.png",
      description:
        "Detecting audio-visual talking-head deepfakes made by generators that never appear in training (Omni-Fake benchmark). I built a lightweight detector on frozen CLIP, DINOv3 and WavLM encoders that fuses appearance scores with a face–voice consistency score. It reaches 94.52% accuracy on the out-of-distribution split, ahead of the 11B-parameter Omni-Fake-R1 (86.52%) with 40× fewer parameters.",
      media: {
        imageUrl: "/btp-poster.jpg",
        href: "/btp-poster.pdf",
        label: "View poster",
      },
    },
    {
      id: "google",
      org: "Google",
      title: "Software Engineering Intern, Workspace Platforms",
      location: "Bengaluru, India",
      dates: "May 2026 – Jul 2026",
      description:
        "Migrated the internal notification infrastructure to a centralized API endpoint. I created a new gRPC API, refactored legacy event handlers into a single routing layer, and added security policies and telemetry, cutting incoming traffic by 85% while preserving low-level event handling. I also wrote the production test plan and end-to-end integration tests, and shipped the migration and deprecation safely behind feature flags.",
    },
    {
      id: "hanyang",
      org: "Hanyang University",
      title: "Research Intern",
      subtitle: "Under Prof. Frank C.-H. Rhee",
      location: "Seoul, South Korea",
      dates: "Dec 2025 – Jan 2026",
      description:
        "Developed a novel multi-dimensional Interval Type-2 Fuzzy C-Means algorithm to handle uncertainty in high-dimensional data. I extended the EIASC algorithm with random projections for type reduction and engineered a symmetry-breaking mechanism to escape saddle points. It reduced time complexity while reaching 83.45% accuracy on the 60-D Sonar dataset and up to 99.33% in image segmentation.",
    },
  ],

  education: [
    {
      id: "iitg",
      school: "Indian Institute of Technology Guwahati",
      href: "https://www.iitg.ac.in",
      logoUrl: "/iitg.png",
      lines: [
        "B.Tech in Data Science and Artificial Intelligence · CGPA 9.28",
        "Minor in Computer Science and Engineering · CGPA 9.75",
      ],
      dates: "2023 – Present",
    },
    {
      id: "class-12",
      school: "Senior Secondary (Class XII)",
      logoText: "XII",
      lines: ["TSBIE · 96.8%"],
      dates: "2023",
    },
    {
      id: "class-10",
      school: "Secondary (Class X)",
      logoText: "X",
      lines: ["TSBSE · 95.0%"],
      dates: "2021",
    },
  ],

  hobbies: [
    {
      name: "Competitive Programming",
      detail: "Codeforces Specialist",
      href: "https://codeforces.com/profile/persive_007",
    },
  ],
};
