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
                  isContact
                    ? "lg:h-8 lg:w-8 md:h-4 md:w-4 shrink-0"
                    : undefined
                }
              />

              {isContact && (
                <span className="text-xl font-medium sm:text-2xl">
                  {account.label}
                </span>
              )}
            </span>

            {isContact && (
              <svg
                className="h-7 w-7 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.22 14.78a.75.75 0 0 0 1.06 0l7.22-7.22v5.69a.75.75 0 0 0 1.5 0v-7.5a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0 0 1.5h5.69l-7.22 7.22a.75.75 0 0 0 0 1.06Z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </a>
        );
      })}
    </div>
  );
}