import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Film, FileText, PlusCircle, Settings,
  Search, Pencil, Trash2, Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import StoryForm from "@/components/admin/StoryForm";
import {
  Story, initialStories, STORY_CATEGORIES,
} from "@/data/impactStories";

type View = "dashboard" | "stories" | "create";

const navItems = [
  { id: "dashboard" as View, label: "Dashboard", icon: LayoutDashboard },
  { id: "stories" as View, label: "All Stories", icon: Film },
  { id: "create" as View, label: "Create Story", icon: PlusCircle },
];

// TODO: replace with API call
const saveStoryAPI = async (_story: Story) => Promise.resolve();
// TODO: replace with API call
const deleteStoryAPI = async (_id: string) => Promise.resolve();

const AdminImpactStories = () => {
  const [stories, setStories] = useState<Story[]>(initialStories);
  const [view, setView] = useState<View>("dashboard");

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterFeatured, setFilterFeatured] = useState<string>("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const [editing, setEditing] = useState<Story | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [confirmBulk, setConfirmBulk] = useState(false);

  const filtered = useMemo(() => {
    return stories.filter((s) => {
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
    videos: stories.filter((s) => s.type === "video").length,
    articles: stories.filter((s) => s.type === "article").length,
    featured: stories.filter((s) => s.featured).length,
  }), [stories]);

  const recent = stories.slice(-5).reverse();

  const upsertStory = async (story: Story) => {
    let next = [...stories];
    // Featured constraint: max 1 per type
    if (story.featured) {
      next = next.map((s) =>
        s.type === story.type && s.id !== story.id ? { ...s, featured: false } : s
      );
    }
    const idx = next.findIndex((s) => s.id === story.id);
    if (idx >= 0) next[idx] = story;
    else next.push(story);
    setStories(next);
    await saveStoryAPI(story);
    toast.success(idx >= 0 ? "Story updated" : "Story created");
    setFormOpen(false);
    setEditing(null);
    setView("stories");
  };

  const toggleFeatured = (id: string) => {
    const target = stories.find((s) => s.id === id);
    if (!target) return;
    const next = target.featured;
    setStories((prev) =>
      prev.map((s) => {
        if (s.id === id) return { ...s, featured: !next } as Story;
        if (!next && s.type === target.type) return { ...s, featured: false } as Story;
        return s;
      })
    );
  };

  const handleDelete = async (id: string) => {
    setStories((prev) => prev.filter((s) => s.id !== id));
    await deleteStoryAPI(id);
    toast.success("Story deleted");
    setConfirmDelete(null);
  };

  const handleBulkDelete = async () => {
    setStories((prev) => prev.filter((s) => !selected.has(s.id)));
    await Promise.all([...selected].map(deleteStoryAPI));
    toast.success(`${selected.size} stories deleted`);
    setSelected(new Set());
    setConfirmBulk(false);
  };

  const openCreate = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (s: Story) => { setEditing(s); setFormOpen(true); };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        {/* Sidebar (desktop) */}
        <aside className="hidden md:flex md:w-64 md:flex-col border-r border-border bg-section-dark">
          <div className="px-6 py-8">
            <h1 className="font-display text-2xl">
              <span className="text-gradient-green">Admin</span>
            </h1>
            <p className="text-xs text-muted-foreground mt-1">Impact Stories CMS</p>
          </div>
          <nav className="flex-1 px-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => { if (item.id === "create") openCreate(); else setView(item.id); }}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors",
                    active
                      ? "bg-primary/15 text-primary"
                      : "text-muted-foreground hover:bg-card hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
          <div className="px-3 py-4 border-t border-border">
            <button className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground">
              <Settings className="h-4 w-4" /> Settings
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 pb-24 md:pb-6">
          <header className="border-b border-border bg-section-dark/50 backdrop-blur px-6 py-5 sticky top-0 z-10">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl capitalize">
                  {view === "dashboard" ? "Dashboard" : "All Stories"}
                </h2>
                <p className="text-xs text-muted-foreground">Manage your impact content</p>
              </div>
              <Button onClick={openCreate} className="gap-2">
                <PlusCircle className="h-4 w-4" /> New Story
              </Button>
            </div>
          </header>

          <div className="p-6">
            {view === "dashboard" && (
              <div className="space-y-8">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { label: "Total Stories", value: stats.total, accent: "text-gradient-green" },
                    { label: "Videos", value: stats.videos, accent: "text-gradient-gold" },
                    { label: "Articles", value: stats.articles, accent: "text-gradient-green" },
                    { label: "Featured", value: stats.featured, accent: "text-gradient-gold" },
                  ].map((s, i) => (
                    <motion.div
                      key={s.label}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Card className="p-5 bg-card border-border">
                        <p className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</p>
                        <p className={cn("font-display text-4xl mt-2", s.accent)}>{s.value}</p>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                <div>
                  <h3 className="font-display text-lg mb-3">Recent Additions</h3>
                  <Card className="border-border bg-card overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Title</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead>Featured</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {recent.map((s) => (
                          <TableRow key={s.id}>
                            <TableCell className="font-medium">{s.title}</TableCell>
                            <TableCell><Badge variant="outline" className="capitalize">{s.type}</Badge></TableCell>
                            <TableCell><Badge variant="secondary">{s.category}</Badge></TableCell>
                            <TableCell>{s.featured && <Star className="h-4 w-4 text-primary fill-primary" />}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </Card>
                </div>
              </div>
            )}

            {view === "stories" && (
              <div className="space-y-4">
                {/* Filters */}
                <Card className="p-4 bg-card border-border">
                  <div className="grid gap-3 md:grid-cols-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by title..."
                        className="pl-9"
                      />
                    </div>
                    <Select value={filterType} onValueChange={setFilterType}>
                      <SelectTrigger><SelectValue placeholder="Type" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All types</SelectItem>
                        <SelectItem value="video">Video</SelectItem>
                        <SelectItem value="article">Article</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={filterCategory} onValueChange={setFilterCategory}>
                      <SelectTrigger><SelectValue placeholder="Category" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All categories</SelectItem>
                        {STORY_CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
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

                {selected.size > 0 && (
                  <div className="flex items-center justify-between rounded-md border border-border bg-card px-4 py-2">
                    <p className="text-sm">{selected.size} selected</p>
                    <Button variant="destructive" size="sm" onClick={() => setConfirmBulk(true)}>
                      <Trash2 className="h-4 w-4 mr-1" /> Delete selected
                    </Button>
                  </div>
                )}

                <Card className="border-border bg-card overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-10">
                          <Checkbox
                            checked={filtered.length > 0 && filtered.every((s) => selected.has(s.id))}
                            onCheckedChange={(v) => {
                              const next = new Set(selected);
                              if (v) filtered.forEach((s) => next.add(s.id));
                              else filtered.forEach((s) => next.delete(s.id));
                              setSelected(next);
                            }}
                          />
                        </TableHead>
                        <TableHead>Preview</TableHead>
                        <TableHead>Title</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Featured</TableHead>
                        <TableHead>Date / Duration</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <AnimatePresence>
                        {filtered.map((s, i) => (
                          <motion.tr
                            key={s.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ delay: i * 0.03 }}
                            className="border-b border-border"
                          >
                            <TableCell>
                              <Checkbox
                                checked={selected.has(s.id)}
                                onCheckedChange={(v) => {
                                  const next = new Set(selected);
                                  if (v) next.add(s.id); else next.delete(s.id);
                                  setSelected(next);
                                }}
                              />
                            </TableCell>
                            <TableCell>
                              <img src={s.thumbnail} alt={s.title} className="h-12 w-20 rounded object-cover" />
                            </TableCell>
                            <TableCell className="font-medium max-w-[240px] truncate">{s.title}</TableCell>
                            <TableCell><Badge variant="outline" className="capitalize">{s.type}</Badge></TableCell>
                            <TableCell><Badge variant="secondary">{s.category}</Badge></TableCell>
                            <TableCell>
                              <Switch checked={s.featured} onCheckedChange={() => toggleFeatured(s.id)} />
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {s.type === "video" ? s.duration : s.date}
                            </TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="icon" onClick={() => openEdit(s)}>
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="icon" onClick={() => setConfirmDelete(s.id)}>
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </TableCell>
                          </motion.tr>
                        ))}
                      </AnimatePresence>
                      {filtered.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={8} className="text-center text-muted-foreground py-12">
                            No stories match your filters.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </Card>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-20 md:hidden border-t border-border bg-section-dark">
        <div className="grid grid-cols-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { if (item.id === "create") openCreate(); else setView(item.id); }}
                className={cn(
                  "flex flex-col items-center gap-1 py-3 text-xs",
                  active ? "text-primary" : "text-muted-foreground"
                )}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Create / Edit dialog */}
      <Dialog open={formOpen} onOpenChange={(o) => { setFormOpen(o); if (!o) setEditing(null); }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">
              {editing ? "Edit" : "Create"} <span className="text-gradient-gold">Story</span>
            </DialogTitle>
          </DialogHeader>
          <StoryForm
            initial={editing}
            onSubmit={upsertStory}
            onCancel={() => { setFormOpen(false); setEditing(null); }}
          />
        </DialogContent>
      </Dialog>

      {/* Delete confirm */}
      <AlertDialog open={!!confirmDelete} onOpenChange={(o) => !o && setConfirmDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this story?</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => confirmDelete && handleDelete(confirmDelete)}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Bulk delete confirm */}
      <AlertDialog open={confirmBulk} onOpenChange={setConfirmBulk}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {selected.size} stories?</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleBulkDelete}>Delete all</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminImpactStories;
