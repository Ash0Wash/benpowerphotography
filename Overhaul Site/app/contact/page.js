'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import ProtectedImage from '../components/ProtectedImage';

const SERVICE_PREFIXES = {
  'tour-stop': 'Tour stop inquiry — ',
  'press-epk': 'Band press / EPK inquiry — ',
  portrait: 'Portrait session inquiry — ',
  'festival-retainer': 'Festival / tour retainer inquiry — ',
};

function ContactFormInner() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get('service');
  const initialMessage = SERVICE_PREFIXES[serviceParam] || '';

  const [formStatus, setFormStatus] = useState('idle');
  const [message, setMessage] = useState(initialMessage);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    data['_subject'] = `New Inquiry: ${data.name}`;

    try {
      const response = await fetch('https://formsubmit.co/ajax/contact@benpowerphotography.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setFormStatus('success');
        toast.success('Message sent.');
        e.target.reset();
        setMessage('');
      } else {
        setFormStatus('error');
        toast.error('Could not send. Please email contact@benpowerphotography.com.');
      }
    } catch {
      setFormStatus('error');
      toast.error('Network error. Please email contact@benpowerphotography.com.');
    }
  };

  return (
    <div className="container editorial-split-page">
      <div className="editorial-split-grid">
        <div className="editorial-photo-col">
          <div className="editorial-photo-frame">
            <ProtectedImage
              src="/images/misc/contact-field.jpg"
              alt="Ben Power Photography"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 55vw"
            />
          </div>
          <a
            href="mailto:contact@benpowerphotography.com"
            className="editorial-photo-caption-link"
          >
            contact@benpowerphotography.com
          </a>
        </div>

        <div className="editorial-info-col">
          <div className="editorial-roles-list">
            Los Angeles &amp; San Diego
            <br />
            Concert / Portrait / Street
          </div>

          <div className="editorial-meta-lines">
            <span>
              Lead Photographer @{' '}
              <a
                href="https://notonstage.com"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                Not On Stage
              </a>
            </span>
            <a
              href="https://instagram.com/benpowerphoto"
              target="_blank"
              rel="noopener noreferrer"
            >
              @benpowerphoto
            </a>
          </div>

          <form className="minimal-form" onSubmit={handleSubmit}>
            <input type="hidden" name="_captcha" value="false" />
            <input type="text" name="_honey" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

            <div className="minimal-field">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required />
            </div>

            <div className="minimal-field">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>

            <div className="minimal-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="minimal-submit"
              disabled={formStatus === 'submitting'}
            >
              {formStatus === 'submitting' ? 'Sending...' : 'Send'}
            </button>

            {formStatus === 'success' && (
              <p className="minimal-form-status">Sent. Thanks for reaching out.</p>
            )}

            {formStatus === 'error' && (
              <p className="minimal-form-status minimal-form-status--error">
                Error sending — please email contact@benpowerphotography.com.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <Suspense fallback={<div className="container editorial-split-page" />}>
      <ContactFormInner />
    </Suspense>
  );
}
