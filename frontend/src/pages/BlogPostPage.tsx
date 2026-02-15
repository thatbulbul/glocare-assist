import { useParams, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useGetBlogPost } from '../hooks/useQueries';
import { Calendar, User, ArrowLeft, Loader2 } from 'lucide-react';

export default function BlogPostPage() {
  const { postId } = useParams({ from: '/blog/$postId' });
  const navigate = useNavigate();
  const { data: post, isLoading } = useGetBlogPost(postId);

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  if (isLoading) {
    return (
      <div className="container py-20 flex justify-center items-center min-h-[60vh]">
        <Loader2 className="h-12 w-12 animate-spin text-brand-primary" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container py-20 text-center space-y-6">
        <h1 className="text-3xl font-bold">Blog Post Not Found</h1>
        <p className="text-muted-foreground">The blog post you're looking for doesn't exist.</p>
        <Button onClick={() => navigate({ to: '/blog' })}>Back to Blog</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-brand-primary/5 via-background to-brand-secondary/5">
        <div className="container">
          <Button variant="ghost" className="mb-8" onClick={() => navigate({ to: '/blog' })}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Button>
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex flex-wrap gap-2">
              {post.seoKeywords.map((keyword, index) => (
                <Badge key={index} className="bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20">
                  {keyword}
                </Badge>
              ))}
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">{post.title}</h1>
            <div className="flex items-center gap-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="h-5 w-5" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <span>{formatDate(post.publishDate)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 md:py-32">
        <div className="container">
          <article className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <div className="whitespace-pre-wrap text-lg leading-relaxed text-foreground">{post.content}</div>
            </div>
          </article>
        </div>
      </section>

      {/* Related/CTA Section */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container">
          <Card className="border-2 max-w-4xl mx-auto">
            <CardContent className="p-12 text-center space-y-6">
              <h2 className="text-3xl font-bold">Ready to Transform Your Business?</h2>
              <p className="text-lg text-muted-foreground">
                Discover how Glocare Assist can help you achieve your business goals with expert virtual assistance
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-brand-primary hover:bg-brand-primary-dark"
                  onClick={() => navigate({ to: '/contact' })}
                >
                  Get Started
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-brand-primary text-brand-primary hover:bg-brand-primary/10"
                  onClick={() => navigate({ to: '/services' })}
                >
                  Explore Services
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
