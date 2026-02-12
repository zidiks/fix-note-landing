import { MDXRemote } from 'next-mdx-remote/rsc';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { Link } from '@/i18n/routing';
import { getPostBySlug, getAllPosts } from '@/lib/blog';
import { mdxComponents } from '@/components/blog/MDXComponents';
import { notFound } from 'next/navigation';
import remarkGfm from 'remark-gfm';

export async function generateStaticParams() {
  const locales = ['ru', 'en'];
  const params = [];

  for (const locale of locales) {
    const posts = await getAllPosts(locale);
    for (const post of posts) {
      params.push({ locale, slug: post.slug });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = await getPostBySlug(locale, slug);

  if (!post) {
    return { title: 'Post Not Found' };
  }

  return {
    title: post.title,
    description: post.description,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;
  const post = await getPostBySlug(locale, slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="py-20">
        <Container>
          <Link
            href="/blog"
            className="inline-flex items-center text-accent hover:underline mb-8"
          >
            {messages.blog.backToBlog}
          </Link>

          <article className="max-w-3xl mx-auto">
            <header className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
                {post.title}
              </h1>
              <p className="text-text-secondary">
                {messages.blog.publishedOn} {new Date(post.date).toLocaleDateString(locale)}
              </p>
            </header>

            <div className="prose prose-lg max-w-none">
              <MDXRemote
                source={post.content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                  },
                }}
              />
            </div>
          </article>
        </Container>
      </main>
      <Footer />
    </>
  );
}
