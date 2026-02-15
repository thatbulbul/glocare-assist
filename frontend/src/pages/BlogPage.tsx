import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useGetAllBlogPosts } from '../hooks/useQueries';
import { Calendar, User, ArrowRight, Loader2 } from 'lucide-react';

export default function BlogPage() {
  const navigate = useNavigate();
  const { data: posts, isLoading } = useGetAllBlogPosts();

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-brand-primary/5 via-background to-brand-secondary/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Our <span className="text-brand-primary">Blog</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Insights, tips, and best practices for virtual assistance and business growth
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 md:py-32">
        <div className="container">
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="h-12 w-12 animate-spin text-brand-primary" />
            </div>
          ) : posts && posts.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Card
                  key={post.id}
                  className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-brand-primary/50 overflow-hidden"
                  onClick={() => navigate({ to: `/blog/${post.id}` })}
                >
                  <div className="aspect-video bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 flex items-center justify-center">
                    <div className="text-6xl font-bold text-brand-primary/20">
                      {post.title.charAt(0).toUpperCase()}
                    </div>
                  </div>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {formatDate(post.publishDate)}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {post.author}
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold group-hover:text-brand-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground line-clamp-3">
                      {post.seoDescription || post.content.substring(0, 150) + '...'}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {post.seoKeywords.slice(0, 3).map((keyword, index) => (
                        <Badge key={index} variant="secondary">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                    <Button
                      variant="ghost"
                      className="w-full group-hover:text-brand-primary"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate({ to: `/blog/${post.id}` });
                      }}
                    >
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 space-y-6">
              <div className="text-6xl">📝</div>
              <h2 className="text-2xl font-bold">No Blog Posts Yet</h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                We're working on creating valuable content for you. Check back soon for insights and tips on
                virtual assistance and business growth.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-brand-primary/5 to-brand-secondary/5">
        <div className="container">
          <Card className="border-2 border-brand-primary/20 max-w-3xl mx-auto">
            <CardContent className="p-12 text-center space-y-6">
              <h2 className="text-3xl font-bold">Subscribe to Our Newsletter</h2>
              <p className="text-lg text-muted-foreground">
                Get the latest insights, tips, and updates delivered directly to your inbox
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 rounded-md border border-input bg-background"
                />
                <Button className="bg-brand-primary hover:bg-brand-primary-dark">Subscribe</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
