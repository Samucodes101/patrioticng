import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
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
import { Send, Globe, CheckCircle2 } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const API_URL = "https://patrioticng.org/backend";

const interestOptions = [
  "Diaspora Mortgage Scheme",
  "Trust-Based Investment",
  "Knowledge Transfer & Mentorship",
  "Business Development",
  "Infrastructure Projects",
  "Civic Participation",
  "Other",
];

// Common dial codes — alphabetised by country name. "+" prefix omitted in value for clean concatenation.
const dialCodes: { country: string; code: string; flag: string }[] = [
  { country: "Australia", code: "61", flag: "🇦🇺" },
  { country: "Brazil", code: "55", flag: "🇧🇷" },
  { country: "Canada", code: "1", flag: "🇨🇦" },
  { country: "China", code: "86", flag: "🇨🇳" },
  { country: "France", code: "33", flag: "🇫🇷" },
  { country: "Germany", code: "49", flag: "🇩🇪" },
  { country: "Ghana", code: "233", flag: "🇬🇭" },
  { country: "India", code: "91", flag: "🇮🇳" },
  { country: "Ireland", code: "353", flag: "🇮🇪" },
  { country: "Italy", code: "39", flag: "🇮🇹" },
  { country: "Japan", code: "81", flag: "🇯🇵" },
  { country: "Kenya", code: "254", flag: "🇰🇪" },
  { country: "Netherlands", code: "31", flag: "🇳🇱" },
  { country: "Nigeria", code: "234", flag: "🇳🇬" },
  { country: "Saudi Arabia", code: "966", flag: "🇸🇦" },
  { country: "South Africa", code: "27", flag: "🇿🇦" },
  { country: "Spain", code: "34", flag: "🇪🇸" },
  { country: "UAE", code: "971", flag: "🇦🇪" },
  { country: "United Kingdom", code: "44", flag: "🇬🇧" },
  { country: "United States", code: "1", flag: "🇺🇸" },
];

// Local phone digits only (no leading 0). 6–14 digits to keep total within E.164's 15-digit limit.
const localPhoneRegex = /^[1-9]\d{5,13}$/;

const diasporaSchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  dialCode: z.string().min(1, "Select a country code"),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/\D/g, "").replace(/^0+/, ""))
    .refine((v) => localPhoneRegex.test(v), {
      message: "Enter a valid phone number (digits only, no leading 0)",
    }),
  country: z.string().trim().min(2, "Country is required").max(100),
  profession: z.string().trim().max(150).optional().or(z.literal("")),
  interest: z.string().min(1, "Please select an area of interest"),
  message: z.string().trim().min(10, "Tell us a bit more").max(1500),
});

const DiasporaForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [interest, setInterest] = useState<string>("");
  const [dialCode, setDialCode] = useState<string>("234"); // Nigeria default
  const [submittedName, setSubmittedName] = useState<string>("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: (fd.get("name") as string) ?? "",
      email: (fd.get("email") as string) ?? "",
      dialCode,
      phone: (fd.get("phone") as string) ?? "",
      country: (fd.get("country") as string) ?? "",
      profession: (fd.get("profession") as string) ?? "",
      interest,
      message: (fd.get("message") as string) ?? "",
    };

    const parsed = diasporaSchema.safeParse(payload);
    if (!parsed.success) {
      toast({
        title: "Please check your details",
        description: parsed.error.issues[0]?.message ?? "Invalid input",
        variant: "destructive",
      });
      return;
    }

    const fullPhone = `+${parsed.data.dialCode}${parsed.data.phone}`;

    setIsSubmitting(true);
    try {
      // TODO: replace with dedicated /diaspora endpoint when backend ready
      const response = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: parsed.data.name,
          email: parsed.data.email,
          subject: `[Diaspora Gateway] ${parsed.data.interest}`,
          message: `Phone: ${fullPhone}\nCountry: ${parsed.data.country}\nProfession: ${
            parsed.data.profession || "—"
          }\nInterest: ${parsed.data.interest}\n\n${parsed.data.message}`,
        }),
      });
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      const data = await response.json();
      if (!data.success) throw new Error(data.message || "Failed to send");

      setSubmittedName(parsed.data.name);
      setIsSuccess(true);
      (e.target as HTMLFormElement).reset();
      setInterest("");
      setDialCode("234");
    } catch (error) {
      const body = `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\nPhone: ${fullPhone}\nCountry: ${parsed.data.country}\nProfession: ${parsed.data.profession || "—"}\nInterest: ${parsed.data.interest}\n\n${parsed.data.message}`;
      const mailto = `mailto:diaspora@patrioticng.org?subject=${encodeURIComponent(
        `[Diaspora Gateway] ${parsed.data.interest}`
      )}&body=${encodeURIComponent(body)}`;
      toast({
        title: "Opening your email client",
        description: "We'll send your message via email instead.",
      });
      window.open(mailto, "_blank");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="diaspora-form" className="py-24 px-6 bg-section-dark scroll-mt-24">
      <div className="container mx-auto max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: intro */}
          <AnimatedSection>
            <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-4 block">
              Join the Gateway
            </span>
            <h2 className="text-4xl md:text-5xl font-display leading-tight mb-5">
              Tell Us About
              <span className="text-gradient-gold block">Your Journey</span>
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-6">
              Whether you're investing, mentoring, building, or returning home —
              share where you are and what you'd like to contribute. A member of
              our diaspora team will follow up personally.
            </p>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Globe className="w-5 h-5 text-accent" />
              <span>Connecting Nigerians across 6 continents</span>
            </div>
          </AnimatedSection>

          {/* Right: form OR success */}
          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="card-premium text-center flex flex-col items-center justify-center min-h-[460px]"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
                className="w-20 h-20 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center mb-6"
              >
                <CheckCircle2 className="w-10 h-10 text-accent" />
              </motion.div>
              <h3 className="text-3xl font-display mb-3">
                Thank you{submittedName ? `, ${submittedName.split(" ")[0]}` : ""}.
              </h3>
              <p className="text-muted-foreground max-w-sm mb-8 leading-relaxed">
                You're now part of the Patriotic Nigeria Network diaspora community.
                A member of our team will reach out within 3–5 business days to
                discuss next steps.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
                <Button
                  onClick={() => {
                    setIsSuccess(false);
                    setSubmittedName("");
                  }}
                  variant="outline"
                  className="flex-1 h-12 rounded-lg"
                >
                  Submit another response
                </Button>
                <Button
                  asChild
                  className="flex-1 h-12 btn-primary rounded-lg"
                >
                  <a href="/impact-stories">Explore impact stories</a>
                </Button>
              </div>
            </motion.div>
          ) : (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card-premium space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block tracking-wide uppercase">
                  Full name
                </label>
                <Input
                  name="name"
                  required
                  maxLength={100}
                  placeholder="e.g. Adaeze Okonkwo"
                  className="h-12 bg-background/50 border-border focus:border-accent rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block tracking-wide uppercase">
                  Email
                </label>
                <Input
                  type="email"
                  name="email"
                  required
                  maxLength={255}
                  placeholder="you@example.com"
                  className="h-12 bg-background/50 border-border focus:border-accent rounded-lg"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block tracking-wide uppercase">
                  Phone number
                </label>
                <div className="flex gap-2">
                  <Select value={dialCode} onValueChange={setDialCode}>
                    <SelectTrigger className="h-12 w-[130px] shrink-0 bg-background/50 border-border focus:border-accent rounded-lg">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="max-h-72">
                      {dialCodes.map((d) => (
                        <SelectItem key={`${d.country}-${d.code}`} value={d.code}>
                          <span className="mr-2">{d.flag}</span>
                          +{d.code}
                          <span className="text-muted-foreground ml-2 text-xs">
                            {d.country}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    type="tel"
                    name="phone"
                    required
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={15}
                    pattern="[0-9]{6,14}"
                    placeholder="8012345678"
                    className="h-12 flex-1 bg-background/50 border-border focus:border-accent rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block tracking-wide uppercase">
                  Country of residence
                </label>
                <Input
                  name="country"
                  required
                  maxLength={100}
                  placeholder="e.g. United Kingdom"
                  className="h-12 bg-background/50 border-border focus:border-accent rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block tracking-wide uppercase">
                Profession <span className="lowercase opacity-60">(optional)</span>
              </label>
              <Input
                name="profession"
                maxLength={150}
                placeholder="e.g. Software Engineer"
                className="h-12 bg-background/50 border-border focus:border-accent rounded-lg"
              />
            </div>

            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block tracking-wide uppercase">
                Area of interest
              </label>
              <Select value={interest} onValueChange={setInterest}>
                <SelectTrigger className="h-12 bg-background/50 border-border focus:border-accent rounded-lg">
                  <SelectValue placeholder="Select an opportunity area" />
                </SelectTrigger>
                <SelectContent>
                  {interestOptions.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block tracking-wide uppercase">
                Your message
              </label>
              <Textarea
                name="message"
                required
                rows={5}
                maxLength={1500}
                placeholder="Tell us how you'd like to contribute or what you're looking for…"
                className="bg-background/50 border-border focus:border-accent resize-none rounded-lg"
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 btn-primary rounded-lg font-medium group"
            >
              {isSubmitting ? "Sending…" : "Join the Gateway"}
              <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <p className="text-[11px] text-muted-foreground text-center pt-1">
              Your information is kept confidential and used only to connect you
              with relevant opportunities.
            </p>
          </motion.form>
          )}
        </div>
      </div>
    </section>
  );
};

export default DiasporaForm;
