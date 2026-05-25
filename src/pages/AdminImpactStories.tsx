import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { LayoutDashboard, Film, FileText, PlusCircle, Settings, Search, Pencil, Trash2, Star, Youtube, Mail, Download } from "lucide-react";
import * as XLSX from "xlsx";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import CloudinaryUpload from "@/components/CloudinaryUpload";
import type { CloudinaryImageMetadata } from "@/types/cloudinary";

const API_URL = import.meta.env.VITE_API_URL || "https://patrioticng.org/backend";
const STORY_CATEGORIES = ["Documentary Episodes", "Diaspora", "Education", "Infrastructure", "Short Stories", "Interviews", "Events"];

interface Story {
  id: string;
  type: 'video' | 'article';
  title: string;
  category: string;
  thumbnail: string;
  featured: boolean;
  duration?: string;
  location?: string;
  description?: string;
  youtubeId?: string;
  readTime?: string;
  author?: string;
  date?: string;
  excerpt?: string;
}

const AdminImpactStories = () => {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterFeatured, setFilterFeatured] = useState("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [editing, setEditing] = useState<Story | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [confirmBulk, setConfirmBulk] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("admin_token") || "");

  // Form state
  const [formType, setFormType] = useState<"video" | "article">("video");
  const [formTitle, setFormTitle] = useState("");
  const [formCategory, setFormCategory] = useState(STORY_CATEGORIES[0]);
  const [formThumbnail, setFormThumbnail] = useState("");
  const [formFeatured, setFormFeatured] = useState(false);
  const [formDuration, setFormDuration] = useState("");
  const [formLocation, setFormLocation] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formYoutubeUrl, setFormYoutubeUrl] = useState("");
  const [formYoutubeId, setFormYoutubeId] = useState(""); // NEW
  const [formReadTime, setFormReadTime] = useState("");
  const [formAuthor, setFormAuthor] = useState("");
  const [formDate, setFormDate] = useState("");
  const [formExcerpt, setFormExcerpt] = useState("");
  const [formThumbnailMeta, setFormThumbnailMeta] = useState<CloudinaryImageMetadata | null>(null);
  const [resolvingYoutube, setResolvingYoutube] = useState(false);
  // Submissions state
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [submissionsLoading, setSubmissionsLoading] = useState(false);

  useEffect(() => {
    if (token) loadStories();
    // also load submissions when admin visits that view
  }, [token]);

  useEffect(() => {
    if (view === "submissions" && token) loadSubmissions();
  }, [view, token]);

  const loadSubmissions = async () => {
    setSubmissionsLoading(true);
    try {
      const data = await apiCall(`/admin/submissions/pending`);
      if (data.success) {
        const subs = Array.isArray(data.data) ? data.data : [];
        setSubmissions(subs);
      } else {
        toast.error(data.message || "Failed to load submissions");
      }
    } catch (err) {
      toast.error("Failed to load submissions");
    } finally {
      setSubmissionsLoading(false);
    }
  };

  const retrySubmission = async (id: string) => {
    try {
      await apiCall(`/admin/submissions/retry/diaspora/${id}`, { method: "POST" });
      toast.success("Retry email triggered");
      await loadSubmissions();
    } catch (err) {
      toast.error("Retry failed");
    }
  };

  const loadStories = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/stories?limit=50`);
      const data = await res.json();
      if (data.success) setStories(data.data || []);
      else toast.error(data.message || "Failed to load stories");
    } catch (err) {
      toast.error("Failed to load stories");
    } finally {
      setLoading(false);
    }
  };

  const apiCall = async (endpoint: string, options: RequestInit = {}) => {
    const res = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Request failed");
    return data;
  };

  const handleLogin = async (email: string, password: string) => {
    try {
      const res = await fetch(`${API_URL}/admin/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.success && data.data.token) {
        setToken(data.data.token);
        localStorage.setItem("admin_token", data.data.token);
        toast.success("Logged in");
        loadStories();
      } else {
        toast.error("Invalid credentials");
      }
    } catch (err) {
      toast.error("Login failed");
    }
  };

  const handleResolveYoutube = async () => {
    if (!formYoutubeUrl) return toast.error("Enter YouTube URL");
    setResolvingYoutube(true);
    try {
      const data = await apiCall(`/admin/youtube/resolve?url=${encodeURIComponent(formYoutubeUrl)}`);
      if (data.success) {
        setFormTitle(data.data.title);
        if (data.data.thumbnail) setFormThumbnail(data.data.thumbnail);
        if (data.data.duration) setFormDuration(data.data.duration);
        // NEW: Save youtubeId if returned
        if (data.data.youtubeId) {
          setFormYoutubeId(data.data.youtubeId);
        }
        toast.success(data.data.fallback ? "Metadata from fallback" : "Metadata from API");
      }
    } catch (err) {
      toast.error("Failed to resolve");
    } finally {
      setResolvingYoutube(false);
    }
  };

  const handleSubmit = async () => {
    if (!formTitle.trim() || !formThumbnail.trim()) return toast.error("Title and thumbnail required");

    const storyData: any = {
      type: formType,
      title: formTitle.trim(),
      category: formCategory,
      thumbnail: formThumbnail,
      featured: formFeatured,
    };

    if (formType === "video") {
      if (formDuration) storyData.duration = formDuration;
      if (formLocation) storyData.location = formLocation;
      if (formDescription) storyData.description = formDescription;
      if (formYoutubeId) storyData.youtubeId = formYoutubeId;
    } else {
      if (formReadTime) storyData.readTime = formReadTime;
      if (formAuthor) storyData.author = formAuthor;
      if (formDate) storyData.date = formDate;
      if (formExcerpt) storyData.excerpt = formExcerpt;
    }

    if (formThumbnailMeta) {
      storyData.thumbnailMeta = formThumbnailMeta;
    }

    try {
      if (editing) {
        await apiCall(`/admin/stories/${editing.id}`, { method: "PUT", body: JSON.stringify(storyData) });
        toast.success("Story updated");
      } else {
        await apiCall("/admin/stories", { method: "POST", body: JSON.stringify(storyData) });
        toast.success("Story created");
      }
      setFormOpen(false);
      setEditing(null);
      resetForm();
      await loadStories();
      setView("stories");
    } catch (err: any) {
      toast.error(err.message || "Failed to save");
    }
  };

  const resetForm = () => {
    setFormType("video");
    setFormTitle("");
    setFormCategory(STORY_CATEGORIES[0]);
    setFormThumbnail("");
        setFormThumbnailMeta(null);
    setFormYoutubeId("");   // reset youtubeId
    setFormReadTime("");
    setFormAuthor("");
    setFormDate("");
    setFormExcerpt("");
  };

  const handleDelete = async (id: string) => {
    try {
      await apiCall(`/admin/stories/${id}`, { method: "DELETE" });
      toast.success("Deleted");
      loadStories();
      setConfirmDelete(null);
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  const handleBulkDelete = async () => {
    try {
      await apiCall("/admin/stories", { method: "DELETE", body: JSON.stringify({ ids: Array.from(selected) }) });
      toast.success(`${selected.size} stories deleted`);
      loadStories();
      setSelected(new Set());
      setConfirmBulk(false);
    } catch (err) {
      toast.error("Bulk delete failed");
    }
  };

  const toggleFeatured = async (id: string) => {
    try {
      await apiCall(`/admin/stories/${id}/featured`, { method: "PATCH" });
      loadStories();
    } catch (err) {
      toast.error("Failed to update");
    }
  };

  const filtered = useMemo(() => {
    return stories.filter(s => {
      if (filterType !== "all" && s.type !== filterType) return false;
      if (filterCategory !== "all" && s.category !== filterCategory) return false;
      if (filterFeatured === "yes" && !s.featured) return false;
      if (filterFeatured === "no" && s.featured) return false;
      if (search && !s.title.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [stories, search, filterType, filterCategory, filterFeatured]);

  const stats = useMemo(() => ({
    total: stories.length,
    videos: stories.filter(s => s.type === "video").length,
    articles: stories.filter(s => s.type === "article").length,
    featured: stories.filter(s => s.featured).length,
  }), [stories]);

  // Login screen
  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 max-w-md w-full">
          <h2 className="text-2xl font-display mb-6 text-center">Admin Login</h2>
          <form onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const email = (form.elements.namedItem("email") as HTMLInputElement).value;
            const password = (form.elements.namedItem("password") as HTMLInputElement).value;
            handleLogin(email, password);
          }} className="space-y-4">
            <Input name="email" type="email" placeholder="Email" required />
            <Input name="password" type="password" placeholder="Password" required />
            <Button type="submit" className="w-full">Login</Button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden md:flex md:w-64 flex-col border-r border-border bg-section-dark">
          <div className="px-6 py-8"><h1 className="font-display text-2xl"><span className="text-gradient-green">Admin</span></h1></div>
          <nav className="flex-1 px-3 space-y-1">
            {[
              { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
              { id: "stories", label: "All Stories", icon: Film },
              { id: "submissions", label: "Submissions", icon: Mail },
              { id: "create", label: "Create Story", icon: PlusCircle }
            ].map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => item.id === "create" ? (resetForm(), setEditing(null), setFormOpen(true)) : setView(item.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm",
                    view === item.id ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-card"
                  )}
                >
                  <Icon className="h-4 w-4" /> {item.label}
                </button>
              );
            })}
          </nav>
          <div className="px-3 py-4 border-t">
            <button onClick={() => { setToken(""); localStorage.removeItem("admin_token"); }} className="text-sm text-red-400">
              Logout
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1">
          <header className="border-b px-6 py-5">
            <h2 className="font-display text-2xl capitalize">{view}</h2>
          </header>
          <div className="p-6">
            {view === "dashboard" && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                {Object.entries(stats).map(([key, val]) => (
                  <Card key={key} className="p-5">
                    <p className="text-xs uppercase">{key}</p>
                    <p className="text-4xl font-display text-gradient-green">{val}</p>
                  </Card>
                ))}
              </div>
            )}

            {view === "stories" && (
              <>
                <Card className="p-4 mb-4">
                  <div className="grid gap-3 md:grid-cols-4">
                    <Input placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} />
                    <Select value={filterType} onValueChange={setFilterType}>
                      <SelectTrigger><SelectValue placeholder="Type" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="video">Video</SelectItem>
                        <SelectItem value="article">Article</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={filterCategory} onValueChange={setFilterCategory}>
                      <SelectTrigger><SelectValue placeholder="Category" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All categories</SelectItem>
                        {STORY_CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <Select value={filterFeatured} onValueChange={setFilterFeatured}>
                      <SelectTrigger><SelectValue placeholder="Featured" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="yes">Featured</SelectItem>
                        <SelectItem value="no">Not featured</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </Card>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Featured</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loading ? (
                      <TableRow><TableCell colSpan={5} className="text-center py-8">Loading...</TableCell></TableRow>
                    ) : filtered.length === 0 ? (
                      <TableRow><TableCell colSpan={5} className="text-center py-8">No stories found</TableCell></TableRow>
                    ) : (
                      filtered.map(s => (
                        <TableRow key={s.id}>
                          <TableCell>{s.title}</TableCell>
                          <TableCell><Badge>{s.type}</Badge></TableCell>
                          <TableCell>{s.category}</TableCell>
                          <TableCell>
                            <Switch checked={s.featured} onCheckedChange={() => toggleFeatured(s.id)} />
                          </TableCell>
                          <TableCell>
                            <Button variant="ghost" onClick={() => {
                              setEditing(s);
                              setFormType(s.type);
                              setFormTitle(s.title);
                              setFormCategory(s.category);
                              setFormThumbnail(s.thumbnail);
                              setFormThumbnailMeta(null);
                              setFormFeatured(s.featured);
                              if (s.type === "video") {
                                setFormDuration(s.duration || "");
                                setFormLocation(s.location || "");
                                setFormDescription(s.description || "");
                                setFormYoutubeId(s.youtubeId || "");
                              } else {
                                setFormReadTime(s.readTime || "");
                                setFormAuthor(s.author || "");
                                setFormDate(s.date || "");
                                setFormExcerpt(s.excerpt || "");
                              }
                              setFormOpen(true);
                            }}>
                              <Pencil className="h-4" />
                            </Button>
                            <Button variant="ghost" onClick={() => setConfirmDelete(s.id)}>
                              <Trash2 className="h-4 text-red-500" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </>
            )}

            {view === "submissions" && (
              <>
                <Card className="p-4 mb-4">
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <h3 className="text-lg font-medium">Pending Submissions</h3>
                    <div className="flex gap-2">
                      <Button onClick={loadSubmissions} disabled={submissionsLoading}>{submissionsLoading ? "Refreshing..." : "Refresh"}</Button>
                      <Button onClick={() => {
                        // Excel export logic
                        if (!Array.isArray(submissions) || submissions.length === 0) return toast.error("No submissions to export");
                        const headers = [
                          "Full Name", "Email", "Phone", "Country", "Profession", "Age Bracket",
                          "How are you most looking to give back?",
                          "Tell us a little bit about yourself:",
                          "What do you hope to get out of this network?",
                          "Message"
                        ];
                        const rows = submissions.map((s: any) => ({
                          "Full Name": s.name || "",
                          "Email": s.email || "",
                          "Phone": s.phone || "",
                          "Country": s.country || "",
                          "Profession": s.profession || "",
                          "Age Bracket": s.ageBracket || "",
                          "How are you most looking to give back?": Array.isArray(s.giveBack) ? s.giveBack.join("; ") : (s.giveBack || ""),
                          "Tell us a little bit about yourself:": Array.isArray(s.about) ? s.about.join("; ") : (s.about || ""),
                          "What do you hope to get out of this network?": Array.isArray(s.hopes) ? s.hopes.join("; ") : (s.hopes || ""),
                          "Message": s.message || ""
                        }));
                        const ws = XLSX.utils.json_to_sheet(rows, { header: headers });
                        const wb = XLSX.utils.book_new();
                        XLSX.utils.book_append_sheet(wb, ws, "Submissions");
                        XLSX.writeFile(wb, "diaspora_submissions.xlsx");
                      }} variant="outline" size="sm" title="Download as Excel"><Download className="w-4 h-4 mr-1" /> Excel</Button>
                    </div>
                  </div>
                </Card>
                <Card>
                  {submissionsLoading ? (
                    <div className="p-6 text-center">Loading...</div>
                  ) : !Array.isArray(submissions) || submissions.length === 0 ? (
                    <div className="p-6 text-center">No pending submissions</div>
                  ) : (
                    <div className="p-4 space-y-3">
                      {submissions.map((s: any) => (
                        <div key={s.id} className="border rounded p-3 bg-background flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                          <div className="flex-1 space-y-1">
                            <p className="font-medium">{s.name} <span className="text-sm text-muted-foreground">— {s.email}</span></p>
                            <p className="text-sm text-muted-foreground">{s.phone} • {s.country} • {s.profession || '—'} • <span className="text-xs">Age: {s.ageBracket || '—'}</span></p>
                            <p className="text-xs mt-1"><strong>Give Back:</strong> {Array.isArray(s.giveBack) ? s.giveBack.join(", ") : (s.giveBack || "—")}</p>
                            <p className="text-xs"><strong>About:</strong> {Array.isArray(s.about) ? s.about.join(", ") : (s.about || "—")}</p>
                            <p className="text-xs"><strong>Hopes:</strong> {Array.isArray(s.hopes) ? s.hopes.join(", ") : (s.hopes || "—")}</p>
                            <p className="text-xs"><strong>Message:</strong> {s.message ? s.message.slice(0, 300) : "—"}{s.message && s.message.length > 300 ? '…' : ''}</p>
                          </div>
                          <div className="flex-shrink-0 flex items-center gap-2">
                            <Button onClick={() => retrySubmission(s.id)} size="sm">Retry Email</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              </>
            )}
          </div>
        </main>
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="flex flex-col max-h-screen">
          <DialogHeader><DialogTitle>{editing ? "Edit" : "Create"} Story</DialogTitle></DialogHeader>
          <div className="overflow-y-auto flex-1 pr-4">
            <Tabs value={formType} onValueChange={(v) => setFormType(v as "video" | "article")}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="video">Video</TabsTrigger>
                <TabsTrigger value="article">Article</TabsTrigger>
              </TabsList>
              <div className="space-y-4 mt-4">
              <Input placeholder="Title" value={formTitle} onChange={e => setFormTitle(e.target.value)} />
              <Select value={formCategory} onValueChange={setFormCategory}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {STORY_CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>

              <div className="space-y-4">
                <Input
                  placeholder="Thumbnail URL"
                  value={formThumbnail}
                  onChange={(e) => {
                    const value = e.target.value;
                    setFormThumbnail(value);
                    if (value !== formThumbnailMeta?.secure_url) {
                      setFormThumbnailMeta(null);
                    }
                  }}
                />
                <CloudinaryUpload
                  imageUrl={formThumbnail}
                  value={formThumbnailMeta}
                  onUploadComplete={(metadata) => {
                    setFormThumbnail(metadata.secure_url);
                    setFormThumbnailMeta(metadata);
                    toast.success("Image uploaded to Cloudinary");
                  }}
                  onRemove={() => {
                    setFormThumbnail("");
                    setFormThumbnailMeta(null);
                  }}
                />
              </div>

              <div className="flex items-center gap-2">
                <Switch checked={formFeatured} onCheckedChange={setFormFeatured} />
                <span>Featured</span>
              </div>

              <TabsContent value="video" className="space-y-2">
                <div className="flex gap-2">
                  <Input placeholder="YouTube URL" value={formYoutubeUrl} onChange={e => setFormYoutubeUrl(e.target.value)} />
                  <Button onClick={handleResolveYoutube} disabled={resolvingYoutube}>
                    <Youtube className="h-4 w-4 mr-1" /> Fetch
                  </Button>
                </div>
                {formYoutubeId && (
                  <p className="text-xs text-green-600">YouTube ID: {formYoutubeId}</p>
                )}
                <Input placeholder="Duration (e.g., 24:15)" value={formDuration} onChange={e => setFormDuration(e.target.value)} />
                <Input placeholder="Location" value={formLocation} onChange={e => setFormLocation(e.target.value)} />
                <textarea placeholder="Description" rows={3} value={formDescription} onChange={e => setFormDescription(e.target.value)} className="w-full text-black border rounded p-2" />
              </TabsContent>

              <TabsContent value="article" className="space-y-2">
                <Input placeholder="Read time (e.g., 6 min read)" value={formReadTime} onChange={e => setFormReadTime(e.target.value)} />
                <Input placeholder="Author" value={formAuthor} onChange={e => setFormAuthor(e.target.value)} />
                <Input placeholder="Date (e.g., Apr 12, 2025)" value={formDate} onChange={e => setFormDate(e.target.value)} />
                <textarea placeholder="Excerpt" rows={3} value={formExcerpt} onChange={e => setFormExcerpt(e.target.value)} className="w-full border text-black rounded p-2" />
              </TabsContent>
            </div>
            </Tabs>
          </div>
          <Button onClick={handleSubmit} className="mt-4 w-full">Save</Button>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog open={!!confirmDelete} onOpenChange={() => setConfirmDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader><AlertDialogTitle>Delete story?</AlertDialogTitle></AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => confirmDelete && handleDelete(confirmDelete)}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminImpactStories;