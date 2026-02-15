import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  ArrowRight,
  Users,
  Globe,
  Clock,
  CheckCircle2,
  TrendingUp,
  Target,
  Award,
  UserCheck,
  Megaphone,
  Headphones,
  Monitor,
  Palette,
  Code,
} from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  const services = [
    {
      icon: UserCheck,
      title: 'Virtual Assistant Services',
      description: 'Administrative support, email/calendar management, data entry, and CRM management.',
      link: '/services/virtual-assistant',
    },
    {
      icon: Megaphone,
      title: 'Digital Marketing',
      description: 'SEO, social media marketing, content marketing, and lead generation.',
      link: '/services/digital-marketing',
    },
    {
      icon: Headphones,
      title: 'Customer Support',
      description: '24/7 chat, email, and phone support with CRM handling.',
      link: '/services/customer-support',
    },
    {
      icon: Monitor,
      title: 'Website Revamp',
      description: 'WordPress, Shopify, Webflow development with UX/UI optimization.',
      link: '/services/website-revamp',
    },
    {
      icon: Palette,
      title: 'Creative Services',
      description: 'Graphic design, branding, video, and content creation.',
      link: '/services/creative-services',
    },
    {
      icon: Code,
      title: 'Software Development Support',
      description: 'UI/UX assistance, QA testing, and project coordination.',
      link: '/services/software-development',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Hire',
      description: 'Tell us your needs and we match you with the perfect virtual assistant.',
      icon: Users,
    },
    {
      number: '02',
      title: 'Onboard',
      description: 'Quick and seamless onboarding process to get your VA up to speed.',
      icon: Target,
    },
    {
      number: '03',
      title: 'Scale',
      description: 'Grow your team as your business expands with our flexible solutions.',
      icon: TrendingUp,
    },
  ];

  const industries = [
    { name: 'Startups', image: '/Startup.png' },
    { name: 'Enterprises', image: 'enterprise.png' },
    { name: 'E-commerce', image: 'ecommerce.png' },
    { name: 'Real Estate', image: 'real-estate.png' },
  ];

  const testimonials = [
    {
      quote: 'Glocare Assist transformed our operations. Their VAs are professional, efficient, and truly understand our business needs.',
      author: 'Sana Khan',
      role: 'Manager',
    },
    {
      quote: 'The quality of service is exceptional. We scaled our customer support team in weeks, not months.',
      author: 'Rajan Gupta',
      role: 'CEO',
    },
    {
      quote: 'Best decision we made for our business. Cost-effective, reliable, and results-driven.',
      author: 'Vishal Sharma',
      role: 'Founder',
    },
  ];

  const trustBadges = [
    { icon: Users, value: '500+', label: 'Virtual Assistants' },
    { icon: Globe, value: 'Global', label: 'Client Reach' },
    { icon: Clock, value: '24/7', label: 'Support Available' },
    { icon: Award, value: '98%', label: 'Client Satisfaction' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-primary/5 via-background to-brand-secondary/5 py-20 md:py-32">
        <div className="container relative z-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-8">
              <Badge className="bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20 border-brand-primary/20">
                Global Virtual Assistant Services
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                Your Global Partner for{' '}
                <span className="text-brand-primary">Virtual Assistance</span> &{' '}
                <span className="text-brand-secondary">Business Growth</span>
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                Scale your business with expert virtual assistants. From administrative support to digital marketing,
                we provide the talent you need to succeed.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-brand-primary hover:bg-brand-primary-dark text-white"
                  onClick={() => navigate({ to: '/contact' })}
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-brand-primary text-brand-primary hover:bg-brand-primary/10"
                  onClick={() => navigate({ to: '/contact' })}
                >
                  Book a Free Consultation
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="\hero-section.png"
                alt="Global team collaboration"
                // className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 border-y bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {trustBadges.map((badge, index) => (
              <div key={index} className="flex flex-col items-center text-center space-y-2">
                <badge.icon className="h-8 w-8 text-brand-primary" />
                <div className="text-3xl font-bold text-brand-primary">{badge.value}</div>
                <div className="text-sm text-muted-foreground">{badge.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive virtual assistant and business services tailored to your needs
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-brand-primary/50"
                onClick={() => navigate({ to: service.link })}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-center w-16 h-16 rounded-lg bg-blue-600/10">
                    <service.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold group-hover:text-brand-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">{service.description}</p>
                  <div className="flex items-center text-brand-primary font-medium">
                    Learn more
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">How It Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to transform your business operations
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="h-full border-2 hover:border-brand-primary/50 transition-all">
                  <CardContent className="p-8 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-6xl font-bold text-brand-primary/20">{step.number}</span>
                      <step.icon className="h-12 w-12 text-brand-primary" />
                    </div>
                    <h3 className="text-2xl font-semibold">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-8 w-8 text-brand-primary/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button
              size="lg"
              className="bg-brand-primary hover:bg-brand-primary-dark"
              onClick={() => navigate({ to: '/how-it-works' })}
            >
              Learn More About Our Process
            </Button>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Industries We Serve</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Trusted by businesses across diverse sectors worldwide
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, index) => (
              <Card
                key={index}
                className="group overflow-hidden cursor-pointer hover:shadow-xl transition-all"
                onClick={() => navigate({ to: '/industries' })}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={industry.image}
                    alt={industry.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <h3 className="absolute bottom-4 left-4 text-2xl font-bold text-white">{industry.name}</h3>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-brand-primary/5 to-brand-secondary/5">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">What Our Clients Say</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real results from real businesses
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2">
                <CardContent className="p-8 space-y-4">
                  <div className="flex text-brand-primary">
                    {[...Array(5)].map((_, i) => (
                      <CheckCircle2 key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-lg italic">"{testimonial.quote}"</p>
                  <div className="pt-4 border-t">
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button
              size="lg"
              variant="outline"
              className="border-brand-primary text-brand-primary hover:bg-brand-primary/10"
              onClick={() => navigate({ to: '/testimonials' })}
            >
              Read More Success Stories
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-brand-primary text-white">
        <div className="container text-center space-y-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Join hundreds of businesses that trust Glocare Assist for their virtual assistant needs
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
              onClick={() => navigate({ to: '/services' })}
            >
              Explore Our Services
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
