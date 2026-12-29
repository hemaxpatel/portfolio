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
    hoverBorder: "",
    hoverBg: "",
    hoverText: "",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "github.com/hemaxpatel",
    href: "https://github.com/hemaxpatel",
    color: "text-gray-300",
    hoverBorder: "",
    hoverBg: "",
    hoverText: "",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/hemax-patel",
    href: "https://www.linkedin.com/in/hemax-patel",
    color: "text-blue-400",
    hoverBorder: "",
    hoverBg: "",
    hoverText: "",
  },
];

export { contactInfo };
