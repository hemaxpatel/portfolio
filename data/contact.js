import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { SiHackerrank, SiLeetcode, SiGooglecloud } from "react-icons/si";

const contactInfo = [
  {
    icon: MdEmail,
    label: "Email",
    value: "hemax.work@gmail.com",
    href: "mailto:hemax.work@gmail.com",
    color: "text-red-400",
    hoverBorder: "group-hover:border-red-400/40",
    hoverBg: "group-hover:bg-red-400/10",
    hoverText: "group-hover:text-red-300",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "github.com/hemaxpatel",
    href: "https://github.com/hemaxpatel",
    color: "text-gray-300",
    hoverBorder: "group-hover:border-gray-300/40",
    hoverBg: "group-hover:bg-gray-300/10",
    hoverText: "group-hover:text-gray-200",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/hemax-patel",
    href: "https://www.linkedin.com/in/hemax-patel",
    color: "text-blue-400",
    hoverBorder: "group-hover:border-blue-400/40",
    hoverBg: "group-hover:bg-blue-400/10",
    hoverText: "group-hover:text-blue-300",
  },
];

export { contactInfo };
