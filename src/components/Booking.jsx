import { useState } from 'react';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import { areas, bookingServices, business, emails, phones, site } from '../data/site.js';

const emptyForm = { name: '', phone: '', service: '', area: '', address: '', details: '' };

function buildWhatsAppLink(form) {
  const lines = [
    `Hello ${site.name}, I would like to book a home visit.`,
    '',
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Service: ${form.service}`,
    `Area: ${form.area}`,
  ];
  if (form.address) lines.push(`Address: ${form.address}`);
  lines.push(`Patient condition: ${form.details}`);

  const option = bookingServices.find((s) => s.value === form.service);
  const number = phones[option?.line ?? 'nursing'].whatsapp;
  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function ContactItem({ href, icon, color, label, value, external }) {
  const body = (
    <>
      <span className={`line-icon ${color}`}><Icon name={icon} /></span>
      <span><small>{label}</small><strong>{value}</strong></span>
    </>
  );
  if (!href) return <div className="contact-item">{body}</div>;
  return (
    <a className="contact-item" href={href} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
      {body}
    </a>
  );
}

export default function Booking() {
  const [form, setForm] = useState(emptyForm);
  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const trimmed = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    window.open(buildWhatsAppLink(trimmed), '_blank', 'noopener');
  };

  return (
    <section className="section section-soft" id="book">
      <div className="container booking-grid">
        <div className="reveal">
          <SectionHead
            align="left"
            className=""
            style={{ marginBottom: 0 }}
            kicker="Book a home visit"
            title="Tell us what the patient needs"
            text="Fill in the form and it will open WhatsApp with your details ready to send. Prefer to talk? Call us directly."
          />
          <div className="contact-list">
            <ContactItem href={`tel:${phones.nursing.tel}`} icon="phone" color="blue" label={`${phones.nursing.label} care`} value={phones.nursing.display} />
            <ContactItem href={`tel:${phones.physio.tel}`} icon="phone" color="green" label={phones.physio.label} value={phones.physio.display} />
            <ContactItem href={`mailto:${emails.care.address}`} icon="mail" color="blue" label={emails.care.label} value={emails.care.address} />
            <ContactItem href={`mailto:${emails.support.address}`} icon="mail" color="green" label={emails.support.label} value={emails.support.address} />
            {business.hours && <ContactItem icon="clock" color="blue" label="Call us" value={business.hours} />}
            {business.address && (
              <ContactItem href={business.mapUrl} external icon="pin" color="green" label="Our office" value={business.address} />
            )}
          </div>
        </div>

        <div className="form-card reveal">
          <h3>Request an appointment</h3>
          <p>Home visit fee: <strong>{site.visitFee}</strong></p>
          <form onSubmit={onSubmit} noValidate>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="name">Patient / contact name <span>*</span></label>
                <input id="name" name="name" type="text" autoComplete="name" required value={form.name} onChange={update} />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone number <span>*</span></label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern="[0-9+ \-]{10,15}" required value={form.phone} onChange={update} />
              </div>
              <div className="field">
                <label htmlFor="service">Service needed <span>*</span></label>
                <select id="service" name="service" required value={form.service} onChange={update}>
                  <option value="">Select a service</option>
                  {bookingServices.map((s) => <option key={s.value} value={s.value}>{s.value}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="area">Area <span>*</span></label>
                <select id="area" name="area" required value={form.area} onChange={update}>
                  <option value="">Select your area</option>
                  {areas.map((a) => <option key={a} value={a}>{a}</option>)}
                  <option value="Other (nearby)">Other (nearby)</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="address">Address</label>
                <input id="address" name="address" type="text" autoComplete="street-address" value={form.address} onChange={update} />
              </div>
              <div className="field full">
                <label htmlFor="details">About the patient's condition <span>*</span></label>
                <textarea id="details" name="details" placeholder="E.g. 72-year-old, bed sore on lower back for 2 weeks, diabetic" required value={form.details} onChange={update} />
              </div>
            </div>
            <div className="form-foot">
              <button type="submit" className="btn btn-whatsapp btn-block"><Icon name="chat" />Send Request on WhatsApp</button>
              <p className="form-note"><Icon name="lock" />Your details go only to our care team on WhatsApp and are used only to arrange your visit.</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
