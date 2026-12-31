import { site } from "@/lib/site";
import ContactForm from "./ContactForm";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  const [user, domain] = site.email.split("@");
  return (
    <section id="contact" className="section sheet contact" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">Tell me what you&rsquo;re building</h2>
        <p className="intro">
          I&rsquo;m open to remote work worldwide: freelance projects,
          retainers, and part-time, contract or full-time roles.
        </p>
        <ContactForm endpoint={site.formEndpoint} email={site.email} />
      </div>
      <div className="contact__direct">
        <h3>Or reach me directly</h3>
        <p className="contact__email">
          <a href={`mailto:${site.email}`}>
            {user}@<wbr />
            {domain}
          </a>
        </p>
        <CopyEmail email={site.email} />
        <ul>
          {site.whatsapp && (
            <li>
              <a href={site.whatsapp} className="link">
                Chat on WhatsApp
              </a>
            </li>
          )}
          {site.linkedin && (
            <li>
              <a href={site.linkedin} className="link">
                Connect on LinkedIn
              </a>
            </li>
          )}
          {site.booking && (
            <li>
              <a href={site.booking} className="link">
                Book a call
              </a>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
