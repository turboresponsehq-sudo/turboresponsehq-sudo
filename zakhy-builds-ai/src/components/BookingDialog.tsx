import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight } from "./Brand";

type BookingDialogProps = {
  open: boolean;
  onClose: () => void;
};

export function BookingDialog({ open, onClose }: BookingDialogProps) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    if (open) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const close = () => {
    setSubmitted(false);
    onClose();
  };

  if (!open) return null;

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={close}>
      <section
        className="booking-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="dialog-close" type="button" onClick={close} aria-label="Close booking form">×</button>
        {submitted ? (
          <div className="booking-success">
            <span className="success-number">01</span>
            <h2 id="booking-title">REQUEST RECEIVED.</h2>
            <p>Thank you. We’ll reach out with the next available time to discuss your creator system.</p>
            <button className="button button--dark" type="button" onClick={close}>RETURN TO SITE <ArrowUpRight /></button>
          </div>
        ) : (
          <>
            <p className="eyebrow">START THE CONVERSATION</p>
            <h2 id="booking-title">BUILD YOUR<br />NEXT SYSTEM.</h2>
            <p className="dialog-intro">Tell us a little about your business. This demo shows the future booking experience; submissions are not sent yet.</p>
            <form onSubmit={handleSubmit} className="booking-form">
              <label>
                Name
                <input name="name" required autoComplete="name" placeholder="Your name" />
              </label>
              <label>
                Email
                <input name="email" required type="email" autoComplete="email" placeholder="you@brand.com" />
              </label>
              <label>
                What do you want to build?
                <select name="interest" defaultValue="">
                  <option value="" disabled>Select a service</option>
                  <option>AI website</option>
                  <option>Creator business automation</option>
                  <option>Booking & lead capture</option>
                  <option>Analytics dashboard</option>
                  <option>AI chatbot</option>
                  <option>Merch & monetization</option>
                </select>
              </label>
              <button className="button button--dark button--wide" type="submit">REQUEST A CALL <ArrowUpRight /></button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}
