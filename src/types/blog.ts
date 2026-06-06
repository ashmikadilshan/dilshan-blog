export interface BlogPost {
  id: string;
  title: string;
  description: string;
  content: string;
  date: string;
  category: string;
  tags: string[];
  coverImage: string;
  readingTime: string;
  featured: boolean;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
}

export interface CategoryInfo {
  name: string;
  icon: string;
  count: number;
  description: string;
  color: string;
}
