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
          <SocialAccounts variant="contact" styles="w-full" />
      </div>
    </section>
  );
}
