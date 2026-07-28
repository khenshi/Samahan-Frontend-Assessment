import {
  FaGithub,
  FaSlack,
  FaGitlab,
  FaFigma,
  FaIntercom,
} from "react-icons/fa6";

import { SiGooglesheets } from "react-icons/si";
import type { ElementType } from "react";

export interface DetailSection {
  title: string;
  content: string;
  icon?: ElementType;
  id?: string;
}

export interface IntegrationDetail {
  features: { image: string; description: string }[];
  sections: DetailSection[];
  website: { label: string; href: string };
  categories: string[];
  docs: { label: string; href: string };
  contact: { label: string; href: string };
}

export interface Integration {
  slug: string;
  title: string;
  description: string;
  icon: ElementType;
  href: string;
  detail?: IntegrationDetail;
}

export const integrations: Integration[] = [
  {
    slug: "github",
    title: "GitHub",
    description: "Connect GitHub to automate PR workflows, review code in Linear, sync issues and understand your codebase with Linear Agent",
    icon: FaGithub,
    href: "/integrations/github",
    detail: {
      features: [
        {
          image: "https://webassets.linear.app/images/ornj730p/production/a2df3d313b4c02d8bc23c967b52195bf39b7f992-1500x960.png?auto=format&dpr=2&q=95",
          description: "Review pull requests from Linear with diffs and guided reviews",
        },
        {
          image: "https://webassets.linear.app/images/ornj730p/production/a15a8131eb07812f4ff76e5553be190b4d6d5f3e-1500x960.png?auto=format&dpr=2&q=95",
          description: "Pull requests are bi-directionally linked to Linear issues",
        },
        {
          image: "https://webassets.linear.app/images/ornj730p/production/6a1e118df32cd78d98906431a3eabe4f94ca7ab1-1500x960.png?auto=format&dpr=2&q=95",
          description: "Ask Linear to write code or answer questions about your codebase",
        },
      ],
      sections: [
        {
          title: "Overview",
          content: "Linear’s GitHub integration keeps your development workflow connected across both applications. You can link Linear issues to pull requests and commits, automate issue status based on PR activity, and review pull requests in Linear with Diffs.|The GitHub integration unlocks agentic coding features on Business and Enterprise plans. Code Intelligence lets you use Linear agent to answer questions about your codebase when investigating issues. Or, share this ability widely so your GTM team can answer user product questions confidently. You can also automatically delegate incoming issues to Linear to start coding sessions using Claude Code or Codex.",
        },
        {
          title: "Configure",
          id: "configure",
          content: "A Linear owner or admin with GitHub organization owner access can enable the GitHub integration in Settings. Once connected, members can link pull requests and commits and configure workflow automations.",
        },
        { title: "Status automations", content: "Link PRs and commits to Linear issues by using the issue ID in the branch name or PR title. Workflow automations keep issue statuses aligned with PR and commit activity." },
        { title: "Reviews", content: "Review and merge pull requests in Linear with native diffs and guided reviews that organize changes semantically. Comments, checks, and review activity are synced bi-directionally with GitHub." },
        { title: "Coding sessions", content: "Delegate an issue to Linear and the agent can start a secure coding session through Claude Code or Codex to draft a pull request." },
        { title: "Code Intelligence", content: "Give Linear controlled access to your connected repositories so people across your organization can answer questions about the codebase with confidence." },
      ],
      website: { label: "github.com", href: "https://github.com" },
      categories: ["Engineering", "Linear crafted", "Essentials"],
      docs: { label: "GitHub Docs", href: "#" },
      contact: { label: "Email Linear", href: "mailto:hello@linear.app" },
    },
  },
  {
    slug: "slack",
    title: "Slack",
    description: "Create issues from Slack messages and sync threads",
    icon: FaSlack,
    href: "/integrations/slack",
  },
  {
    slug: "gitlab",
    title: "GitLab",
    description: "Automate your Merge Request workflow",
    icon: FaGitlab,
    href: "/integrations/gitlab",
  },
  {
    slug: "figma",
    title: "Figma",
    description: "Create and link issues directly from Figma",
    icon: FaFigma,
    href: "/integrations/figma",
  },
  {
    slug: "intercom",
    title: "Intercom",
    description: "Keep a tight feedback loop with customers and streamline bug reports",
    icon: FaIntercom,
    href: "/integrations/intercom",
  },
  {
    slug: "google-sheets",
    title: "Google Sheets",
    description: "Build custom dashboards and analytics from issue and project data",
    icon: SiGooglesheets,
    href: "/integrations/google-sheets",
  },
];

export function getIntegration(slug: string) {
  return integrations.find((integration) => integration.slug === slug);
}
