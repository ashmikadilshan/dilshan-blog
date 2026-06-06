import { BlogPost } from '../types/blog';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'client-vs-server-rendering',
    title: 'Client-Side vs Server-Side Rendering in React and Next.js',
    description: 'An in-depth guide exploring Client-Side Rendering (CSR), Server-Side Rendering (SSR), and Server Components to optimize web app performance.',
    date: 'June 5, 2026',
    category: 'React',
    tags: ['React', 'Next.js', 'Web Performance', 'SSR'],
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60',
    readingTime: '5 min read',
    featured: true,
    author: {
      name: 'Dilshan',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=60',
      role: 'Full Stack Engineer'
    },
    content: `# Understanding Modern Rendering Strategies in React

For years, React applications were primarily **Client-Side Rendered (CSR)**. While this offered smooth transitions and an app-like experience once loaded, it suffered from long initial loading times and poor Search Engine Optimization (SEO).

Today, with the rise of frameworks like Next.js, developers have a vast array of rendering paths: SSR, SSG, ISR, and React Server Components (RSC). Let's decipher these concepts piece-by-piece.

---

## 🚀 The Core Rendering Paradigms

Here is a quick comparison table outlining the main differences:

| Paradigm | Where Rendered | Initial Load | SEO | Dynamic Data |
| :--- | :--- | :--- | :--- | :--- |
| **CSR** | Browser | Slower | Poor | Yes (via API) |
| **SSR** | Server (Per Request) | Fast | Excellent | Yes (Real-time) |
| **SSG** | Build Time | Instant | Excellent | Static/Cached |
| **RSC** | Server (Static/Dynamic) | Hybrid/Optimal | Excellent | Direct DB Access |

---

## 1. Client-Side Rendering (CSR)

In a pure CSR setup, the server sends a minimal HTML shell with a heavy bundle of JavaScript. The browser downloads the JS, builds the DOM tree, and fetches dynamic data.

### Typical React Component (CSR)

\`\`\`typescript
import React, { useState, useEffect } from 'react';

export default function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/user')
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading Profile...</div>;
  return <h1>Welcome back, {user?.name}!</h1>;
}
\`\`\`

> **Pros:** Fast transitions after initial bundle load, highly interactive, reduces server CPU load.
> **Cons:** White flash on initial load, high Time to Interactive (TTI), problematic for indexing bots.

---

## 2. Server-Side Rendering (SSR)

With SSR, every request matches a dynamic page generation on the server. The server fetches the data, renders the page to HTML, and sends a completed document down. The browser performs "Hydration" to bind interactive event listeners.

\`\`\`typescript
// Next.js Pages Router (SSR Example)
export async function getServerSideProps() {
  const res = await fetch('https://api.example.com/user');
  const user = await res.json();
  
  return { props: { user } };
}

export default function Profile({ user }) {
  return <div className="profile-card">Hello, {user.name}</div>;
}
\`\`\`

---

## 3. Enter React Server Components (RSC)

React Server Components represent a complete rethink of the client-server boundary. Unlike SSR where the code is sent to the browser and hydrated, **Server Components stay on the server and never compile into client-side bundles**.

Here are some of their remarkable advantages:
1. **Zero Client Bundle Size:** Massive libraries like \`marked\` or \`moment\` stay server-side.
2. **Direct DB Access:** Query Postgres or MongoDB directly from components without REST/GraphQL endpoints!
3. **Automatic Code Splitting:** Code is sliced cleanly by default.

### Advanced Next.js 15 Server Component Example

\`\`\`typescript
// This component runs strictly on the server!
import { db } from '@/lib/db';

interface ArticleProps {
  id: string;
}

export default async function SelectedArticle({ id }: ArticleProps) {
  // Direct database query! No fetch overlays.
  const article = await db.post.findUnique({
    where: { id }
  });

  if (!article) return <p>Article not found.</p>;

  return (
    <article className="prose lg:prose-xl">
      <h2>{article.title}</h2>
      <p className="lead">{article.excerpt}</p>
      <div className="content">{article.body}</div>
    </article>
  );
}
\`\`\`

---

## Conclusion: Which should you choose?

- **Use SSG/ISR** for public blogs, e-commerce catalog pages, and informational landing portals where speed is absolute and data updates can be cached.
- **Use Server Components** as your modern baseline in Next.js 15, and selectively layer in \`"use client"\` only when the UI requires browser-specific state (like forms, buttons, canvas boards, or active drag-and-drop).
`
  },
  {
    id: 'typescript-clean-code',
    title: 'Advanced TypeScript Utilities for Pristine Web Architecture',
    description: 'Learn how to leverage mapped types, conditional generics, and utility helpers to build type-safe, self-documenting code bases.',
    date: 'May 28, 2026',
    category: 'TypeScript',
    tags: ['TypeScript', 'JavaScript', 'Design Patterns'],
    coverImage: 'https://images.unsplash.com/photo-1516116211223-5c359a36298a?w=800&auto=format&fit=crop&q=60',
    readingTime: '6 min read',
    featured: false,
    author: {
      name: 'Dilshan',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=60',
      role: 'Full Stack Engineer'
    },
    content: `# Elevating Your TypeScript Code Quality

TypeScript provides compile-time safety and wonderful autocompletion. However, developers often compromise by littering their logic with \`any\` or recreating redundant definitions.

Let's look at advanced ways to write clean, maintainable TypeScript.

---

## 🛠️ Essential Built-in Utilities

Most devs are familiar with \`Partial<T>\` or \`Omit<T, K>\`. But they are just the tip of the iceberg. Let's delve deeper.

### 1. \`ReturnType<T>\` and \`Parameters<T>\`

Sometimes you work with external third-party SDK functions whose return shapes are anonymous. You can extract them instantly!

\`\`\`typescript
import { createServer } from 'http';

// Extract the type of the HTTP server
type ServerInstance = ReturnType<typeof createServer>;

function configureServer(instance: ServerInstance) {
  instance.listen(3000);
}
\`\`\`

---

## 🎨 Crafting Custom Mapped Types

Mapped types allow you to declare a type based on keys of other types. For instance, creating a read-only variant or changing keys.

### Example: Dynamic Form Validator generator

\`\`\`typescript
type Validator<T> = {
  [Property in keyof T]?: (value: T[Property]) => boolean | string;
};

interface UserDetails {
  username: string;
  age: number;
  email: string;
}

// Validator type automatically requires the exact fields of UserDetails!
const userFormValidator: Validator<UserDetails> = {
  username: (name) => name.length > 3 || 'Name is too short',
  age: (years) => years >= 18 || 'Must be an adult',
  email: (mail) => mail.includes('@') || 'Invalid email address',
};
\`\`\`

---

## 🛡️ Brand Types (Nominal Typing)

By default, TypeScript is **structurally typed** (duck typed). If two objects share the identical fields, they are interchangeable. This can lead to silent domain logic failures, like mixing up UUIDs from users and businesses.

We can solve this using branded types!

\`\`\`typescript
// Branded types! Unique compile-time markers
type UserId = string & { readonly __brand: unique symbol };
type OrderId = string & { readonly __brand: unique symbol };

function processOrder(userId: UserId, orderId: OrderId) {
  console.log(\`User \${userId} submitted order \${orderId}\`);
}

const myUserId = 'usr_102' as UserId;
const myOrderId = 'ord_609' as OrderId;

// ✅ Compile passes
processOrder(myUserId, myOrderId);

// ❌ Compile fails immediately because types are distinguished!
// processOrder(myOrderId, myUserId);
\`\`\`

Using nominal brand tokens introduces massive design confidence and guarantees your identifiers do not get mistakenly swapped inside high-volume data loops.
`
  },
  {
    id: 'spring-boot-rest-apis',
    title: 'Scaling RESTful APIs in Java with Spring Boot & PostgreSQL',
    description: 'Learn best practices for building secure, scalable, and fully testable enterprise API backends utilizing JPA, Hibernate, and DTO mappings.',
    date: 'April 14, 2026',
    category: 'Spring Boot',
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'REST API'],
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60',
    readingTime: '7 min read',
    featured: false,
    author: {
      name: 'Dilshan',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=60',
      role: 'Full Stack Engineer'
    },
    content: `# Scalable Enterprise Architecture with Spring Boot

Java remains the absolute backbone of enterprise server computing. Let's research how to construct ultra-perfomant microservices using **Spring Boot**, **Hibernate (JPA)**, and **PostgreSQL**.

---

## 🏰 Standard Repository-Service-Controller Design

A clean corporate Java architecture avoids mixing data representation rules with presentation outputs. We follow the 3-layer pattern:

1. **Controller Layer:** Handles HTTP request unpacking, basic input validation, and maps inputs to services.
2. **Service Layer:** Houses the core business logic, orchestrates atomic database transactions, and manages entity life-cycles.
3. **Repository Layer (Spring Data JPA):** Generates optimized dynamic SQL queries for database retrieval.

---

## 📝 Concrete Controller Definition

By returning a Data Transfer Object (DTO) rather than direct relational Entity classes, you protect database columns from being overexposed to HTTP payloads.

\`\`\`java
package com.dilshan.blog.controllers;

import com.dilshan.blog.dto.PostRequestDTO;
import com.dilshan.blog.dto.PostResponseDTO;
import com.dilshan.blog.services.PostService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/posts")
@CrossOrigin(origins = "*")
public class BlogPostController {

    private final PostService postService;

    public BlogPostController(PostService postService) {
        this.postService = postService;
    }

    @PostMapping
    public ResponseEntity<PostResponseDTO> createPost(@Valid @RequestBody PostRequestDTO request) {
        PostResponseDTO savedPost = postService.createBlogPost(request);
        return new ResponseEntity<>(savedPost, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<PostResponseDTO>> getAllPosts() {
        return ResponseEntity.ok(postService.retrieveAllPosts());
    }
}
\`\`\`

---

## 🗳️ Spring Data Transactions

Transactions must remain consistent. In Spring, applying the \`@Transactional\` annotation on a service method ensures either everything commits successfully, or changes are rolled back on any exception.

\`\`\`java
@Service
public class PostService {

    private final PostRepository postRepository;

    public PostService(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    @Transactional
    public PostResponseDTO createBlogPost(PostRequestDTO request) {
        // Build entity
        BlogPost post = new BlogPost();
        post.setTitle(request.getTitle());
        post.setContent(request.getContent());
        
        // Save to database
        BlogPost saved = postRepository.save(post);
        
        // Return mapped DTO
        return mapToDTO(saved);
    }
}
\`\`\`

> **Rule of Thumb:** Always mark methods as \`@Transactional(readOnly = true)\` when executing static read-only queries. This optimizes JDBC connection utilization and lets Hibernate skip state change tracking.
`
  },
  {
    id: 'git-interactive-rebase-guide',
    title: 'Demystifying Git: Squash, Rebase, and Merging Workflows',
    description: 'Master advanced Git Git commands. Learn how to maintain clean developer timelines on collaborative projects utilizing Interactive Rebase and Cherry-picks.',
    date: 'March 22, 2026',
    category: 'Git',
    tags: ['Git', 'GitHub', 'CI/CD', 'Open Source'],
    coverImage: 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?w=800&auto=format&fit=crop&q=60',
    readingTime: '5 min read',
    featured: false,
    author: {
      name: 'Dilshan',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=60',
      role: 'Full Stack Engineer'
    },
    content: `# Professional Git Workflows for Collaboration

Too many commit histories look chaotic, packed with messages like \`fix oops\`, \`test3\`, \`actually fix it this time\`. Having a messy logs panel makes debugging regressions in production highly challenging.

Let's master the art of maintaining a beautifully linear history.

---

## 🔄 Rebase vs. Merge: The Ultimate Choice

When working on a feature branch, pulling the latest \`main\` changes can create a tangled network of merge commits.

- **\`git merge main\`**: Merges main back into your feature branch. This creates a redundant extra commit.
- **\`git rebase main\`**: Temporarily rolls back your unique changes, plays main commits, and reapplies your commits *on top* of main. The timeline remains entirely linear!

\`\`\`bash
# Keep feature branch linear easily
git checkout feature/awesome-ui
git fetch origin
git rebase origin/main
\`\`\`

---

## 🎨 The Power of Interactive Rebase

Interactive Rebase is your "developer time machine". It allows you to rename commits, merge small drafts together, and remove old experimental logs.

\`\`\`bash
# Rebase the last 4 commits interactively
git rebase -i HEAD~4
\`\`\`

This command boots up an editor view showing your commits matching options:

\`\`\`text
pick 49a2b8e feat: initialize blog route
pick fe8201a draft of UI changes
pick 9b2d8e0 fix: typo in container
pick a841ce2 fix: remove unused margin

# Commands:
#  p, pick = use commit
#  r, reword = use commit, but edit the commit message
#  e, edit = use commit, but stop for amending
#  s, squash = use commit, but meld into previous commit
\`\`\`

### Rewriting History Safely

To tidy up, you can squash the raw "fix" trials into the principal feature commit:

\`\`\`text
pick 49a2b8e feat: initialize blog route
squash fe8201a draft of UI changes
squash 9b2d8e0 fix: typo in container
squash a841ce2 fix: remove unused margin
\`\`\`

Save and exit. Your Git history will compress all 4 steps into a single, comprehensive \`feat: initialize blog route\` commit!

---

## 🚨 Crucial Reminder: Never Rebase Public Branches

Rebasing structural branches like \`main\` or \`development\` alters commit hashes. This forces collaborators onto mismatched timelines, causing Git alignment chaos. Keep your rebases local to your private feature draft branches.
`
  },
  {
    id: 'nextjs-15-deep-dive',
    title: 'Deep Dive into Next.js 15: App Router, Turbopack, and Server Actions',
    description: 'Explore the revolutionary features introduced in Next.js 15, including synchronous and asynchronous components, cache changes, and stable server actions.',
    date: 'February 10, 2026',
    category: 'Next.js',
    tags: ['Next.js', 'React', 'TypeScript', 'Web Development'],
    coverImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=60',
    readingTime: '8 min read',
    featured: false,
    author: {
      name: 'Dilshan',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=60',
      role: 'Full Stack Engineer'
    },
    content: `# Unpacking Next.js 15 Foundations

The release of Next.js 15 marks a new pinnacle for modern server-rendered interfaces. Let's analyze major conceptual advances that streamline developer experience.

---

## 🌪️ Key Upgrades At A Glance

- **Synchronous Cache Default:** Request-level caches are no longer cached by default! Pages are dynamic out-of-the-box unless opted in.
- **Stable Server Actions:** Fully secure RPC actions are stable, mapping direct client forms to backend functions.
- **Turbopack Dev Stable:** Speed boosts for compilation.

---

## ⚡ Next.js 15 Server Actions: Elegant Forms

Rather than managing standard API endpoints (writing custom controllers, payloads, fetch promises, and CORS controls), **Server Actions** let you write an asynchronous backend function that is run on the server simply by submitting a React Form.

\`\`\`typescript
// src/app/newsletter/actions.ts
'use server'

export async function subscribeNewsletter(formData: FormData) {
  const email = formData.get('email');
  
  if (!email || typeof email !== 'string') {
    return { success: false, error: 'Email is required!' };
  }
  
  // Directly save to DB or trigger mailing service
  console.log('Subscribing ' + email + ' to newsletters...');
  
  return { success: true };
}
\`\`\`

Now, consume it seamlessly inside a Client Component:

\`\`\`typescript
// src/app/newsletter/NewsletterForm.tsx
'use client'

import React, { useState } from 'react';
import { subscribeNewsletter } from './actions';

export default function NewsletterForm() {
  const [msg, setMsg] = useState('');

  const handleAction = async (formData: FormData) => {
    const result = await subscribeNewsletter(formData);
    if (result.success) {
      setMsg('Thank you for subscribing!');
    } else {
      setMsg('Ops! Try again.');
    }
  };

  return (
    <form action={handleAction} className="flex flex-col gap-2">
      <input 
        name="email" 
        type="email" 
        placeholder="Enter your email" 
        required
        className="px-4 py-2 bg-slate-900 border border-slate-700 rounded text-white" 
      />
      <button className="bg-purple-600 px-4 py-2 rounded font-bold">
        Join Newsletter
      </button>
      {msg && <p className="text-sm mt-1 text-purple-400">{msg}</p>}
    </form>
  );
}
\`\`\`

---

## 🛠️ Performance Upgrading & Turbopack

Running Next.js 15 with Turbopack provides massive startup compilation:

| Task | Webpack | Turbopack (Next.js 15) | Improvement |
| :--- | :--- | :--- | :--- |
| **Local Startup** | 4.6s | 0.9s | **80% Faster** |
| **Hot Module Reload** | 120ms | 18ms | **85% Faster** |

This boosts feedback loops, especially when designing heavily populated component trees or custom interactive widgets.
`
  }
];

export const CATEGORIES: { name: string; count: number; color: string; desc: string; icon: string }[] = [
  { name: 'React', count: 1, color: 'text-cyan-400 border-cyan-400/20 bg-cyan-950/10', desc: 'Library for building interactive user interfaces', icon: 'Atom' },
  { name: 'TypeScript', count: 1, color: 'text-blue-400 border-blue-400/20 bg-blue-950/10', desc: 'Typed superset of JavaScript', icon: 'Code2' },
  { name: 'Spring Boot', count: 1, color: 'text-emerald-400 border-emerald-400/20 bg-emerald-950/10', desc: 'Enterprise Java frameworks', icon: 'Cpu' },
  { name: 'Git', count: 1, color: 'text-orange-400 border-orange-400/20 bg-orange-950/10', desc: 'Version control and workflow masteries', icon: 'GitBranch' },
  { name: 'Next.js', count: 2, color: 'text-violet-400 border-violet-400/20 bg-violet-950/10', desc: 'Full-stack framework for React apps', icon: 'Zap' },
  { name: 'JavaScript', count: 2, color: 'text-yellow-400 border-yellow-400/20 bg-yellow-950/10', desc: 'The engine of the modern web', icon: 'FileJson' },
  { name: 'Node.js', count: 1, color: 'text-green-400 border-green-400/20 bg-green-950/10', desc: 'Asynchronous event-driven JavaScript runtime', icon: 'Server' },
  { name: 'Express.js', count: 1, color: 'text-indigo-400 border-indigo-400/20 bg-indigo-950/10', desc: 'Minimalist web framework for Node.js', icon: 'Layers' },
  { name: 'MongoDB', count: 1, color: 'text-teal-400 border-teal-400/20 bg-teal-950/10', desc: 'Flexible JSON documents database', icon: 'Database' },
  { name: 'Java', count: 1, color: 'text-red-400 border-red-400/20 bg-red-950/10', desc: 'Robust object-oriented programming language', icon: 'Coffee' }
];

export const SKILLS_LIST = [
  { category: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Redux', 'Framer Motion'] },
  { category: 'Backend & DB', items: ['Java', 'Spring Boot', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'RESTful APIs'] },
  { category: 'Tools & DevOps', items: ['Git & GitHub', 'Docker', 'SST / AWS', 'Linux', 'Vercel', 'Maven'] }
];
