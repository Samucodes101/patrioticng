import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Save, 
  X, 
  Eye,
  Loader2,
  Search,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Quote,
  Link,
  Image as ImageIcon,
  Heading1,
  Heading2,
  Type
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
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [showEditor, setShowEditor] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("ALL");
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  const API_URL = "http://localhost:5000/api";

  const categories = [
    "ALL",
    "TECHNOLOGY",
    "INFRASTRUCTURE", 
    "AGRICULTURE",
    "ENERGY",
    "EDUCATION",
    "HEALTHCARE"
  ];

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    category: "TECHNOLOGY",
    readTime: "",
    image: "",
    content: ""
  });

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch(`${API_URL}/posts`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.success) {
        setPosts(data.data);
      }
    } catch (error) {
      console.error("Error fetching posts:", error);
      toast({
        title: "Failed to load posts",
        description: "Please check if the backend server is running.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNew = () => {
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
  };

  const handleEdit = (post: BlogPost) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      readTime: post.readTime,
      image: post.image,
      content: post.content
    });
    setShowEditor(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const url = editingPost 
        ? `${API_URL}/posts/update/${editingPost.id}`
        : `${API_URL}/posts/create`;
      
      const method = editingPost ? "PUT" : "POST";

      console.log('📤 Saving post to:', url);

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title,
          excerpt: formData.excerpt,
          category: formData.category,
          readTime: formData.readTime,
          image: formData.image,
          content: formData.content
        }),
      });

      console.log('📡 Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ HTTP error:', response.status, errorText);
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      console.log('✅ Response data:', data);
      
      if (data.success) {
        toast({
          title: "Success!",
          description: data.message || "Post saved successfully!",
          variant: "default",
        });
        await fetchPosts();
        setShowEditor(false);
        setEditingPost(null);
      } else {
        throw new Error(data.message || 'Failed to save post');
      }
    } catch (error) {
      console.error('❌ Error saving post:', error);
      toast({
        title: "Failed to save post",
        description: error instanceof Error ? error.message : "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this post?")) return;

    try {
      const response = await fetch(`${API_URL}/posts/delete/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success) {
        toast({
          title: "Post deleted",
          description: "The post has been deleted successfully.",
          variant: "default",
        });
        await fetchPosts();
      } else {
        throw new Error(data.message || 'Failed to delete post');
      }
    } catch (error) {
      console.error("Error deleting post:", error);
      toast({
        title: "Failed to delete post",
        description: error instanceof Error ? error.message : "Please try again later.",
        variant: "destructive",
      });
    }
  };

  // Rich Text Editor Functions
  const formatText = (command: string, value: string = '') => {
    document.execCommand(command, false, value);
  };

  const insertHTML = (html: string) => {
    document.execCommand('insertHTML', false, html);
  };

  const getContent = () => {
    const editor = document.getElementById('editor') as HTMLDivElement;
    return editor?.innerHTML || '';
  };

  const setContent = (content: string) => {
    const editor = document.getElementById('editor') as HTMLDivElement;
    if (editor) {
      editor.innerHTML = content;
    }
  };

  const handleEditorChange = () => {
    setFormData(prev => ({
      ...prev,
      content: getContent()
    }));
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === "ALL" || post.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-6xl md:text-8xl font-display mb-4">
              BLOG <span className="text-primary">ADMIN</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Manage your blog posts and content
            </p>
          </motion.div>

          {/* Actions Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <button
              onClick={handleCreateNew}
              className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 font-medium hover:opacity-90 transition-opacity"
            >
              <Plus className="w-5 h-5" />
              CREATE NEW POST
            </button>

            <div className="flex-1 flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search posts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border-2 border-border bg-background focus:border-primary outline-none"
                />
              </div>

              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-4 py-3 border-2 border-border bg-background focus:border-primary outline-none"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Posts List */}
          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="border-2 border-border p-6 hover:border-primary transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <span className="text-xs text-accent font-medium tracking-wider">
                      {post.category}
                    </span>
                    <h3 className="text-2xl font-display mt-2 mb-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => window.open(`/blog/${post.id}`, '_blank')}
                      className="p-2 border-2 border-border hover:border-primary hover:text-primary transition-colors"
                      title="Preview"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleEdit(post)}
                      className="p-2 border-2 border-border hover:border-primary hover:text-primary transition-colors"
                      title="Edit"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="p-2 border-2 border-border hover:border-red-500 hover:text-red-500 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}

            {filteredPosts.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                {posts.length === 0 ? "No posts found. Create your first post!" : "No posts match your search."}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Editor Modal */}
      {showEditor && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-background border-2 border-primary w-full max-w-6xl my-8"
          >
            <div className="border-b-2 border-border p-6 flex items-center justify-between">
              <h2 className="text-3xl font-display">
                {editingPost ? "EDIT POST" : "NEW POST"}
              </h2>
              <button
                onClick={() => setShowEditor(false)}
                className="p-2 hover:text-primary transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-medium mb-2">TITLE</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-border bg-background focus:border-primary outline-none"
                  placeholder="Enter post title..."
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">CATEGORY</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-border bg-background focus:border-primary outline-none"
                  >
                    {categories.filter(c => c !== "ALL").map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">READ TIME</label>
                  <input
                    type="text"
                    value={formData.readTime}
                    onChange={(e) => setFormData({...formData, readTime: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-border bg-background focus:border-primary outline-none"
                    placeholder="e.g., 5 min read"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">FEATURED IMAGE</label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({...formData, image: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-border bg-background focus:border-primary outline-none"
                  placeholder="Image URL or identifier"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Enter image URL or descriptive name (e.g., "tech-hub", "agriculture-innovation")
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">EXCERPT</label>
                <textarea
                  value={formData.excerpt}
                  onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-border bg-background focus:border-primary outline-none resize-none"
                  rows={3}
                  placeholder="Brief description that appears on blog listing..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-4">CONTENT</label>
                
                {/* Rich Text Editor Toolbar */}
                <div className="border-2 border-border mb-4 p-3 flex flex-wrap gap-2 bg-muted/20">
                  <button
                    type="button"
                    onClick={() => formatText('bold')}
                    className="p-2 border border-border hover:bg-primary hover:text-primary-foreground transition-colors"
                    title="Bold"
                  >
                    <Bold className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => formatText('italic')}
                    className="p-2 border border-border hover:bg-primary hover:text-primary-foreground transition-colors"
                    title="Italic"
                  >
                    <Italic className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => formatText('underline')}
                    className="p-2 border border-border hover:bg-primary hover:text-primary-foreground transition-colors"
                    title="Underline"
                  >
                    <Underline className="w-4 h-4" />
                  </button>
                  
                  <div className="w-px bg-border mx-1"></div>
                  
                  <button
                    type="button"
                    onClick={() => insertHTML('<h1>Heading 1</h1>')}
                    className="p-2 border border-border hover:bg-primary hover:text-primary-foreground transition-colors"
                    title="Heading 1"
                  >
                    <Heading1 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertHTML('<h2>Heading 2</h2>')}
                    className="p-2 border border-border hover:bg-primary hover:text-primary-foreground transition-colors"
                    title="Heading 2"
                  >
                    <Heading2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertHTML('<p>Paragraph</p>')}
                    className="p-2 border border-border hover:bg-primary hover:text-primary-foreground transition-colors"
                    title="Paragraph"
                  >
                    <Type className="w-4 h-4" />
                  </button>
                  
                  <div className="w-px bg-border mx-1"></div>
                  
                  <button
                    type="button"
                    onClick={() => formatText('insertUnorderedList')}
                    className="p-2 border border-border hover:bg-primary hover:text-primary-foreground transition-colors"
                    title="Bullet List"
                  >
                    <List className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => formatText('insertOrderedList')}
                    className="p-2 border border-border hover:bg-primary hover:text-primary-foreground transition-colors"
                    title="Numbered List"
                  >
                    <ListOrdered className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertHTML('<blockquote>Quote text</blockquote>')}
                    className="p-2 border border-border hover:bg-primary hover:text-primary-foreground transition-colors"
                    title="Quote"
                  >
                    <Quote className="w-4 h-4" />
                  </button>
                  
                  <div className="w-px bg-border mx-1"></div>
                  
                  <button
                    type="button"
                    onClick={() => {
                      const url = prompt('Enter URL:');
                      if (url) formatText('createLink', url);
                    }}
                    className="p-2 border border-border hover:bg-primary hover:text-primary-foreground transition-colors"
                    title="Insert Link"
                  >
                    <Link className="w-4 h-4" />
                  </button>
                </div>

                {/* Rich Text Editor */}
                <div
                  id="editor"
                  contentEditable
                  onInput={handleEditorChange}
                  className="w-full min-h-[400px] px-4 py-3 border-2 border-border bg-background focus:border-primary outline-none resize-none overflow-y-auto prose prose-lg max-w-none"
                  style={{ 
                    whiteSpace: 'pre-wrap',
                    lineHeight: '1.6'
                  }}
                />
                
                <p className="text-xs text-muted-foreground mt-2">
                  Use the toolbar above to format your content. You can add headings, lists, quotes, and links.
                </p>
              </div>
            </div>

            <div className="border-t-2 border-border p-6 flex gap-4">
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Save className="w-5 h-5" />
                )}
                {saving ? "SAVING..." : "SAVE POST"}
              </button>
              <button
                onClick={() => setShowEditor(false)}
                className="px-6 py-3 border-2 border-border font-medium hover:border-primary transition-colors"
              >
                CANCEL
              </button>
            </div>
          </motion.div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default BlogAdmin;