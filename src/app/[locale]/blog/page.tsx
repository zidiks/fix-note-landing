import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getAllPosts } from '@/lib/blog';
import { Link } from '@/i18n/routing';
import { generatePageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;

  return generatePageMetadata({
    locale,
    title: messages.metadata.blog.title,
    description: messages.metadata.blog.description,
    path: '/blog',
  });
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;
  const posts = await getAllPosts(locale);

  return (
    <>
      <Header />
      <main className="py-20 md:py-32">
        <Container>
          <SectionHeading
            title={messages.blog.title}
            description={messages.blog.subtitle}
            className="mb-16"
          />

          {posts.length === 0 ? (
            <p className="text-center text-text-secondary">
              No blog posts yet. Check back soon!
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}` as any}
                  className="group"
                >
                  <div className="bg-bg-secondary rounded-2xl overflow-hidden transition-transform hover:scale-105">
                    {post.image && (
                      <div className="aspect-video bg-gradient-to-br from-accent-blue/20 to-accent-purple/20" />
                    )}
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-text-primary mb-2 group-hover:text-accent transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-text-secondary text-sm mb-3">
                        {post.description}
                      </p>
                      <p className="text-xs text-text-tertiary">
                        {messages.blog.publishedOn} {new Date(post.date).toLocaleDateString(locale)}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Container>
      </main>
      <Footer />
    </>
  );
}
