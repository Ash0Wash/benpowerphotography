'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import * as Select from '@radix-ui/react-select';
import { Check, ChevronDown, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import ProtectedImage from '../components/ProtectedImage';

const SHOOT_OPTIONS = [
  { value: 'Concert Tour Stop', label: 'Concert Tour Stop' },
  { value: 'Band Press & EPK Portrait', label: 'Band Press & EPK' },
  { value: 'Creative Portrait Session', label: 'Creative Portrait' },
  { value: 'Festival & Tour Retainer', label: 'Festival / Tour Retainer' },
  { value: 'Commercial / Event Shoot', label: 'Commercial / Event Shoot' },
  { value: 'Other Project Inquiry', label: 'Other Project Inquiry' },
];

const SERVICE_DEFAULTS = {
  'tour-stop': 'Concert Tour Stop',
  'press-epk': 'Band Press & EPK Portrait',
  portrait: 'Creative Portrait Session',
  'festival-retainer': 'Festival & Tour Retainer',
};

function BookingFormInner() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get('service');
  const defaultShootType = SERVICE_DEFAULTS[serviceParam] || SERVICE_DEFAULTS['tour-stop'];

  const [formStatus, setFormStatus] = useState('idle');
  const [selectedShootType, setSelectedShootType] = useState(defaultShootType);

  const selectedOption =
    SHOOT_OPTIONS.find((option) => option.value === selectedShootType) || SHOOT_OPTIONS[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    data['Shoot Type'] = selectedShootType;
    data['_subject'] = `New Inquiry: ${data['Artist / Project Name'] || data.name} (${selectedShootType})`;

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
        toast.success('Inquiry sent.');
        e.target.reset();
        setSelectedShootType(defaultShootType);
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
    <div className="container contact-page">
      <div className="contact-header">
        <h1 className="contact-header-title">Book a Shoot</h1>
        <p className="contact-header-sub">
          Los Angeles &amp; San Diego — Live, Portrait, Street
        </p>
      </div>

      <div className="booking-form-wrap">
        <div className="booking-sidebar">
          <div className="booking-sidebar-photo">
            <ProtectedImage
              src="/images/misc/contact-field.jpg"
              alt="Ben Power Photography Southern California"
              fill
              priority
              sizes="(max-width: 960px) 100vw, 40vw"
            />
          </div>

          <div className="booking-specs">
            <div className="booking-spec-row">
              <span className="booking-spec-key">Turnaround</span>
              <span className="booking-spec-val">
                10 hero selects within 12h · full gallery within 48h
              </span>
            </div>
            <div className="booking-spec-row">
              <span className="booking-spec-key">Delivery</span>
              <span className="booking-spec-val">
                Custom color grade · commercial promotional rights included
              </span>
            </div>
            <div className="booking-spec-row">
              <span className="booking-spec-key">Direct</span>
              <a href="mailto:contact@benpowerphotography.com" className="contact-link">
                contact@benpowerphotography.com
              </a>
            </div>
            <div className="booking-spec-row">
              <span className="booking-spec-key">Instagram</span>
              <a
                href="https://instagram.com/benpowerphoto"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                @benpowerphoto
              </a>
            </div>
            <div className="booking-spec-row">
              <span className="booking-spec-key">Affiliation</span>
              <span className="booking-spec-val">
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
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="hidden" name="_captcha" value="false" />
          <input type="text" name="_honey" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
          <input type="hidden" name="Shoot Type" value={selectedShootType} />

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="name">Your Name *</label>
              <input type="text" id="name" name="name" placeholder="First & Last Name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input type="email" id="email" name="email" placeholder="name@domain.com" required />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="artistName">Artist / Band / Project *</label>
              <input
                type="text"
                id="artistName"
                name="Artist / Project Name"
                placeholder="e.g. Band Name"
                required
              />
            </div>
            <div className="form-group">
              <span id="shootTypeLabel" className="form-field-label">
                Type of Shoot *
              </span>
              <Select.Root value={selectedShootType} onValueChange={setSelectedShootType}>
                <Select.Trigger
                  id="shootType"
                  className="radix-select-trigger"
                  aria-labelledby="shootTypeLabel"
                >
                  <Select.Value>{selectedOption.label}</Select.Value>
                  <Select.Icon className="radix-select-icon">
                    <ChevronDown size={15} strokeWidth={1.6} />
                  </Select.Icon>
                </Select.Trigger>

                <Select.Portal>
                  <Select.Content
                    className="radix-select-content"
                    position="popper"
                    sideOffset={4}
                  >
                    <Select.Viewport className="radix-select-viewport">
                      {SHOOT_OPTIONS.map((opt) => (
                        <Select.Item key={opt.value} value={opt.value} className="radix-select-item">
                          <Select.ItemText>{opt.label}</Select.ItemText>
                          <Select.ItemIndicator className="radix-select-check">
                            <Check size={14} strokeWidth={1.8} />
                          </Select.ItemIndicator>
                        </Select.Item>
                      ))}
                    </Select.Viewport>
                  </Select.Content>
                </Select.Portal>
              </Select.Root>
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="shootDate">Target Date(s) *</label>
              <input
                type="text"
                id="shootDate"
                name="Target Date(s)"
                placeholder="e.g. Nov 14 or Spring Tour"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="venueLocation">City &amp; Venue *</label>
              <input
                type="text"
                id="venueLocation"
                name="City / Venue"
                placeholder="e.g. The Wiltern, Los Angeles"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Project Details *</label>
            <textarea
              id="message"
              name="Project Details"
              required
              rows={4}
              placeholder="Tour dates, set times, pit credentials, or shoot direction..."
            />
          </div>

          <button
            type="submit"
            className="minimal-submit form-submit-btn"
            disabled={formStatus === 'submitting'}
          >
            {formStatus === 'submitting' ? (
              'Sending...'
            ) : (
              <>
                <span>Send Inquiry</span>
                <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </>
            )}
          </button>

          {formStatus === 'success' && (
            <div className="form-status">
              Sent. Checking routing and replying shortly.
            </div>
          )}

          {formStatus === 'error' && (
            <div className="form-status form-status--error">
              Error sending — please email{' '}
              <a href="mailto:contact@benpowerphotography.com" className="contact-link">
                contact@benpowerphotography.com
              </a>
              .
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <Suspense fallback={<div className="container contact-page" />}>
      <BookingFormInner />
    </Suspense>
  );
}
