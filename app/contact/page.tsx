import type { Metadata } from 'next';
import { ContactForm } from './ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with TeddyPups U.A.E. in Downtown Dubai. Message us on WhatsApp, call +971 50 000 0000, or send us a letter about a teacup puppy.',
};

export default function ContactPage() {
  return <ContactForm />;
}
