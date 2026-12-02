import { ArrowUpRight } from "lucide-react";
import { socialLinks } from "../../data/socials";

interface SocialAccountsProps {
  styles?: string;
  variant?: "default" | "contact";
}

export default function SocialAccounts({
  styles = "",
  variant = "default",
}: SocialAccountsProps) {
  const isContact = variant === "contact";

  return (
    <div
      className={`animate-fade-up delay-500 flex
        ${isContact ? "flex-col items-stretch gap-0" : "items-center justify-center gap-3 md:justify-start"}
        ${styles}`}
    >
      {socialLinks.map((account) => {
        const Icon = account.icon;

        return (
          <a
            key={account.label}
            href={account.href}
            target="_blank"
            rel="noopener noreferrer"
            className={
              isContact
                ? "group flex w-full items-center justify-between border-b border-border py-4 text-text-secondary transition-colors duration-200 hover:border-primary-700 hover:text-primary-700"
                : "text-xl font-medium text-primary transition-colors duration-200 hover:text-primary-700"
            }
          >
            <span className={isContact ? "flex items-center gap-5" : ""}>
              <Icon
                className={
                  isContact ? "lg:h-5 lg:w-5 md:h-3 md:w-3 shrink-0" : undefined
                }
              />

              {isContact && (
                <span className="text-lg font-medium sm:text-xl">
                  {account.label}
                </span>
              )}
            </span>

            {isContact && <ArrowUpRight className="h-4 w-4" />}
          </a>
        );
      })}
    </div>
  );
}
