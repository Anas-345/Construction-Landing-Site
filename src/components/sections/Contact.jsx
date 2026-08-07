import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  MessageSquare,
  Send,
  CheckCircle2,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import Container from "../common/Container.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import Reveal from "../common/Reveal.jsx";
import SpotlightCard from "../common/SpotlightCard.jsx";
import { buttonStyles } from "../common/Button.jsx";
import { contactInfo } from "../../data/data.js";
import FieldWrapper from "../common/FieldWrapper.jsx";

const initialForm = { name: "", email: "", phone: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const validate = (values) => {
    const e = {};
    if (!values.name.trim()) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      e.email = "Please enter a valid email address.";
    if (values.message.trim().length < 10)
      e.message = "Message should be at least 10 characters.";
    return e;
  };

  const handleChange = (ev) => {
    const { name, value } = ev.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate(form);
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setStatus("submitting");
    setTimeout(() => {
      console.log("Form submitted");
      setForm(initialForm);
      setStatus("success");
    }, 1500);
  }

  function fieldClass(err) {
    return `w-full rounded-2xl border bg-white px-11 py-3.5 text-sm text-ink-dark placeholder:text-slate-400 focus:outline-none focus:ring-2 transition duration-200 dark:bg-secondary dark:text-white ${
      err
        ? "border-red-400 focus:border-red-400 focus:ring-red-300"
        : "border-slate-300 focus:border-primary focus:ring-primary/30 dark:border-white/10"
    }`;
  }

  return (
    <section
      id="contact"
      className="bg-gray-100/80 py-16 sm:py-20 lg:py-28 dark:bg-secondary relative"
    >
      <Container>
        <Reveal direction="up">
          <SectionHeading
            eyebrow="Get in Touch"
            title="Request Your Consultation"
            subtitle="Tell us about your upcoming project and receive a detailed response within one business day."
          />
        </Reveal>

        <Reveal direction="up" delay={100}>
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-5 items-stretch">
            <div className="rounded-3xl bg-gradient-dark p-8 text-white lg:col-span-2 shadow-2xl flex flex-col justify-between border border-white/10 h-full">
              <div>
                <h3 className="text-2xl font-extrabold">Contact Information</h3>
                <p className="mt-2 text-xs text-slate-300">
                  Reach out to our project estimators and general contracting
                  supervisors directly.
                </p>
                <ul className="mt-8 space-y-6 text-sm">
                  {contactInfo.map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-primary shadow-md">
                        <item.icon className="h-5 w-5" />
                      </span>
                      <div>
                        {item.lines.map((l, j) => (
                          <p
                            key={j}
                            className={
                              j === 0
                                ? "font-bold text-white text-xs sm:text-sm"
                                : "text-xs text-slate-300"
                            }
                          >
                            {l}
                          </p>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 rounded-2xl bg-gradient-brand p-5 text-white shadow-xl">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider">
                  <ShieldCheck className="h-4 w-4" /> Priority Phone Desk
                </div>
                <p className="mt-1 text-lg font-black">+1 (555) 012-3456</p>
                <p className="mt-0.5 text-xs font-semibold opacity-90">
                  Instant project dispatch line
                </p>
              </div>
            </div>

            <SpotlightCard className="lg:col-span-3 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl dark:border-white/10 dark:bg-secondary-light flex flex-col justify-between h-full">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full min-h-[350px] flex-col items-center justify-center text-center p-6"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-gradient-brand text-white shadow-xl">
                    <CheckCircle2 className="h-9 w-9" />
                  </span>
                  <h3 className="mt-6 text-2xl font-black text-ink-dark dark:text-white">
                    Consultation Request Sent!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-300 leading-relaxed">
                    Thank you! A senior BuildRight structural estimator will
                    review your project details and reach out within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 rounded-full bg-white/10 px-6 py-2.5 text-xs font-bold text-ink-dark hover:bg-gradient-brand hover:text-white dark:text-white transition"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col justify-between h-full space-y-6"
                >
                  <div className="space-y-5 flex-1 flex flex-col justify-between">
                    <div className="grid gap-5 sm:grid-cols-2">
                      {[
                        {
                          icon: User,
                          error: errors.name,
                          value: form.name,
                          placeholder: "Full Name *",
                          name: "name",
                          type: "text",
                        },
                        {
                          icon: Mail,
                          error: errors.email,
                          value: form.email,
                          placeholder: "Email Address *",
                          name: "email",
                          type: "email",
                        },
                      ].map((i) => (
                        <FieldWrapper key={i.name} icon={i.icon} error={i.error}>
                          <input
                            type={i.type}
                            name={i.name}
                            value={i.value}
                            onChange={handleChange}
                            placeholder={i.placeholder}
                            aria-invalid={!!i.error}
                            className={fieldClass(i.error)}
                          />
                        </FieldWrapper>
                      ))}
                    </div>

                    <FieldWrapper icon={Phone} error="">
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Phone Number (Optional)"
                        className={fieldClass("")}
                      />
                    </FieldWrapper>

                    <FieldWrapper icon={MessageSquare} error={errors.message}>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project scope, location, and desired timeline... *"
                        rows="5"
                        aria-invalid={!!errors.message}
                        className={`${fieldClass(errors.message)} resize-none flex-1 min-h-[140px]`}
                      />
                    </FieldWrapper>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className={`${buttonStyles.primary} inline-flex w-full items-center justify-center gap-2 py-4 text-white font-bold text-sm shadow-xl disabled:cursor-not-allowed disabled:opacity-70 mt-auto cursor-pointer`}
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Submitting
                        Request...
                      </>
                    ) : (
                      <>
                        Send Consultation Request <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </SpotlightCard>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
