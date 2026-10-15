export type StoryCategory =
  | "Documentary Episodes"
  | "Diaspora"
  | "Education"
  | "Infrastructure"
  | "Short Stories";

export const STORY_CATEGORIES: StoryCategory[] = [
  "Documentary Episodes",
  "Diaspora",
  "Education",
  "Infrastructure",
  "Short Stories",
];

export interface VideoStory {
  id: string;
  type: "video";
  title: string;
  category: StoryCategory;
  thumbnail: string;
  duration: string;
  location: string;
  description: string;
  featured: boolean;
}

export interface ArticleStory {
  id: string;
  type: "article";
  title: string;
  category: StoryCategory;
  thumbnail: string;
  readTime: string;
  author: string;
  date: string;
  excerpt: string;
  featured: boolean;
}

export type Story = VideoStory | ArticleStory;

export const initialStories: Story[] = [
  {
    id: "1",
    type: "video",
    title: "Rebuilding Lagos: A City in Transformation",
    category: "Documentary Episodes",
    thumbnail: "/advocacy1.jpg",
    duration: "24:15",
    location: "Lagos, Nigeria",
    description: "An in-depth look at the infrastructure projects reshaping Africa's largest city.",
    featured: true,
  },
  {
    id: "2",
    type: "video",
    title: "From London to Lagos: Diaspora Returns",
    category: "Diaspora",
    thumbnail: "/advocacy1.jpg",
    duration: "18:30",
    location: "Lagos & London",
    description: "Following professionals who chose to bring their expertise back home.",
    featured: false,
  },
  {
    id: "3",
    type: "video",
    title: "Student Loans: Opening Doors",
    category: "Education",
    thumbnail: "/advocacy1.jpg",
    duration: "12:45",
    location: "Abuja, Nigeria",
    description: "How the student loan program is changing lives across Nigerian universities.",
    featured: false,
  },
  {
    id: "4",
    type: "article",
    title: "The Mortgage Revolution",
    category: "Diaspora",
    thumbnail: "/advocacy1.jpg",
    readTime: "6 min read",
    author: "Adaeze Okafor",
    date: "Apr 12, 2025",
    excerpt: "Diaspora Nigerians accessing homeownership opportunities through new mortgage schemes.",
    featured: true,
  },
  {
    id: "5",
    type: "article",
    title: "Farmers of the Future",
    category: "Short Stories",
    thumbnail: "/advocacy1.jpg",
    readTime: "4 min read",
    author: "Ibrahim Musa",
    date: "Mar 28, 2025",
    excerpt: "Young agricultural innovators using technology to transform farming.",
    featured: false,
  },
];
