import {
  FaGithub,
  FaSlack,
  FaGitlab,
  FaFigma,
  FaIntercom,
} from "react-icons/fa6";

import { SiGooglesheets } from "react-icons/si";

export const integrations = [
  {
    title: "GitHub",
    description: "Connect GitHub to automate PR workflows, review code in Linear, sync issues and understand your codebase with Linear Agent",
    icon: FaGithub,
  },
  {
    title: "Slack",
    description: "Create issues from Slack messages and sync threads",
    icon: FaSlack,
  },
  {
    title: "GitLab",
    description: "Automate your Merge Request workflow",
    icon: FaGitlab,
  },
  {
    title: "Figma",
    description: "Create and link issues directly from Figma",
    icon: FaFigma,
  },
  {
    title: "Intercom",
    description: "Keep a tight feedback loop with customers and streamline bug reports",
    icon: FaIntercom,
  },
  {
    title: "Google Sheets",
    description: "Build custom dashboards and analytics from issue and project data",
    icon: SiGooglesheets,
  },
];