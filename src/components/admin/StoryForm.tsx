import { useState, useEffect } from "react";
import { Story, StoryCategory, STORY_CATEGORIES } from "@/data/impactStories";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Film, FileText, CalendarIcon, Upload } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface Props {
  initial?: Story | null;
  onSubmit: (story: Story) => void;
  onCancel: () => void;
}

// TODO: replace with API call
const uploadFile = async (file: File): Promise<string> => {
  // Placeholder: returns a local object URL. In production, upload to storage and return the public URL.
  return URL.createObjectURL(file);
};

const StoryForm = ({ initial, onSubmit, onCancel }: Props) => {
  const [type, setType] = useState<"video" | "article">(initial?.type ?? "video");
  const [title, setTitle] = useState(initial?.title ?? "");
  const [category, setCategory] = useState<StoryCategory>(initial?.category ?? "Documentary Episodes");
  const [thumbnail, setThumbnail] = useState(initial?.thumbnail ?? "");
  const [featured, setFeatured] = useState(initial?.featured ?? false);

  // video
  const [duration, setDuration] = useState(initial?.type === "video" ? initial.duration : "");
  const [location, setLocation] = useState(initial?.type === "video" ? initial.location : "");
  const [description, setDescription] = useState(initial?.type === "video" ? initial.description : "");

  // article
  const [readTime, setReadTime] = useState(initial?.type === "article" ? initial.readTime : "");
  const [author, setAuthor] = useState(initial?.type === "article" ? initial.author : "");
  const [date, setDate] = useState<Date | undefined>(
    initial?.type === "article" && initial.date ? new Date(initial.date) : undefined
  );
  const [excerpt, setExcerpt] = useState(initial?.type === "article" ? initial.excerpt : "");

  useEffect(() => {
    if (initial) setType(initial.type);
  }, [initial]);

  const handleFile = async (file: File) => {
    const url = await uploadFile(file);
    setThumbnail(url);
  };

  const handleSubmit = () => {
    if (!title.trim()) return toast.error("Title is required");
    if (!thumbnail.trim()) return toast.error("Thumbnail is required");

    if (type === "video") {
      if (!duration.trim() || !location.trim() || !description.trim()) {
        return toast.error("Please fill all video fields");
      }
      onSubmit({
        id: initial?.id ?? crypto.randomUUID(),
        type: "video",
        title: title.trim(),
        category,
        thumbnail,
        duration: duration.trim(),
        location: location.trim(),
        description: description.trim(),
        featured,
      });
    } else {
      if (!readTime.trim() || !author.trim() || !date || !excerpt.trim()) {
        return toast.error("Please fill all article fields");
      }
      onSubmit({
        id: initial?.id ?? crypto.randomUUID(),
        type: "article",
        title: title.trim(),
        category,
        thumbnail,
        readTime: readTime.trim(),
        author: author.trim(),
        date: format(date, "MMM d, yyyy"),
        excerpt: excerpt.trim(),
        featured,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Step 1: Type selector */}
      <div>
        <Label className="mb-2 block text-xs uppercase tracking-wider text-muted-foreground">Content Type</Label>
        <div className="grid grid-cols-2 gap-3">
          {(["video", "article"] as const).map((t) => {
            const Icon = t === "video" ? Film : FileText;
            const active = type === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={cn(
                  "flex items-center gap-3 rounded-lg border p-4 transition-all",
                  active
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/50"
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium capitalize">{t}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Shared fields */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="title">Title</Label>
          <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Story title" />
        </div>
        <div>
          <Label>Category</Label>
          <Select value={category} onValueChange={(v) => setCategory(v as StoryCategory)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {STORY_CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-end justify-between rounded-md border border-border bg-card px-4 py-2">
          <div>
            <Label className="text-sm">Featured</Label>
            <p className="text-xs text-muted-foreground">Max 1 per type</p>
          </div>
          <Switch checked={featured} onCheckedChange={setFeatured} />
        </div>
        <div className="sm:col-span-2">
          <Label>Thumbnail</Label>
          <div className="flex gap-3">
            <Input
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
              placeholder="/image.jpg or https://..."
            />
            <label className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md border border-input bg-background px-3 text-sm hover:bg-accent">
              <Upload className="h-4 w-4" />
              Upload
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
              />
            </label>
          </div>
          {thumbnail && (
            <img src={thumbnail} alt="preview" className="mt-2 h-24 w-40 rounded-md object-cover" />
          )}
        </div>
      </div>

      {/* Step 3: Conditional */}
      {type === "video" ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label>Duration</Label>
            <Input value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="24:15" />
          </div>
          <div>
            <Label>Location</Label>
            <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Lagos, Nigeria" />
          </div>
          <div className="sm:col-span-2">
            <Label>Description</Label>
            <Textarea rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label>Read Time</Label>
            <Input value={readTime} onChange={(e) => setReadTime(e.target.value)} placeholder="6 min read" />
          </div>
          <div>
            <Label>Author</Label>
            <Input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Author name" />
          </div>
          <div>
            <Label>Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar mode="single" selected={date} onSelect={setDate} initialFocus className={cn("p-3 pointer-events-auto")} />
              </PopoverContent>
            </Popover>
          </div>
          <div className="sm:col-span-2">
            <Label>Excerpt</Label>
            <Textarea rows={4} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} />
          </div>
        </div>
      )}

      <div className="flex justify-end gap-3 pt-2">
        <Button variant="outline" onClick={onCancel}>Cancel</Button>
        <Button onClick={handleSubmit}>{initial ? "Update" : "Create"} Story</Button>
      </div>
    </div>
  );
};

export default StoryForm;
