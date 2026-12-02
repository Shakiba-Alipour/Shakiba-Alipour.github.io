// ------------------------------------------------------------
// Social Accounts
// ------------------------------------------------------------

import type { SocialLink } from "../types";
import { siteConfig } from "./siteConfig";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Mail } from "lucide-react";

export const socialLinks: SocialLink[] = [
  { label: "hello@shakiba.dev", icon: Mail, href: siteConfig.email },
  { label: "GitHub", icon: FaGithub, href: siteConfig.github },
  { label: "LinkedIn", icon: FaLinkedinIn, href: siteConfig.linkedin },
];
