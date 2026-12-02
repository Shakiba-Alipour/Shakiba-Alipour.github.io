import SectionTitle from "../ui/SectionTitle";
import SocialAccounts from "../ui/SocialAccounts";

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-6xl px-6 pb-12 sm:pb-16"
    >
      <SectionTitle tag="Contact" title="Let's build something together." />

      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
        <p className="max-w-xl text-lg leading-8 text-text-secondary py-4">
          Have a project, opportunity, or idea you'd like to discuss? I'd love
          to hear from you.
        </p>
        <div>
          <a
            href="mailto:hello@shakiba.dev"
            className="group flex w-full items-center justify-between border-b border-border py-5 text-text-secondary transition-colors duration-200 hover:border-primary-700 hover:text-primary-700"
          >
            <span className="text-xl font-medium sm:text-2xl">
              hello@shakiba.dev
            </span>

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
          </a>

          <SocialAccounts variant="contact" styles="w-full" />
        </div>
      </div>
    </section>
  );
}
