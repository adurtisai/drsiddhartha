"use client";
import { useState } from "react";
import { Copy, Mail, Phone } from "lucide-react";
import { site } from "@/config/site";
import { specialties } from "@/data/services";
export function ContactActions() {
  const [status, setStatus] = useState("");
  return (
    <div className="contact-actions">
      <a className="button" href={site.phoneHref}>
        <Phone size={17} />
        Call {site.phone}
      </a>
      <a className="button secondary" href={`mailto:${site.email}`}>
        <Mail size={17} />
        Email the practice
      </a>
      <button
        className="text-link"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(
              `${site.name}\n${site.phone}\n${site.email}`,
            );
            setStatus("Contact details copied.");
          } catch {
            setStatus(
              "Unable to copy. Please select the phone or email above.",
            );
          }
        }}
      >
        <Copy size={15} />
        Copy contact details
      </button>
      <p role="status">{status}</p>
    </div>
  );
}
export function EnquiryForm() {
  const [prepared, setPrepared] = useState(false);
  return (
    <form
      className="enquiry-form"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const body = `Appointment enquiry\nName: ${data.get("name")}\nPreferred contact: ${data.get("contact")}\nSpecialty: ${data.get("specialty")}\nPreferred date (subject to availability): ${data.get("date") || "To discuss"}\n\nPlease contact me to discuss consultation availability. I understand this is not an appointment confirmation.`;
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Consultation enquiry")}&body=${encodeURIComponent(body)}`;
        setPrepared(true);
      }}
    >
      <h2>Prepare a consultation enquiry</h2>
      <p>
        This opens your email application. You must send the email yourself; no
        enquiry is submitted through this website.
      </p>
      <label htmlFor="enquiry-name">Your name</label>
      <input
        id="enquiry-name"
        name="name"
        required
        maxLength={80}
        autoComplete="name"
      />
      <label htmlFor="enquiry-contact">Preferred contact method</label>
      <select id="enquiry-contact" name="contact">
        <option>Email</option>
        <option>Phone — please arrange a call by email</option>
      </select>
      <label htmlFor="enquiry-specialty">Area of care</label>
      <select id="enquiry-specialty" name="specialty">
        <option>Not sure — would like guidance</option>
        {specialties.map((s) => (
          <option key={s.slug}>{s.title}</option>
        ))}
      </select>
      <label htmlFor="enquiry-date">Preferred date (optional)</label>
      <input id="enquiry-date" name="date" type="date" />
      <p className="small-print">
        Please do not include medical records, photographs or detailed health
        information in an ordinary email. Date selection does not indicate
        availability.
      </p>
      <button className="button" type="submit">
        <Mail size={17} />
        Open email application
      </button>
      {prepared && (
        <p role="status">
          Your email application has been requested. Please review and send the
          email there. If it did not open, use the contact links on this page.
          No appointment has been booked.
        </p>
      )}
    </form>
  );
}
