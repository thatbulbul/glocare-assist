import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Quote } from 'lucide-react';

export default function TestimonialsPage() {
  const testimonials = [
    {
      quote:
        "Glocare Assist transformed our operations completely. Their VAs are professional, efficient, and truly understand our business needs. We've been able to scale faster than we ever thought possible.",
      author: 'Sarah Johnson',
      role: 'CEO',
      company: 'TechStart Inc.',
      industry: 'Technology',
      rating: 5,
      results: 'Scaled team by 300% in 6 months',
    },
    {
      quote:
        "The quality of service is exceptional. We scaled our customer support team in weeks, not months. Our customer satisfaction scores have increased by 40% since partnering with Glocare Assist.",
      author: 'Michael Chen',
      role: 'Operations Director',
      company: 'E-Shop Global',
      industry: 'E-commerce',
      rating: 5,
      results: '40% increase in customer satisfaction',
    },
    {
      quote:
        "Best decision we made for our business. Cost-effective, reliable, and results-driven. The virtual assistants feel like part of our core team, not external contractors.",
      author: 'Emily Rodriguez',
      role: 'Founder',
      company: 'Creative Studio',
      industry: 'Creative Services',
      rating: 5,
      results: '65% reduction in operational costs',
    },
    {
      quote:
        "As a real estate agency, time is money. Glocare Assist's VAs handle all our administrative work, allowing our agents to focus on closing deals. Our productivity has skyrocketed.",
      author: 'David Thompson',
      role: 'Managing Partner',
      company: 'Thompson Realty',
      industry: 'Real Estate',
      rating: 5,
      results: '50% increase in deals closed',
    },
    {
      quote:
        "The onboarding process was seamless, and the ongoing support is outstanding. We now have 24/7 customer support coverage without the overhead of a full-time team.",
      author: 'Lisa Wang',
      role: 'Customer Success Manager',
      company: 'SaaS Solutions Ltd',
      industry: 'Software',
      rating: 5,
      results: '24/7 support coverage achieved',
    },
    {
      quote:
        "Glocare Assist helped us expand into new markets by providing multilingual support. Their global team is a game-changer for international businesses like ours.",
      author: 'Carlos Martinez',
      role: 'International Sales Director',
      company: 'Global Trade Co',
      industry: 'Import/Export',
      rating: 5,
      results: 'Expanded to 5 new countries',
    },
  ];

  const caseStudies = [
    {
      company: 'TechStart Inc.',
      industry: 'Technology Startup',
      challenge:
        'Rapid growth was overwhelming the small founding team. Administrative tasks were taking time away from product development.',
      solution:
        'Implemented a team of 3 virtual assistants handling admin, customer support, and social media management.',
      results: [
        '300% team scaling in 6 months',
        '70% reduction in administrative overhead',
        'Founders freed up 20+ hours per week',
        'Successful Series A funding round',
      ],
    },
    {
      company: 'E-Shop Global',
      industry: 'E-commerce',
      challenge:
        'Customer support was struggling to keep up with order volume, leading to poor reviews and lost sales.',
      solution:
        'Deployed a dedicated customer support team with 24/7 coverage and multilingual capabilities.',
      results: [
        '40% increase in customer satisfaction',
        '90% reduction in response time',
        '25% increase in repeat customers',
        'Improved online ratings from 3.5 to 4.8 stars',
      ],
    },
    {
      company: 'Creative Studio',
      industry: 'Marketing Agency',
      challenge:
        'High overhead costs from full-time staff were limiting profitability and growth potential.',
      solution:
        'Transitioned to a hybrid model with core team plus virtual assistants for project coordination and admin.',
      results: [
        '65% reduction in operational costs',
        '45% increase in profit margins',
        'Ability to take on 3x more clients',
        'Improved work-life balance for founders',
      ],
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-brand-primary/5 via-background to-brand-secondary/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Client <span className="text-brand-primary">Success Stories</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Real results from real businesses that trusted Glocare Assist
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-brand-primary">98%</div>
              <div className="text-sm text-muted-foreground">Client Satisfaction</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-brand-primary">500+</div>
              <div className="text-sm text-muted-foreground">Happy Clients</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-brand-primary">4.9/5</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-brand-primary">95%</div>
              <div className="text-sm text-muted-foreground">Client Retention</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What Our Clients Say</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear directly from businesses that have transformed their operations with Glocare Assist
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 hover:border-brand-primary/50 transition-all">
                <CardContent className="p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <Quote className="h-10 w-10 text-brand-primary/20" />
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-brand-primary text-brand-primary" />
                      ))}
                    </div>
                  </div>
                  <p className="text-lg italic">"{testimonial.quote}"</p>
                  <div className="pt-4 border-t space-y-2">
                    <p className="font-semibold text-lg">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
                    <Badge variant="secondary" className="mt-2">
                      {testimonial.industry}
                    </Badge>
                  </div>
                  <div className="pt-4 border-t">
                    <p className="text-sm font-semibold text-brand-primary">{testimonial.results}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Case Studies</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              In-depth looks at how we've helped businesses achieve their goals
            </p>
          </div>
          <div className="space-y-12 max-w-5xl mx-auto">
            {caseStudies.map((study, index) => (
              <Card key={index} className="border-2">
                <CardContent className="p-8 md:p-12 space-y-8">
                  <div className="space-y-2">
                    <Badge className="bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20">
                      {study.industry}
                    </Badge>
                    <h3 className="text-2xl font-bold">{study.company}</h3>
                  </div>
                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-lg text-brand-primary">Challenge</h4>
                      <p className="text-muted-foreground">{study.challenge}</p>
                    </div>
                    <div className="space-y-3">
                      <h4 className="font-semibold text-lg text-brand-primary">Solution</h4>
                      <p className="text-muted-foreground">{study.solution}</p>
                    </div>
                    <div className="space-y-3">
                      <h4 className="font-semibold text-lg text-brand-primary">Results</h4>
                      <ul className="space-y-2">
                        {study.results.map((result, resultIndex) => (
                          <li key={resultIndex} className="flex items-start space-x-2">
                            <Star className="h-4 w-4 text-brand-primary flex-shrink-0 mt-1 fill-brand-primary" />
                            <span className="text-sm text-muted-foreground">{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials Placeholder */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Video Testimonials</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See and hear from our clients directly
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {[1, 2, 3].map((_, index) => (
              <Card key={index} className="overflow-hidden border-2">
                <div className="aspect-video bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 rounded-full bg-brand-primary/20 flex items-center justify-center mx-auto">
                      <Quote className="h-8 w-8 text-brand-primary" />
                    </div>
                    <p className="text-sm text-muted-foreground px-4">Video testimonial coming soon</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
