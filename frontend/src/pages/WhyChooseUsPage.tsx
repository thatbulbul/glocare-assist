import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import {
  Zap,
  TrendingUp,
  Award,
  Globe,
  Shield,
  Clock,
  DollarSign,
  Users,
  Target,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

export default function WhyChooseUsPage() {
  const navigate = useNavigate();

  const mainReasons = [
    {
      icon: Zap,
      title: 'Efficiency',
      description: 'Streamline your operations and boost productivity with expert virtual assistants.',
      details: [
        'Reduce time spent on administrative tasks',
        'Focus on core business activities',
        'Faster turnaround times',
        'Optimized workflows and processes',
      ],
    },
    {
      icon: TrendingUp,
      title: 'Scalability',
      description: 'Grow your team seamlessly as your business expands without the overhead.',
      details: [
        'Add team members quickly',
        'Scale up or down as needed',
        'No long-term commitments',
        'Flexible engagement models',
      ],
    },
    {
      icon: Award,
      title: 'Expertise',
      description: 'Access highly skilled professionals with proven track records in their fields.',
      details: [
        'Rigorously vetted talent',
        'Specialized skill sets',
        'Continuous training programs',
        'Industry-specific experience',
      ],
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Benefit from 24/7 coverage with virtual assistants across multiple time zones.',
      details: [
        'Round-the-clock availability',
        'Multilingual support',
        'Cultural diversity',
        'International market expertise',
      ],
    },
  ];

  const additionalBenefits = [
    {
      icon: DollarSign,
      title: 'Cost-Effective',
      description: 'Save up to 70% compared to hiring full-time employees',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security and data protection',
    },
    {
      icon: Clock,
      title: 'Quick Start',
      description: 'Get started in as little as 48 hours',
    },
    {
      icon: Users,
      title: 'Dedicated Support',
      description: 'Personal account manager for your success',
    },
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'Focus on measurable outcomes and KPIs',
    },
    {
      icon: CheckCircle2,
      title: 'Quality Guaranteed',
      description: '98% client satisfaction rate',
    },
  ];

  const comparisonPoints = [
    {
      feature: 'Cost Savings',
      us: 'Up to 70% reduction',
      traditional: 'Full salary + benefits',
    },
    {
      feature: 'Hiring Time',
      us: '2-5 days',
      traditional: '4-8 weeks',
    },
    {
      feature: 'Scalability',
      us: 'Instant scaling',
      traditional: 'Lengthy hiring process',
    },
    {
      feature: 'Commitment',
      us: 'Flexible terms',
      traditional: 'Long-term contracts',
    },
    {
      feature: 'Overhead',
      us: 'None',
      traditional: 'Office space, equipment, etc.',
    },
    {
      feature: 'Availability',
      us: '24/7 coverage',
      traditional: 'Limited to office hours',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-brand-primary/5 via-background to-brand-secondary/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Why Choose <span className="text-brand-primary">Glocare Assist</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              The smart choice for businesses that want to grow efficiently and effectively
            </p>
          </div>
        </div>
      </section>

      {/* Main Reasons */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid gap-12 md:grid-cols-2">
            {mainReasons.map((reason, index) => (
              <Card key={index} className="border-2 hover:border-brand-primary/50 transition-all">
                <CardContent className="p-8 space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary/10">
                      <reason.icon className="h-8 w-8 text-brand-primary" />
                    </div>
                    <h3 className="text-2xl font-bold">{reason.title}</h3>
                  </div>
                  <p className="text-lg text-muted-foreground">{reason.description}</p>
                  <ul className="space-y-3">
                    {reason.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start space-x-3">
                        <CheckCircle2 className="h-5 w-5 text-brand-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Benefits */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Additional Benefits</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Even more reasons to partner with Glocare Assist
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {additionalBenefits.map((benefit, index) => (
              <Card key={index} className="border-2 hover:shadow-lg transition-all">
                <CardContent className="p-6 space-y-4 text-center">
                  <div className="flex justify-center">
                    <div className="flex items-center justify-center w-14 h-14 rounded-full bg-brand-primary/10">
                      <benefit.icon className="h-7 w-7 text-brand-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Glocare Assist vs Traditional Hiring</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how we compare to traditional employment
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <Card className="border-2">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2">
                        <th className="p-6 text-left font-semibold">Feature</th>
                        <th className="p-6 text-left font-semibold text-brand-primary">Glocare Assist</th>
                        <th className="p-6 text-left font-semibold text-muted-foreground">Traditional Hiring</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonPoints.map((point, index) => (
                        <tr key={index} className="border-b last:border-b-0">
                          <td className="p-6 font-medium">{point.feature}</td>
                          <td className="p-6 text-brand-primary font-semibold">{point.us}</td>
                          <td className="p-6 text-muted-foreground">{point.traditional}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonial Highlight */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-brand-primary/5 to-brand-secondary/5">
        <div className="container">
          <Card className="border-2 border-brand-primary/20 max-w-4xl mx-auto">
            <CardContent className="p-12 text-center space-y-6">
              <div className="flex justify-center">
                <Award className="h-16 w-16 text-brand-primary" />
              </div>
              <blockquote className="text-2xl font-medium italic">
                "Switching to Glocare Assist was the best decision we made. We've reduced costs by 65% while
                actually improving the quality of our operations."
              </blockquote>
              <div className="pt-4">
                <p className="font-semibold text-lg">Michael Chen</p>
                <p className="text-muted-foreground">Operations Director, E-Shop Global</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-brand-primary text-white">
        <div className="container text-center space-y-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Experience the Glocare Assist Difference
          </h2>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Join hundreds of satisfied clients who have transformed their businesses with our services
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-brand-primary hover:bg-gray-100"
              onClick={() => navigate({ to: '/contact' })}
            >
              Get Started Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              onClick={() => navigate({ to: '/testimonials' })}
            >
              Read Success Stories
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
