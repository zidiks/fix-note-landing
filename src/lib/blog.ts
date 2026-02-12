import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  image?: string;
  tags?: string[];
  content: string;
}

const contentDirectory = path.join(process.cwd(), 'content');

export async function getPostBySlug(locale: string, slug: string): Promise<BlogPost | null> {
  try {
    const filePath = path.join(contentDirectory, locale, `${slug}.mdx`);
    const source = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(source);

    return {
      slug,
      title: data.title,
      description: data.description,
      date: data.date,
      image: data.image,
      tags: data.tags,
      content,
    };
  } catch (error) {
    return null;
  }
}

export async function getAllPosts(locale: string): Promise<Omit<BlogPost, 'content'>[]> {
  try {
    const dir = path.join(contentDirectory, locale);
    if (!fs.existsSync(dir)) {
      return [];
    }

    const files = fs.readdirSync(dir).filter((file) => file.endsWith('.mdx'));

    const posts = files.map((file) => {
      const slug = file.replace(/\.mdx$/, '');
      const filePath = path.join(dir, file);
      const source = fs.readFileSync(filePath, 'utf8');
      const { data } = matter(source);

      return {
        slug,
        title: data.title,
        description: data.description,
        date: data.date,
        image: data.image,
        tags: data.tags,
      };
    });

    // Sort by date desc
    return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch (error) {
    return [];
  }
}
