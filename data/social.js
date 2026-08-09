import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { SiHackerrank, SiLeetcode, SiGooglecloud } from "react-icons/si";

export const socialLinks = [
  {
    icon: MdEmail,
    url: "mailto:hemax.work@gmail.com",
    label: "Email",
    hoverColor: "hover:text-red-500",
  },
  {
    icon: FaGithub,
    url: "https://github.com/hemaxpatel",
    label: "GitHub",
    hoverColor: "hover:text-gray-300",
  },
  {
    icon: FaLinkedin,
    url: "https://www.linkedin.com/in/hemax-patel",
    label: "LinkedIn",
    hoverColor: "hover:text-blue-400",
  },
  {
    icon: FaInstagram,
    url: "https://www.instagram.com/hemax_patel",
    label: "Instagram",
    hoverColor: "hover:text-pink-400",
  },
  {
    icon: SiHackerrank,
    url: "https://www.hackerrank.com/hemaxpatel",
    label: "HackerRank",
    hoverColor: "hover:text-green-500",
  },
  {
    icon: SiLeetcode,
    url: "https://leetcode.com/hemaxpatel",
    label: "LeetCode",
    hoverColor: "hover:text-yellow-400",
  },
  {
    icon: SiGooglecloud,
    url: "https://www.skills.google/public_profiles/444b90fd-6496-431d-bf77-99290f5912ee",
    label: "Google Cloud skills",
    hoverColor: "hover:text-blue-400",
  },
];
