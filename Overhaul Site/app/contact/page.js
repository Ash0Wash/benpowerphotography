'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import * as Select from '@radix-ui/react-select';
import { Check, ChevronDown, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import ProtectedImage from '../components/ProtectedImage';

const SHOOT_OPTIONS = [
  { value: 'Concert Tour Stop', label: 'Concert Tour Stop', rate: '$650–$900' },
  { value: 'Band Press & EPK Portrait', label: 'Band Press & EPK', rate: '$750–$1,200' },
  { value: 'Creative Portrait Session', label: 'Creative Portrait', rate: '$450–$650' },
  { value: 'Festival & Tour Retainer', label: 'Festival / Tour Retainer', rate: 'Custom Quote' },
  { value: 'Commercial / Event Shoot', label: 'Commercial / Event Shoot', rate: 'Custom' },
  { value: 'Other Project Inquiry', label: 'Other Project Inquiry', rate: '' },
];

function BookingFormInner() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get('service');

  const defaultShootType =
    serviceParam === 'tour-stop' ? 'Concert Tour Stop' :
    serviceParam === 'press-epk' ? 'Band Press & EPK Portrait' :
    serviceParam === 'portrait' ? 'Creative Portrait Session' :
    serviceParam === 'festival-retainer' ? 'Festival & Tour Retainer' :
    'Concert Tour Stop';

  const defaultBudget =
    serviceParam === 'festival-retainer' ? '$1,000 - $2,500' : '$500 - $1,000';

  const [formStatus, setFormStatus] = useState('idle');
  const [selectedShootType, setSelectedShootType] = useState(defaultShootType);
  const [selectedBudget, setSelectedBudget] = useState(defaultBudget);

  const selectedOption = SHOOT_OPTIONS.find((o) => o.value === selectedShootType) || SHOOT_OPTIONS[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    data['Shoot Type'] = selectedShootType;
    data['Estimated Budget Tier'] = selectedBudget;
    data['_subject'] = `New Inquiry: ${data['Artist / Project Name'] || data.name} (${selectedShootType})`;

    try {
      const response = await fetch('https://formsubmit.co/ajax/contact@benpowerphotography.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setFormStatus('success');
        toast.success('Inquiry sent — checking tour routing and replying shortly.');
        e.target.reset();
      } else {
        setFormStatus('error');
        toast.error('Submission failed. You can also email contact@benpowerphotography.com.');
      }
    } catch (error) {
      setFormStatus('error');
      toast.error('Network issue sending inquiry. Please email contact@benpowerphotography.com.');
    }
  };

  return (
    <div className="container" style={{ paddingBottom: '2.5rem' }}>
      <div className="section-header" style={{ paddingBottom: '1.25rem' }}>
        <h1 style={{ marginBottom: '0.65rem' }}>Book a Shoot or Tour Stop</h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', fontSize: '1rem', lineHeight: '1.65' }}>
          Send your show date, venue, and project notes below. I typically reply within a few hours to confirm routing and photo pit credentials.
        </p>
      </div>

      <div className="booking-form-wrap">
        {/* Left Column: Balanced Field Frame & Un-Boxed Direct Notes */}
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

          <div className="editorial-sidebar-note">
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>Tour &amp; Session Notes</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.65', marginBottom: '0.85rem' }}>
              For live dates, 10 edited hero selects are sent to your management inbox by 8:00 AM the morning after your show, with the full high-resolution gallery following within 48 hours.
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.65' }}>
              Every image is graded individually from scratch, with commercial promotional rights included across delivered galleries.
            </p>

            <div style={{ marginTop: '1.25rem', paddingTop: '1.15rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div>
                <span className="meta-mono" style={{ display: 'block', marginBottom: '0.2rem' }}>Direct Email</span>
                <a href="mailto:contact@benpowerphotography.com" className="contact-link" style={{ fontSize: '0.94rem' }}>
                  contact@benpowerphotography.com
                </a>
              </div>
              <div style={{ marginTop: '0.35rem' }}>
                <span className="meta-mono" style={{ display: 'block', marginBottom: '0.2rem' }}>Instagram</span>
                <a href="https://instagram.com/benpowerphoto" target="_blank" rel="noopener noreferrer" className="contact-link" style={{ fontSize: '0.94rem' }}>
                  @benpowerphoto
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Accessible Booking Form */}
        <div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input type="hidden" name="_captcha" value="false" />
            <input type="text" name="_honey" style={{ display: 'none' }} />
            <input type="hidden" name="Shoot Type" value={selectedShootType} />

            {/* Row 1: Name + Email */}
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

            {/* Row 2: Artist/Project Name + Radix Shoot Type Select */}
            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="artistName">Artist / Band / Project *</label>
                <input type="text" id="artistName" name="Artist / Project Name" placeholder="e.g. Band Name" required />
              </div>
              <div className="form-group">
                <span id="shootTypeLabel" className="form-field-label">Type of Shoot *</span>
                <Select.Root value={selectedShootType} onValueChange={setSelectedShootType}>
                  <Select.Trigger
                    id="shootType"
                    className="radix-select-trigger"
                    aria-labelledby="shootTypeLabel"
                  >
                    <Select.Value>
                      {selectedOption.label}{selectedOption.rate ? ` (${selectedOption.rate})` : ''}
                    </Select.Value>
                    <Select.Icon className="radix-select-icon">
                      <ChevronDown size={15} strokeWidth={1.75} />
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
                          <Select.Item
                            key={opt.value}
                            value={opt.value}
                            className="radix-select-item"
                          >
                            <div className="radix-select-item-main">
                              <Select.ItemText>{opt.label}</Select.ItemText>
                              {opt.rate && <span className="radix-select-price">{opt.rate}</span>}
                            </div>
                            <Select.ItemIndicator className="radix-select-check">
                              <Check size={14} strokeWidth={2} />
                            </Select.ItemIndicator>
                          </Select.Item>
                        ))}
                      </Select.Viewport>
                    </Select.Content>
                  </Select.Portal>
                </Select.Root>
              </div>
            </div>

            {/* Row 3: Target Date + City / Venue */}
            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="shootDate">Target Date(s) *</label>
                <input type="text" id="shootDate" name="Target Date(s)" placeholder="e.g. Nov 14 or Spring Tour" required />
              </div>
              <div className="form-group">
                <label htmlFor="venueLocation">City &amp; Venue *</label>
                <input type="text" id="venueLocation" name="City / Venue" placeholder="e.g. The Wiltern, Los Angeles" required />
              </div>
            </div>

            {/* Row 4: Budget Tier */}
            <div className="form-group">
              <span className="form-field-label">Estimated Budget Tier</span>
              <div className="budget-tiers-container">
                <label className={`budget-tier-label ${selectedBudget === '$500 - $1,000' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="budget_tier_radio"
                    value="$500 - $1,000"
                    checked={selectedBudget === '$500 - $1,000'}
                    onChange={() => setSelectedBudget('$500 - $1,000')}
                  />
                  <span className="budget-tier-amount">$500 – $1k</span>
                  <span className="budget-tier-desc">Tour Stop / Portrait</span>
                </label>

                <label className={`budget-tier-label ${selectedBudget === '$1,000 - $2,500' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="budget_tier_radio"
                    value="$1,000 - $2,500"
                    checked={selectedBudget === '$1,000 - $2,500'}
                    onChange={() => setSelectedBudget('$1,000 - $2,500')}
                  />
                  <span className="budget-tier-amount">$1k – $2.5k</span>
                  <span className="budget-tier-desc">Press EPK / Multi-Show</span>
                </label>

                <label className={`budget-tier-label ${selectedBudget === '$2,500+' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="budget_tier_radio"
                    value="$2,500+"
                    checked={selectedBudget === '$2,500+'}
                    onChange={() => setSelectedBudget('$2,500+')}
                  />
                  <span className="budget-tier-amount">$2.5k+</span>
                  <span className="budget-tier-desc">Festival / Tour Run</span>
                </label>
              </div>
            </div>

            {/* Row 5: Project Details */}
            <div className="form-group">
              <label htmlFor="message">Project Details *</label>
              <textarea
                id="message"
                name="Project Details"
                required
                rows={5}
                placeholder="Share tour dates, set times, photo pit credential details, or what visual look you're going for..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="btn-primary form-submit-btn"
              disabled={formStatus === 'submitting'}
              style={{ cursor: formStatus === 'submitting' ? 'wait' : 'pointer' }}
            >
              {formStatus === 'submitting' ? (
                'Sending Inquiry...'
              ) : (
                <>
                  Send Booking Inquiry
                  <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </>
              )}
            </button>

            {formStatus === 'success' && (
              <div className="form-success">
                ✓ Inquiry received! Thanks for reaching out. I&apos;ll check tour routing and get back to you shortly.
              </div>
            )}

            {formStatus === 'error' && (
              <div className="form-success" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', borderColor: 'rgba(239, 68, 68, 0.3)', color: '#fca5a5' }}>
                Oops, there was an issue sending. Please email directly to <a href="mailto:contact@benpowerphotography.com" style={{ textDecoration: 'underline', color: 'inherit' }}>contact@benpowerphotography.com</a>.
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>Loading form...</div>}>
      <BookingFormInner />
    </Suspense>
  );
}
