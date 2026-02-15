import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import { Users, Target, TrendingUp, MessageSquare, FileCheck, Rocket, ArrowRight } from 'lucide-react';

export default function HowItWorksPage() {
  const navigate = useNavigate();

  const steps = [
    {
      number: '01',
      title: 'Initial Consultation',
      description: 'We start with a free consultation to understand your business needs, goals, and challenges.',
      icon: MessageSquare,
      details: [
        'Discuss your specific requirements',
        'Identify the right skill sets needed',
        'Determine the scope of work',
        'Establish timeline and budget',
      ],
    },
    {
      number: '02',
      title: 'Perfect Match',
      description: 'We carefully select and match you with virtual assistants who have the exact skills you need.',
      icon: Users,
      details: [
        'Review curated VA profiles',
        'Interview potential candidates',
        'Verify skills and experience',
        'Ensure cultural fit',
      ],
    },
    {
      number: '03',
      title: 'Seamless Onboarding',
      description: 'Quick and efficient onboarding process to get your virtual assistant up to speed.',
      icon: Target,
      details: [
        'Comprehensive orientation',
        'Tool and system training',
        'Process documentation',
        'Clear communication channels',
      ],
    },
    {
      number: '04',
      title: 'Quality Assurance',
      description: 'Ongoing monitoring and support to ensure consistent, high-quality performance.',
      icon: FileCheck,
      details: [
        'Regular performance reviews',
        'Quality checks and feedback',
        'Continuous improvement',
        'Dedicated account manager',
      ],
    },
    {
      number: '05',
      title: 'Scale & Grow',
      description: 'Easily scale your virtual team as your business grows and needs evolve.',
      icon: TrendingUp,
      details: [
        'Add team members seamlessly',
        'Expand service offerings',
        'Adjust hours and capacity',
        'Long-term partnership',
      ],
    },
    {
      number: '06',
      title: 'Continuous Support',
      description: 'We provide ongoing support to ensure your success and satisfaction.',
      icon: Rocket,
      details: [
        '24/7 support availability',
        'Regular check-ins',
        'Performance optimization',
        'Strategic guidance',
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
              How It <span className="text-brand-primary">Works</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              A simple, proven process to get you started with world-class virtual assistance
            </p>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="space-y-16">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className={`grid gap-12 lg:grid-cols-2 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="flex items-center space-x-4">
                      <span className="text-6xl font-bold text-brand-primary/20">{step.number}</span>
                      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary/10">
                        <step.icon className="h-8 w-8 text-brand-primary" />
                      </div>
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{step.title}</h2>
                    <p className="text-lg text-muted-foreground">{step.description}</p>
                    <ul className="space-y-3">
                      {step.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-center space-x-3">
                          <ArrowRight className="h-5 w-5 text-brand-primary flex-shrink-0" />
                          <span className="text-muted-foreground">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <Card className="border-2 border-brand-primary/20 bg-gradient-to-br from-brand-primary/5 to-brand-secondary/5">
                      <CardContent className="p-12 flex items-center justify-center">
                        <step.icon className="h-48 w-48 text-brand-primary/20" />
                      </CardContent>
                    </Card>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex justify-center my-8">
                    <div className="w-px h-16 bg-gradient-to-b from-brand-primary/50 to-transparent" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Summary */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Quick Timeline</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From first contact to fully operational virtual assistant
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto">
            <Card className="border-2">
              <CardContent className="p-8 text-center space-y-4">
                <div className="text-4xl font-bold text-brand-primary">Day 1-2</div>
                <h3 className="text-xl font-semibold">Consultation & Matching</h3>
                <p className="text-muted-foreground">
                  We understand your needs and find the perfect match
                </p>
              </CardContent>
            </Card>
            <Card className="border-2">
              <CardContent className="p-8 text-center space-y-4">
                <div className="text-4xl font-bold text-brand-primary">Day 3-5</div>
                <h3 className="text-xl font-semibold">Onboarding</h3>
                <p className="text-muted-foreground">
                  Quick setup and training to get started
                </p>
              </CardContent>
            </Card>
            <Card className="border-2">
              <CardContent className="p-8 text-center space-y-4">
                <div className="text-4xl font-bold text-brand-primary">Day 6+</div>
                <h3 className="text-xl font-semibold">Full Operation</h3>
                <p className="text-muted-foreground">
                  Your VA is fully integrated and productive
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-brand-primary text-white">
        <div className="container text-center space-y-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Ready to Get Started?
          </h2>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Let's begin your journey to greater efficiency and growth
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-brand-primary hover:bg-gray-100"
            onClick={() => navigate({ to: '/contact' })}
          >
            Start Your Free Consultation
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
