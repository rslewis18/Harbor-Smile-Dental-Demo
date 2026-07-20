import { FormEvent, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";

const phoneDisplay = "(555) 013-9064";
const phoneHref = "+15550139064";

const services = [
  ["Exams and Cleanings", "Preventive visits, routine cleanings, and clear next-step recommendations."],
  ["Fillings", "Restorative care conversations for damaged or decayed teeth after an in-office exam."],
  ["Crowns", "Support for cracked, worn, or restored teeth when recommended by a dentist."],
  ["Emergency Dental Visits", "A clear call path for dental pain, injury, swelling, or urgent concerns."],
  ["Teeth Whitening", "Cosmetic whitening conversations with expectations discussed in office."],
  ["Veneer Consultations", "Smile-goal conversations without promising outcomes online."],
  ["Family Dentistry", "Appointment pathways for adults and children in a comfortable setting."],
  ["New-Patient Visits", "Simple intake flow that helps new patients understand what to expect."],
];

const chatAnswers: Record<string, string> = {
  "Are you accepting new patients?":
    "This demo routes new patients to request an appointment. A live practice would confirm availability before scheduling.",
  "Do you offer emergency appointments?":
    "For severe swelling, trouble breathing, trauma, or medical emergencies, seek emergency care. For dental concerns, call the practice for guidance.",
  "What insurance plans do you accept?":
    "A real site could collect insurance questions and direct patients to the front office. This demo does not verify coverage.",
  "Can I request an appointment online?":
    "Yes. Online requests are not confirmed appointments until the practice contacts the patient.",
  "Do you offer cosmetic dentistry?":
    "The demo includes whitening and veneer consultations. A dentist would discuss options, risks, and suitability in person.",
};

function AppointmentForm() {
  const [status, setStatus] = useState<"idle" | "success">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }
    setStatus("success");
    event.currentTarget.reset();
  }

  return (
    <form className="appointment-form" onSubmit={handleSubmit} noValidate>
      <label>
        Name
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" autoComplete="tel" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" />
      </label>
      <label>
        Appointment type
        <select name="appointmentType" defaultValue="" required>
          <option value="" disabled>
            Select a visit type
          </option>
          <option>New patient visit</option>
          <option>Cleaning</option>
          <option>Dental concern</option>
          <option>Cosmetic consultation</option>
          <option>Insurance or payment question</option>
        </select>
      </label>
      <label>
        Preferred day
        <select name="preferredDay" defaultValue="" required>
          <option value="" disabled>
            Select a day
          </option>
          <option>Monday</option>
          <option>Tuesday</option>
          <option>Wednesday</option>
          <option>Thursday</option>
          <option>Friday</option>
        </select>
      </label>
      <label>
        Preferred contact
        <select name="contact" defaultValue="" required>
          <option value="" disabled>
            Select contact method
          </option>
          <option>Phone</option>
          <option>Email</option>
          <option>Text</option>
        </select>
      </label>
      <label className="wide">
        Optional message
        <textarea
          name="message"
          rows={4}
          placeholder="Share scheduling preferences or general questions. Do not submit urgent medical details here."
        />
      </label>
      <p className="form-note wide">
        Demonstration form only. Online requests are not confirmed appointments
        until contacted by the practice.
      </p>
      <button className="button primary wide" type="submit">
        Request an Appointment
      </button>
      {status === "success" && (
        <p className="success wide" role="status">
          Demo success: a live site would notify the front office and send a
          follow-up message.
        </p>
      )}
    </form>
  );
}

function Chatbot() {
  const questions = useMemo(() => Object.keys(chatAnswers), []);
  const [open, setOpen] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState(questions[0]);

  return (
    <div className="chat-shell">
      {open && (
        <aside className="chat-panel" aria-label="Demo dental assistant">
          <div className="chat-head">
            <div>
              <strong>Dental Assistant Demo</strong>
              <span>Scripted info only. No diagnosis or medical advice.</span>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close demo assistant">
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <p>
            I can help with appointment requests, service questions, and payment
            information. I cannot assess symptoms.
          </p>
          <div className="quick-list" aria-label="Dental quick questions">
            {questions.map((question) => (
              <button
                key={question}
                type="button"
                className={question === activeQuestion ? "active" : ""}
                onClick={() => setActiveQuestion(question)}
              >
                {question}
              </button>
            ))}
          </div>
          <div className="chat-answer" role="status">
            {chatAnswers[activeQuestion]}
          </div>
        </aside>
      )}
      <button
        className="chat-trigger"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <MessageCircle size={20} aria-hidden="true" />
        Ask Demo
      </button>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Harbor Smile Dental home">
          <span className="brand-mark">HS</span>
          <span>
            <strong>Harbor Smile Dental</strong>
            <small>Practice Demo</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((current) => !current)}
        >
          Menu
        </button>
        <nav id="site-nav" className={menuOpen ? "open" : ""} aria-label="Primary navigation">
          <a href="#new-patients">New Patients</a>
          <a href="#services">Services</a>
          <a href="#payment">Payment</a>
          <a href="#faq">FAQ</a>
          <a href="#appointment">Appointment</a>
        </nav>
        <a className="header-call" href={`tel:${phoneHref}`}>
          <Phone size={18} aria-hidden="true" />
          {phoneDisplay}
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">General and cosmetic dental demo</p>
            <h1>Dental Care That Feels Clear, Comfortable, and Personal</h1>
            <p>
              Whether you need routine care or help with a dental concern, our
              team makes the next step simple.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#appointment">
                Request an Appointment
              </a>
              <a className="button secondary" href={`tel:${phoneHref}`}>
                Call the Practice
              </a>
            </div>
            <div className="care-note">
              <AlertTriangle size={19} aria-hidden="true" />
              <span>
                If you are experiencing a medical emergency, call emergency
                services. Online requests are not confirmed appointments.
              </span>
            </div>
          </div>
          <div className="hero-image" aria-label="Dental consultation demo image" />
        </section>

        <section className="patient-path" id="new-patients">
          <div>
            <p className="eyebrow">New Patients</p>
            <h2>A calm path from concern to contact.</h2>
            <p>
              The demo gives patients three easy choices: request an appointment,
              call the practice, or ask the demo assistant a general question.
            </p>
          </div>
          <div className="path-cards">
            {[
              ["Request", "Submit preferred day, visit type, and contact method."],
              ["Confirm", "The practice follows up before any appointment is final."],
              ["Prepare", "Patients know what to bring and what to expect."],
            ].map(([title, copy]) => (
              <article key={title}>
                <CalendarCheck size={22} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="conversion-strip" aria-label="Website conversion features">
          <span>
            <CalendarCheck size={18} aria-hidden="true" /> Appointment request
          </span>
          <span>
            <MessageCircle size={18} aria-hidden="true" /> Demo patient assistant
          </span>
          <span>
            <Send size={18} aria-hidden="true" /> Follow-up messaging
          </span>
          <span>
            <Phone size={18} aria-hidden="true" /> Mobile call action
          </span>
        </section>

        <section className="section services" id="services">
          <div className="section-heading">
            <p className="eyebrow">Dental Services</p>
            <h2>Service clarity helps patients choose the right next step.</h2>
          </div>
          <div className="service-grid">
            {services.map(([title, copy]) => (
              <article key={title}>
                <CheckCircle2 size={21} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section trust">
          <div>
            <p className="eyebrow">Why Patients Reach Out</p>
            <h2>Trust should feel practical, not overclaimed.</h2>
          </div>
          <div className="trust-list">
            {[
              "Comfort-forward experience",
              "Clear treatment conversations",
              "New-patient friendly process",
              "Payment questions welcomed",
            ].map((item) => (
              <span key={item}>
                <ShieldCheck size={18} aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="section payment" id="payment">
          <div>
            <p className="eyebrow">Insurance and Payment</p>
            <h2>Make financial questions easier to ask.</h2>
            <p>
              The demo invites patients to ask about insurance and payment
              options without claiming coverage, plan participation, or approval.
            </p>
            <a className="text-link" href="#appointment">
              Ask a payment question <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="payment-card">
            <p>
              A live version can route insurance questions to the front office,
              trigger follow-up reminders, and help patients understand what to
              bring to their visit.
            </p>
          </div>
        </section>

        <section className="section reviews">
          <div className="section-heading">
            <p className="eyebrow">Sample Testimonials</p>
            <h2>Warm social proof, clearly labeled as demonstration content.</h2>
          </div>
          <div className="review-grid">
            {[
              ["The appointment request felt easy and low-pressure.", "Sample patient"],
              ["I understood that the office would confirm timing before anything was scheduled.", "Sample new patient"],
              ["The service pages made it easier to know what to ask about.", "Sample patient"],
            ].map(([quote, name]) => (
              <article key={quote}>
                <div className="stars" aria-label="Sample five-star rating">
                  <Star size={16} aria-hidden="true" />
                  <Star size={16} aria-hidden="true" />
                  <Star size={16} aria-hidden="true" />
                  <Star size={16} aria-hidden="true" />
                  <Star size={16} aria-hidden="true" />
                </div>
                <p>"{quote}"</p>
                <strong>{name}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="section areas">
          <div>
            <p className="eyebrow">Service Area</p>
            <h2>Fictional local context for portfolio review.</h2>
            <p>
              Demo Harbor, West Marina, Oak Point, East Village, and nearby
              communities. This is not a real practice address.
            </p>
          </div>
          <MapPin size={40} aria-hidden="true" />
        </section>

        <section className="section form-section" id="appointment">
          <div>
            <p className="eyebrow">Appointment Request</p>
            <h2>Give patients a simple, safe way to raise their hand.</h2>
            <p>
              The form captures scheduling intent and contact preferences. It
              avoids collecting sensitive health details and makes clear that the
              practice must confirm availability.
            </p>
          </div>
          <AppointmentForm />
        </section>

        <section className="section faq" id="faq">
          <div className="section-heading">
            <p className="eyebrow">FAQ</p>
            <h2>Patient questions answered without medical advice.</h2>
          </div>
          <div className="faq-list">
            {[
              ["Are online requests confirmed appointments?", "No. The practice must contact the patient to confirm date, time, and visit details."],
              ["Can the chatbot assess symptoms?", "No. The demo assistant provides general information only and does not diagnose or give medical advice."],
              ["What should I do in an emergency?", "For medical emergencies, call emergency services. For urgent dental concerns, call the dental practice directly."],
              ["Do you accept my insurance?", "This demo does not verify coverage. A live site can route insurance questions to the front office."],
            ].map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="final-cta">
          <p className="eyebrow">Ready for a clearer patient path?</p>
          <h2>Make it easy for new and returning patients to take the next step.</h2>
          <a className="button primary" href="#appointment">
            Request an Appointment
          </a>
        </section>
      </main>

      <footer className="footer">
        <div>
          <strong>Harbor Smile Dental</strong>
          <p>Fictional dental practice demo. {phoneDisplay} · Demo City, ST 00000</p>
        </div>
        <p className="disclaimer">
          This is a demonstration website created by Backend Brilliance. The
          business name, testimonials, contact details, and service information
          shown are fictional and provided for illustrative purposes.
        </p>
      </footer>

      <a className="mobile-call" href={`tel:${phoneHref}`}>
        <Phone size={18} aria-hidden="true" />
        Call
      </a>
      <Chatbot />
    </div>
  );
}

export default App;
