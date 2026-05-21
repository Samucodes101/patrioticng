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
import { Send, Globe, CheckCircle2 } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const API_URL = import.meta.env.VITE_API_URL || "https://patrioticng.org/backend";

const interestOptions = [
  "Diaspora Mortgage Scheme",
  "Trust-Based Investment",
  "Knowledge Transfer & Mentorship",
  "Business Development",
  "Infrastructure Projects",
  "Civic Participation",
  "Other",
];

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
  interest: string;
  message: string;
}

const DiasporaForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [interest, setInterest] = useState<string>("");
  const [dialCode, setDialCode] = useState<string>("234");
  const [submittedName, setSubmittedName] = useState<string>("");
  const [isSuccess, setIsSuccess] = useState(false);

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

    if (name.length < 2 || name.length > 100) return toast.error("Name must be 2-100 characters.");
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) return toast.error("Enter a valid email address.");
    if (phoneRaw.length < 5 || phoneRaw.length > 20) return toast.error("Phone must be 5-20 digits.");
    if (country.length < 2 || country.length > 100) return toast.error("Country must be 2-100 characters.");
    if (!interest) return toast.error("Please select an area of interest.");
    if (message.length < 5 || message.length > 5000) return toast.error("Message must be 5-5000 characters.");

    const data: DiasporaFormData = {
      name,
      email,
      phone: fullPhone,
      country,
      profession,
      interest,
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
      setInterest("");
      setDialCode("234");

      toast({ title: "Success!", description: result.message || "Your application has been submitted." });
    } catch (error: any) {
      const body = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nCountry: ${data.country}\nProfession: ${data.profession || "—"}\nInterest: ${data.interest}\n\n${data.message}`;
      const mailto = `mailto:info@patrioticng.org?subject=${encodeURIComponent(`[Diaspora Gateway] ${data.interest}`)}&body=${encodeURIComponent(body)}`;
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
              share where you are and what you'd like to contribute.
            </p>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Globe className="w-5 h-5 text-accent" />
              <span>Connecting Nigerians across 6 continents</span>
            </div>
          </AnimatedSection>

          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="card-premium text-center flex flex-col items-center justify-center min-h-[460px]"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-20 h-20 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center mb-6"
              >
                <CheckCircle2 className="w-10 h-10 text-accent" />
              </motion.div>
              <h3 className="text-3xl font-display mb-3">
                Thank you{submittedName ? `, ${submittedName.split(" ")[0]}` : ""}.
              </h3>
              <p className="text-muted-foreground max-w-sm mb-8 leading-relaxed">
                You're now part of the Patriotic Nigeria Network diaspora community.
              </p>
              <Button onClick={() => { setIsSuccess(false); setSubmittedName(""); }} variant="outline">
                Submit another response
              </Button>
            </motion.div>
          ) : (
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card-premium space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Full name</label>
                  <Input name="name" required maxLength={100} className="h-12" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Email</label>
                  <Input type="email" name="email" required maxLength={255} className="h-12" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Phone</label>
                  <div className="flex gap-2">
                    <Select value={dialCode} onValueChange={setDialCode}>
                      <SelectTrigger className="h-12 w-[130px] shrink-0">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {dialCodes.map((d) => (
                          <SelectItem key={d.code} value={d.code}>
                            {d.flag} +{d.code}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Input type="tel" name="phone" required className="h-12 flex-1" placeholder="8012345678" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Country</label>
                  <Input name="country" required maxLength={100} className="h-12" />
                </div>
              </div>

              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Profession (optional)</label>
                <Input name="profession" maxLength={150} className="h-12" />
              </div>

              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Area of interest</label>
                <Select value={interest} onValueChange={setInterest}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select an opportunity area" />
                  </SelectTrigger>
                  <SelectContent>
                    {interestOptions.map((opt) => (
                      <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Your message</label>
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