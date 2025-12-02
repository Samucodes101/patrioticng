import express from 'express';
import db from './database.js';

const router = express.Router();

// Get all blog posts
router.get('/posts', async (req, res) => {
  try {
    const posts = db.prepare('SELECT * FROM blog_posts ORDER BY createdAt DESC').all();
    
    res.json({
      success: true,
      data: posts
    });
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch posts'
    });
  }
});

// Get single blog post
router.get('/posts/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const post = db.prepare('SELECT * FROM blog_posts WHERE id = ?').get(id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    res.json({
      success: true,
      data: post
    });
  } catch (error) {
    console.error('Error fetching post:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch post'
    });
  }
});

// Create new blog post
router.post('/posts/create', async (req, res) => {
  try {
    const { title, excerpt, category, readTime, image, content } = req.body;

    if (!title || !excerpt || !content) {
      return res.status(400).json({
        success: false,
        message: 'Title, excerpt, and content are required'
      });
    }

    // Generate slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');

    const date = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const insert = db.prepare(`
      INSERT INTO blog_posts (title, excerpt, category, readTime, image, content, slug, date, updatedAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = insert.run(
      title,
      excerpt,
      category,
      readTime,
      image,
      content,
      slug,
      date,
      new Date().toISOString()
    );

    const post = db.prepare('SELECT * FROM blog_posts WHERE id = ?').get(result.lastInsertRowid);

    res.json({
      success: true,
      data: post,
      message: 'Post created successfully'
    });
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create post'
    });
  }
});

// Update blog post
router.put('/posts/update/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { title, excerpt, category, readTime, image, content } = req.body;

    const update = db.prepare(`
      UPDATE blog_posts 
      SET title = ?, excerpt = ?, category = ?, readTime = ?, image = ?, content = ?, updatedAt = ?
      WHERE id = ?
    `);

    const result = update.run(
      title,
      excerpt,
      category,
      readTime,
      image,
      content,
      new Date().toISOString(),
      id
    );

    if (result.changes === 0) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    const post = db.prepare('SELECT * FROM blog_posts WHERE id = ?').get(id);

    res.json({
      success: true,
      data: post,
      message: 'Post updated successfully'
    });
  } catch (error) {
    console.error('Error updating post:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update post'
    });
  }
});

// Delete blog post
router.delete('/posts/delete/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const result = db.prepare('DELETE FROM blog_posts WHERE id = ?').run(id);

    if (result.changes === 0) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    res.json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting post:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete post'
    });
  }
});

export default router;