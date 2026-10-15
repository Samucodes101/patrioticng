import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Send, Globe, CheckCircle2, Check } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const API_URL = import.meta.env.VITE_API_URL || "https://patrioticng.org/backend";

const dialCodes: { country: string; code: string; flag: string }[] = [
  { country: "Australia", code: "61", flag: "🇦🇺" },
  { country: "Canada", code: "1", flag: "🇨🇦" },
  { country: "Germany", code: "49", flag: "🇩🇪" },
  { country: "Nigeria", code: "234", flag: "🇳🇬" },
  { country: "United Kingdom", code: "44", flag: "🇬🇧" },
  { country: "United States", code: "1", flag: "🇺🇸" },
];

interface DiasporaFormData {
  name: string;
  email: string;
  phone: string;
  country: string;
  profession?: string;
  ageBracket: string;
  giveBack: string[];
  about: string[];
  hopes: string[];
  message: string;
}

// ── Reusable pill toggle for radio (single-select) ──────────────────────────
function RadioPill({
  value,
  selected,
  onChange,
}: {
  value: string;
  selected: boolean;
  onChange: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={`
        relative px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200
        ${
          selected
            ? "bg-primary text-primary-foreground border-primary shadow-md scale-[1.03]"
            : "bg-transparent text-muted-foreground border-border hover:border-primary/60 hover:text-foreground"
        }
      `}
    >
      {value}
    </button>
  );
}

// ── Reusable card toggle for checkbox (multi-select) ────────────────────────
function CheckCard({
  value,
  selected,
  onToggle,
}: {
  value: string;
  selected: boolean;
  onToggle: () => void;
}) {
  // Bold label = text before the first colon; detail = rest
  const colonIdx = value.indexOf(":");
  const label = colonIdx !== -1 ? value.slice(0, colonIdx) : value;
  const detail = colonIdx !== -1 ? value.slice(colonIdx + 1).trim() : null;

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`
        group w-full text-left px-4 py-3 rounded-xl border transition-all duration-200 flex items-start gap-3
        ${
          selected
            ? "border-primary/70 bg-primary/10 shadow-sm"
            : "border-border bg-transparent hover:border-primary/40 hover:bg-primary/5"
        }
      `}
    >
      {/* Custom checkbox indicator */}
      <span
        className={`
          mt-0.5 flex-shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200
          ${selected ? "bg-primary border-primary" : "border-muted-foreground/40 group-hover:border-primary/60"}
        `}
      >
        {selected && <Check className="w-3 h-3 text-primary-foreground" strokeWidth={3} />}
      </span>
      <span className="leading-snug text-sm">
        {detail ? (
          <>
            <span className={`font-semibold ${selected ? "text-foreground" : "text-foreground/80"}`}>
              {label}:
            </span>{" "}
            <span className="text-muted-foreground">{detail}</span>
          </>
        ) : (
          <span className={selected ? "text-foreground" : "text-foreground/80"}>{label}</span>
        )}
      </span>
    </button>
  );
}

// ── Section label ─────────────────────────────────────────────────────────────
function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/70 mb-2 block">
      {children}
    </label>
  );
}

// ── Divider ───────────────────────────────────────────────────────────────────
function Divider() {
  return <div className="border-t border-border/40 my-1" />;
}

// ─────────────────────────────────────────────────────────────────────────────

const DiasporaForm = () => {
  const { toast } = useToast();
  const showError = (description: string) =>
    toast({ variant: "destructive", title: "Please check the form", description });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ageBracket, setAgeBracket] = useState("");
  const [giveBack, setGiveBack] = useState<string[]>([]);
  const [about, setAbout] = useState<string[]>([]);
  const [hopes, setHopes] = useState<string[]>([]);
  const [dialCode, setDialCode] = useState<string>("234");
  const [submittedName, setSubmittedName] = useState<string>("");
  const [isSuccess, setIsSuccess] = useState(false);

  const toggleMulti = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    current: string[],
    value: string
  ) =>
    setter(current.includes(value) ? current.filter((v) => v !== value) : [...current, value]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const name = (formData.get("name") as string).trim();
    const email = (formData.get("email") as string).trim();
    const phoneRaw = (formData.get("phone") as string).replace(/\D/g, "").replace(/^0+/, "");
    const fullPhone = `+${dialCode}${phoneRaw}`;
    const country = (formData.get("country") as string).trim();
    const profession = (formData.get("profession") as string).trim() || undefined;
    const message = (formData.get("message") as string).trim();

    if (name.length < 2 || name.length > 100) return showError("Name must be 2–100 characters.");
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) return showError("Enter a valid email address.");
    if (phoneRaw.length < 5 || phoneRaw.length > 20) return showError("Phone must be 5–20 digits.");
    if (country.length < 2 || country.length > 100) return showError("Country must be 2–100 characters.");
    if (!ageBracket) return showError("Please select your age bracket.");
    if (giveBack.length === 0) return showError("Select at least one way you want to give back.");
    if (about.length === 0) return showError("Select at least one about-yourself option.");
    if (hopes.length === 0) return showError("Select at least one hope for the network.");
    if (message.length < 5 || message.length > 5000) return showError("Message must be 5–5000 characters.");

    const data: DiasporaFormData = {
      name,
      email,
      phone: fullPhone,
      country,
      profession,
      ageBracket,
      giveBack,
      about,
      hopes,
      message,
    };

    setIsSubmitting(true);
    try {
      const response = await fetch(`${API_URL}/diaspora`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Submission failed");

      setSubmittedName(data.name);
      setIsSuccess(true);
      (e.target as HTMLFormElement).reset();
      setAgeBracket("");
      setGiveBack([]);
      setAbout([]);
      setHopes([]);
      setDialCode("234");

      toast({ title: "Success!", description: result.message || "Your application has been submitted." });
    } catch (error: any) {
      const body = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nCountry: ${data.country}\nProfession: ${data.profession || "—"}\n\n${data.message}`;
      const mailto = `mailto:info@patrioticng.org?subject=${encodeURIComponent("[Diaspora Gateway] Registration")}&body=${encodeURIComponent(body)}`;
      toast({ title: "Opening email client", description: "We'll send your message via email instead." });
      window.open(mailto, "_blank");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="diaspora-form" className="py-24 px-6 bg-section-dark scroll-mt-24">
      <div className="container mx-auto max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* ── Left panel ── */}
          <AnimatedSection>
            <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-4 block">
              Join the Gateway
            </span>
            <h2 className="text-4xl md:text-5xl font-display leading-tight mb-5">
              Tell Us About
              <span className="text-gradient-gold block">Your Journey</span>
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-6">
              Welcome! This is a space for Nigerians at home and abroad who still believe in our
              potential.<br /> No matter how much time, skill, or resource you have to give, your
              presence matters. Let's build together.
            </p>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Globe className="w-5 h-5 text-accent" />
              <span>Connecting Nigerians across 6 continents</span>
            </div>
          </AnimatedSection>

          {/* ── Right panel ── */}
          {isSuccess ? (
            // SUCCESS STATE
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="card-premium text-center flex flex-col items-center justify-center min-h-[460px] gap-6"
            >
              <div className="w-20 h-20 rounded-full bg-primary/15 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-display mb-2">Thank you, {submittedName}!</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">
                  Your application has been received. We'll be in touch soon — welcome to the
                  Patriotic Network.
                </p>
              </div>
              <Button
                onClick={() => { setIsSuccess(false); setSubmittedName(""); }}
                variant="outline"
              >
                Submit another response
              </Button>
            </motion.div>
          ) : (
            // FORM STATE
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card-premium space-y-5"
            >
              {/* Name + Email */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <FieldLabel>Full name</FieldLabel>
                  <Input name="name" required maxLength={100} className="h-12" />
                </div>
                <div>
                  <FieldLabel>Email</FieldLabel>
                  <Input type="email" name="email" required maxLength={255} className="h-12" />
                </div>
              </div>

              {/* Phone + Country */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <FieldLabel>Phone</FieldLabel>
                  <div className="flex gap-2">
                    <Select value={dialCode} onValueChange={setDialCode}>
                      <SelectTrigger className="h-12 w-[130px] shrink-0">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {dialCodes.map((d) => (
                          <SelectItem key={`${d.country}-${d.code}`} value={d.code}>
                            {d.flag} +{d.code}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Input type="tel" name="phone" required className="h-12 flex-1" placeholder="8012345678" />
                  </div>
                </div>
                <div>
                  <FieldLabel>Country</FieldLabel>
                  <Input name="country" required maxLength={100} className="h-12" />
                </div>
              </div>

              {/* Profession */}
              <div>
                <FieldLabel>Profession <span className="normal-case font-normal text-muted-foreground/60">(optional)</span></FieldLabel>
                <Input name="profession" maxLength={150} className="h-12" />
              </div>

              <Divider />

              {/* Age Bracket */}
              <div>
                <FieldLabel>Age bracket</FieldLabel>
                <div className="flex flex-wrap gap-2">
                  {["15 – 19", "20 – 27", "28 – 35", "36 – 45", "46 – 55", "56 and above"].map((opt) => (
                    <RadioPill
                      key={opt}
                      value={opt}
                      selected={ageBracket === opt}
                      onChange={() => setAgeBracket(opt)}
                    />
                  ))}
                </div>
              </div>

              <Divider />

              {/* Q1 */}
              <div>
                <FieldLabel>
                  How are you looking to give back?{" "}
                  <span className="normal-case font-normal text-muted-foreground/60">Select all that apply</span>
                </FieldLabel>
                <div className="flex flex-col gap-2">
                  {[
                    "By Sharing My Skills: Mentoring, teaching, professional consulting, or running workshops.",
                    "By Creating Opportunities: Offering internships, job openings, scholarships, or business connections.",
                    "By Contributing Resources (Cash/Kind): Supporting local projects, funding initiatives, or donating materials.",
                    "By Spreading Hope & Advocacy: Amplifying positive stories, organizing local meetups, or helping drive community awareness.",
                    "I'm not sure yet: I just want to be around like-minded patriots and find my footing.",
                  ].map((opt) => (
                    <CheckCard
                      key={opt}
                      value={opt}
                      selected={giveBack.includes(opt)}
                      onToggle={() => toggleMulti(setGiveBack, giveBack, opt)}
                    />
                  ))}
                </div>
              </div>

              <Divider />

              {/* Q2 */}
              <div>
                <FieldLabel>
                  Tell us about yourself{" "}
                  <span className="normal-case font-normal text-muted-foreground/60">Select all that apply</span>
                </FieldLabel>
                <div className="flex flex-col gap-2">
                  {[
                    "Home-Based Patriot: I live in Nigeria and want to impact my immediate local community.",
                    "Diaspora Patriot: I live abroad but my heart is at home, and I want to stay connected and give back.",
                    "Youth / Student: I want to build my capacity while learning how to serve my country.",
                    "Professional / Entrepreneur: I want to leverage my business or career network for nation-building.",
                  ].map((opt) => (
                    <CheckCard
                      key={opt}
                      value={opt}
                      selected={about.includes(opt)}
                      onToggle={() => toggleMulti(setAbout, about, opt)}
                    />
                  ))}
                </div>
              </div>

              <Divider />

              {/* Q3 */}
              <div>
                <FieldLabel>
                  What do you hope to get from this network?{" "}
                  <span className="normal-case font-normal text-muted-foreground/60">Select all that apply</span>
                </FieldLabel>
                <div className="flex flex-col gap-2">
                  {[
                    "Inspiration & Hope: Seeing stories of positive impact and real change happening in Nigeria.",
                    "A Network of Like-Minded People: Connecting with other Nigerians who refuse to give up on the country.",
                    "Structured Outlets to Help: Finding vetted, credible projects where my time or resources won't be wasted.",
                    "Personal Growth: Developing leadership skills through service and collaboration.",
                  ].map((opt) => (
                    <CheckCard
                      key={opt}
                      value={opt}
                      selected={hopes.includes(opt)}
                      onToggle={() => toggleMulti(setHopes, hopes, opt)}
                    />
                  ))}
                </div>
              </div>

              <Divider />

              {/* Message */}
              <div>
                <FieldLabel>Your message</FieldLabel>
                <Textarea name="message" required rows={5} maxLength={1500} className="resize-none" />
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full h-12 btn-primary">
                {isSubmitting ? "Sending…" : "Join the Gateway"}
                <Send className="ml-2 w-4 h-4" />
              </Button>
            </motion.form>
          )}
        </div>
      </div>
    </section>
  );
};

export default DiasporaForm;