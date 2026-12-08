import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import PageLayout from "../components/Layout/PageLayout";
import PageHeader from "../components/Layout/PageHeader";
import { toast } from "react-hot-toast";
import Button from "../components/Buttons/Button";
import PanelCard from "../components/Cards/PanelCard";
import AnimatedIcon from "../components/Icons/AnimatedIcon";
import {
  ShieldCheck,
  GraduationCap,
  MapPin,
} from "lucide-react";

const ContactUs = () => {
  const form = useRef(null);
  const [sending, setSending] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();

    if (sending) return;

    setSending(true);

    try {
      await emailjs.sendForm(
        "Anshumanmorey",
        "template_6i9ugya",
        form.current,
        "WyWS68ennaUOloT8W"
      );

      toast.success("Message sent successfully!");
      form.current?.reset();

    } catch {
      toast.error(
        "Failed to send message. Please try again later."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <PageLayout centered={false}>

      {/* Background Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[120px]" />
      </div>

      <div className="contact-content relative z-10 w-full max-w-6xl text-white font-[font1]">

        <PageHeader
          title="Contact Us"
          description="Need assistance with study materials, faculty access, or the platform?"
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 md:gap-8 items-stretch">

          {/* Support Information */}
          <div className="order-2 lg:order-1 lg:col-span-2 flex flex-col gap-5">

            {/* Faculty Registration & Access */}
            <PanelCard className="p-6 flex-1">

             <div className="flex justify-center md:justify-start mb-3">
  <AnimatedIcon
    icon={ShieldCheck}
    size={32}
    strokeWidth={1.8}
    className="text-purple-400"
  />
</div>
              <h3 className="text-xl font-bold mb-3 text-center md:text-left">
                Faculty Registration & Access
              </h3>

             <p className="font-sans text-sm md:text-base font-normal text-gray-300 leading-relaxed">
                Faculty members who wish to register must
                have their email address authorized before
                creating an account.
              </p>

             <p className="font-sans text-sm md:text-base font-normal text-gray-300 leading-relaxed mt-3">
                Contact the platform administrator to request
                registration access.
              </p>

            </PanelCard>

            {/* Academic Support */}
            <PanelCard className="p-6 flex-1">

<div className="flex justify-center md:justify-start mb-3">
  <AnimatedIcon
    icon={GraduationCap}
    size={36}
    strokeWidth={1.8}
    className="text-purple-400"
  />
</div>
              <h3 className="text-xl font-bold mb-3 text-center md:text-left ">
                Academic Support
              </h3>

              <p className="font-sans text-sm md:text-base font-normal text-gray-300 leading-relaxed">
                For questions regarding study materials,
                missing notes or academic content, please
                contact the respective faculty.
              </p>

              <div className="flex items-start gap-3 mt-5 pt-4 border-t border-white/10">

                <AnimatedIcon
  icon={MapPin}
  size={20}
  strokeWidth={1.8}
  className="text-purple-400"
/>

               <p className="font-sans text-sm md:text-base font-normal text-gray-300 leading-relaxed">
                    Floor 1, Block A, MCA Department.
                </p>

              </div>

            </PanelCard>

          </div>

          {/* Contact Form */}
          <div className="order-1 lg:order-2 lg:col-span-3">

           <PanelCard className="p-5 lg:p-6 h-full flex flex-col">

              <h3 className="text-2xl font-bold mb-2 text-center md:text-left">
                Get in Touch
              </h3>

        <p className="font-sans text-sm md:text-base font-normal text-gray-300 leading-relaxed mb-4 text-center md:text-left">
                Registration requests, technical issues,
                feedback or suggestions.
              </p>

              <form
                ref={form}
                onSubmit={sendEmail}
               className="flex flex-col gap-3 md:gap-4 flex-1"
              >

                <input
                  name="name"
                  type="text"
                  placeholder="Full Name"
                  aria-label="Full Name"
                  autoComplete="name"
                  required
                  className="auth-input"
                />

                <input
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  aria-label="Email Address"
                  autoComplete="email"
                  required
                  className="auth-input"
                />

                <select
                  name="subject"
                  aria-label="Select Subject"
                  defaultValue=""
                  required
                  className="auth-input cursor-pointer"
                >
                  <option value="" disabled>
                    Select Subject
                  </option>

                  <option value="Faculty Registration Request">
                    Faculty Registration Request
                  </option>

                  <option value="Login or Access Issue">
                    Login or Access Issue
                  </option>

                  <option value="Study Material Issue">
                    Study Material Issue
                  </option>

                  <option value="Technical Support">
                    Technical Support
                  </option>

                  <option value="Feedback & Suggestions">
                    Feedback & Suggestions
                  </option>

                  <option value="Other">
                    Other
                  </option>
                </select>

                <textarea
                  name="message"
                  rows="6"
                  placeholder="Your message..."
                  aria-label="Your message"
                  required
                  className="auth-input min-h-[100px] md:min-h-[140px] md:flex-1 resize-none"
                />

                <Button
                  label={sending ? "Sending..." : "Send Message"}
                  variant="contact"
                  type="submit"
                  disabled={sending}
                  className="contact-submit"
                />

              </form>

            </PanelCard>

          </div>

        </div>
      </div>
    </PageLayout>
  );
};

export default ContactUs;