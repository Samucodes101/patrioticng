import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Film, FileText, CalendarIcon, Upload, Loader2, Youtube } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const API_URL = import.meta.env.VITE_API_URL || "https://patrioticng.org/backend";

const STORY_CATEGORIES = [
  "Documentary Episodes", "Diaspora", "Education", "Infrastructure", "Short Stories"
];

const StoryForm = ({ initial, onSubmit, onCancel, onUpload }) => {
  const [type, setType] = useState(initial?.type ?? "video");
  const [title, setTitle] = useState(initial?.title ?? "");
  const [category, setCategory] = useState(initial?.category ?? "Documentary Episodes");
  const [thumbnail, setThumbnail] = useState(initial?.thumbnail ?? "");
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [uploading, setUploading] = useState(false);
  const [fetchingYoutube, setFetchingYoutube] = useState(false);

  // video
  const [duration, setDuration] = useState(initial?.type === "video" ? initial.duration : "");
  const [location, setLocation] = useState(initial?.type === "video" ? initial.location : "");
  const [description, setDescription] = useState(initial?.type === "video" ? initial.description : "");
  const [youtubeId, setYoutubeId] = useState(initial?.youtubeId ?? "");
  const [youtubeUrl, setYoutubeUrl] = useState("");

  // article
  const [readTime, setReadTime] = useState(initial?.type === "article" ? initial.readTime : "");
  const [author, setAuthor] = useState(initial?.type === "article" ? initial.author : "");
  const [date, setDate] = useState(initial?.type === "article" && initial.date ? new Date(initial.date) : undefined);
  const [excerpt, setExcerpt] = useState(initial?.type === "article" ? initial.excerpt : "");
  const [body, setBody] = useState(initial?.body ?? "");

  useEffect(() => {
    if (initial) setType(initial.type);
  }, [initial]);

  const handleFileUpload = async (file) => {
    setUploading(true);
    try {
      const url = await onUpload(file);
      setThumbnail(url);
      toast.success("Image uploaded successfully");
    } catch (error) {
      toast.error("Upload failed: " + error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleYoutubeFetch = async () => {
    if (!youtubeUrl) {
      toast.error("Please enter a YouTube URL");
      return;
    }
    
    setFetchingYoutube(true);
    try {
      const response = await fetch(`${API_URL}/admin/youtube/resolve?url=${encodeURIComponent(youtubeUrl)}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("adminToken")}` },
      });
      const data = await response.json();
      
      if (data.success) {
        setTitle(data.data.title);
        setThumbnail(data.data.thumbnail);
        if (data.data.duration) setDuration(data.data.duration);
        setYoutubeId(data.data.youtubeId);
        toast.success(data.data.fallback ? "Metadata fetched (fallback method)" : "Metadata fetched from YouTube API");
      } else {
        toast.error(data.message || "Failed to fetch metadata");
      }
    } catch (error) {
      toast.error("Failed to fetch YouTube metadata");
    } finally {
      setFetchingYoutube(false);
    }
  };

  const handleSubmit = () => {
    if (!title.trim()) return toast.error("Title is required");
    if (!thumbnail.trim()) return toast.error("Thumbnail is required");
    if (!category) return toast.error("Category is required");

    if (type === "video") {
      if (!duration || !location || !description) {
        return toast.error("Please fill all video fields");
      }
      onSubmit({
        id: initial?.id,
        type: "video",
        title: title.trim(),
        category,
        thumbnail,
        duration: duration.trim(),
        location: location.trim(),
        description: description.trim(),
        featured,
        youtubeId: youtubeId || null,
      });
    } else {
      if (!readTime || !author || !date || !excerpt) {
        return toast.error("Please fill all article fields");
      }
      onSubmit({
        id: initial?.id,
        type: "article",
        title: title.trim(),
        category,
        thumbnail,
        readTime: readTime.trim(),
        author: author.trim(),
        date: format(date, "MMM d, yyyy"),
        excerpt: excerpt.trim(),
        body: body.trim() || null,
        featured,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Type selector */}
      <div>
        <Label className="mb-2 block text-xs uppercase tracking-wider text-muted-foreground">Content Type</Label>
        <div className="grid grid-cols-2 gap-3">
          {(["video", "article"]).map((t) => {
            const Icon = t === "video" ? Film : FileText;
            const active = type === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={cn(
                  "flex items-center gap-3 rounded-lg border p-4 transition-all",
                  active ? "border-primary bg-primary/10 text-foreground" : "border-border bg-card text-muted-foreground hover:border-primary/50"
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium capitalize">{t}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Shared fields */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="title">Title *</Label>
          <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Story title" />
        </div>
        <div>
          <Label>Category *</Label>
          <Select value={category} onValueChange={setCategory}>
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
          <Label>Thumbnail URL *</Label>
          <div className="flex gap-3">
            <Input value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} placeholder="https://..." className="flex-1" />
            <label className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md border border-input bg-background px-3 text-sm hover:bg-accent disabled:opacity-50">
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
              Upload
              <input
                type="file"
                accept="image/*"
                className="hidden"
                disabled={uploading}
                onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
              />
            </label>
          </div>
          {thumbnail && (
            <img src={thumbnail} alt="preview" className="mt-2 h-24 w-40 rounded-md object-cover" />
          )}
        </div>
      </div>

      {/* Conditional fields */}
      {type === "video" ? (
        <div className="space-y-4">
          {/* YouTube integration */}
          <div className="rounded-lg border border-border p-4">
            <Label className="mb-2 block">Import from YouTube</Label>
            <div className="flex gap-2">
              <Input
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                placeholder="https://youtube.com/watch?v=..."
                className="flex-1"
              />
              <Button type="button" variant="outline" onClick={handleYoutubeFetch} disabled={fetchingYoutube}>
                {fetchingYoutube ? <Loader2 className="h-4 w-4 animate-spin" /> : <Youtube className="h-4 w-4" />}
                Fetch
              </Button>
            </div>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Duration *</Label>
              <Input value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="24:15" />
            </div>
            <div>
              <Label>Location *</Label>
              <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Lagos, Nigeria" />
            </div>
            <div className="sm:col-span-2">
              <Label>Description *</Label>
              <Textarea rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label>Read Time *</Label>
            <Input value={readTime} onChange={(e) => setReadTime(e.target.value)} placeholder="6 min read" />
          </div>
          <div>
            <Label>Author *</Label>
            <Input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Author name" />
          </div>
          <div>
            <Label>Date *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}>
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar mode="single" selected={date} onSelect={setDate} />
              </PopoverContent>
            </Popover>
          </div>
          <div className="sm:col-span-2">
            <Label>Excerpt *</Label>
            <Textarea rows={3} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <Label>Full Article Body</Label>
            <Textarea rows={8} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Write the full article content here..." />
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