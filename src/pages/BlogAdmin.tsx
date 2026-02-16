import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import {
  Plus, Edit2, Trash2, Save, X, Eye, Loader2, Search,
  Bold, Italic, Underline, List, ListOrdered, Quote,
  Link as LinkIcon, Heading1, Heading2, Type
} from "lucide-react";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  content: string;
  slug: string;
}

const BlogAdmin = () => {
  const { toast } = useToast();

  /** ✅ PHP BACKEND BASE URL */
  const API_URL = "https://patrioticng.org/backend";

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("ALL");

  const categories = [
    "ALL",
    "TECHNOLOGY",
    "INFRASTRUCTURE",
    "AGRICULTURE",
    "ENERGY",
    "EDUCATION",
    "HEALTHCARE"
  ];

  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    category: "TECHNOLOGY",
    readTime: "",
    image: "",
    content: ""
  });

  /* ================= FETCH POSTS ================= */
  const fetchPosts = async () => {
    try {
      const res = await fetch(`${API_URL}/api/posts`);
      const data = await res.json();
      if (data.success) setPosts(data.data);
    } catch {
      toast({
        title: "Error",
        description: "Failed to load posts",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  /* ================= SAVE (CREATE / UPDATE) ================= */
  const handleSave = async () => {
    setSaving(true);

    try {
      const url = editingPost
        ? `${API_URL}/api/posts?id=${editingPost.id}`
        : `${API_URL}/api/posts`;

      const method = editingPost ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (!data.success) throw new Error(data.message);

      toast({
        title: "Success",
        description: editingPost ? "Post updated" : "Post created"
      });

      setShowEditor(false);
      setEditingPost(null);
      fetchPosts();
    } catch (e: any) {
      toast({
        title: "Error",
        description: e.message || "Failed to save post",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id: number) => {
    if (!confirm("Delete this post?")) return;

    try {
      const res = await fetch(`${API_URL}/api/posts?id=${id}`, {
        method: "DELETE"
      });

      const data = await res.json();

      if (!data.success) throw new Error();

      toast({ title: "Deleted", description: "Post removed" });
      fetchPosts();
    } catch {
      toast({
        title: "Error",
        description: "Failed to delete post",
        variant: "destructive"
      });
    }
  };

  /* ================= RICH TEXT ================= */
  const format = (cmd: string, val = "") =>
    document.execCommand(cmd, false, val);

  const editorContent = () =>
    (document.getElementById("editor") as HTMLDivElement)?.innerHTML || "";

  const onEditorChange = () =>
    setFormData(f => ({ ...f, content: editorContent() }));

  /* ================= FILTER ================= */
  const filtered = posts.filter(p => {
    const s =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const c = filterCategory === "ALL" || p.category === filterCategory;
    return s && c;
  });

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );

  return (
    <div className="min-h-screen">
      <Navigation />

      <div className="pt-32 px-4 max-w-7xl mx-auto">
        <button
          onClick={() => {
            setEditingPost(null);
            setFormData({
              title: "",
              excerpt: "",
              category: "TECHNOLOGY",
              readTime: "",
              image: "",
              content: ""
            });
            setShowEditor(true);
          }}
          className="mb-6 bg-primary text-white px-6 py-3 flex gap-2"
        >
          <Plus /> NEW POST
        </button>

        {filtered.map(post => (
          <div key={post.id} className="border p-4 mb-4">
            <h3 className="text-xl">{post.title}</h3>
            <div className="flex gap-2 mt-2">
              <button onClick={() => {
                setEditingPost(post);
                setFormData(post);
                setShowEditor(true);
                setTimeout(() => {
                  const ed = document.getElementById("editor");
                  if (ed) ed.innerHTML = post.content;
                }, 0);
              }}>
                <Edit2 />
              </button>
              <button onClick={() => handleDelete(post.id)}>
                <Trash2 />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* EDITOR */}
      {showEditor && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center">
          <div className="bg-white w-full max-w-5xl p-6">
            <input
              className="w-full border p-2 mb-3"
              placeholder="Title"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
            />

            <div className="border p-2 mb-2 flex gap-2">
              <button onClick={() => format("bold")}><Bold /></button>
              <button onClick={() => format("italic")}><Italic /></button>
              <button onClick={() => format("insertUnorderedList")}><List /></button>
              <button onClick={() => format("insertOrderedList")}><ListOrdered /></button>
              <button onClick={() => {
                const u = prompt("URL");
                if (u) format("createLink", u);
              }}><LinkIcon /></button>
            </div>

            <div
              id="editor"
              contentEditable
              onInput={onEditorChange}
              className="border p-3 min-h-[300px]"
            />

            <div className="flex gap-3 mt-4">
              <button onClick={handleSave} disabled={saving}>
                {saving ? "Saving..." : "Save"}
              </button>
              <button onClick={() => setShowEditor(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default BlogAdmin;
