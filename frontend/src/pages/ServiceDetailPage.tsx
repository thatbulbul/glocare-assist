import { useParams, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle2, ArrowLeft } from 'lucide-react';

export default function ServiceDetailPage() {
  const { serviceId } = useParams({ from: '/services/$serviceId' });
  const navigate = useNavigate();

  const serviceDetails: Record<string, any> = {
    'virtual-assistant': {
      title: 'Virtual Assistant Services',
      subtitle: 'Professional administrative support to streamline your business operations',
      icon: '/assets/generated/admin-icon-transparent.png',
      description:
        'Our virtual assistants are highly skilled professionals who can handle a wide range of administrative tasks, allowing you to focus on growing your business. From managing your inbox to coordinating schedules, we provide comprehensive support tailored to your needs.',
      benefits: [
        'Reduce operational costs by up to 70%',
        'Access to skilled professionals without hiring overhead',
        'Flexible scaling as your business grows',
        'Improved productivity and efficiency',
        'Focus on core business activities',
        '24/7 availability across time zones',
      ],
      services: [
        {
          name: 'Administrative Support',
          description: 'Handle day-to-day administrative tasks efficiently',
        },
        {
          name: 'Email & Calendar Management',
          description: 'Keep your communications organized and schedule optimized',
        },
        {
          name: 'Data Entry & Organization',
          description: 'Accurate data management and organization',
        },
        {
          name: 'Research & Analysis',
          description: 'Comprehensive research and insightful analysis',
        },
        {
          name: 'CRM Management',
          description: 'Maintain and optimize your customer relationships',
        },
        {
          name: 'Document Preparation',
          description: 'Professional document creation and formatting',
        },
      ],
    },
    'digital-marketing': {
      title: 'Digital Marketing Services',
      subtitle: 'Strategic marketing solutions to grow your online presence',
      icon: '/assets/generated/marketing-icon-transparent.png',
      description:
        'Our digital marketing experts help you reach your target audience, increase brand visibility, and drive conversions. We combine data-driven strategies with creative execution to deliver measurable results.',
      benefits: [
        'Increase online visibility and brand awareness',
        'Generate qualified leads consistently',
        'Improve ROI on marketing spend',
        'Stay ahead of competitors',
        'Build engaged online communities',
        'Data-driven decision making',
      ],
      services: [
        {
          name: 'Search Engine Optimization (SEO)',
          description: 'Improve your search rankings and organic traffic',
        },
        {
          name: 'Social Media Marketing',
          description: 'Engage your audience across all platforms',
        },
        {
          name: 'Content Marketing',
          description: 'Create compelling content that converts',
        },
        {
          name: 'Lead Generation',
          description: 'Attract and convert qualified prospects',
        },
        {
          name: 'Email Marketing',
          description: 'Nurture relationships through targeted campaigns',
        },
        {
          name: 'Analytics & Reporting',
          description: 'Track performance and optimize strategies',
        },
      ],
    },
    'customer-support': {
      title: 'Customer Support Services',
      subtitle: 'Exceptional support that builds customer loyalty',
      icon: '/assets/generated/support-icon-transparent.png',
      description:
        'Deliver outstanding customer experiences with our professional support team. We provide multi-channel support that ensures your customers receive timely, helpful assistance whenever they need it.',
      benefits: [
        'Improve customer satisfaction scores',
        'Reduce response times significantly',
        'Scale support without hiring overhead',
        'Provide 24/7 customer coverage',
        'Handle peak volumes efficiently',
        'Multilingual support capabilities',
      ],
      services: [
        {
          name: 'Live Chat Support',
          description: 'Real-time assistance for your customers',
        },
        {
          name: 'Email Support',
          description: 'Professional email response management',
        },
        {
          name: 'Phone Support',
          description: 'Friendly and efficient phone assistance',
        },
        {
          name: 'CRM Handling',
          description: 'Comprehensive customer data management',
        },
        {
          name: '24/7 Availability',
          description: 'Round-the-clock support coverage',
        },
        {
          name: 'Multilingual Support',
          description: 'Serve customers in their preferred language',
        },
      ],
    },
    'website-revamp': {
      title: 'Website Revamp & Optimization',
      subtitle: 'Transform your website into a powerful business asset',
      icon: '/assets/generated/web-dev-icon-transparent.png',
      description:
        'Our web development team specializes in creating and optimizing websites that not only look great but also drive results. From e-commerce platforms to corporate websites, we deliver solutions that work.',
      benefits: [
        'Increase conversion rates',
        'Improve user experience',
        'Boost search engine rankings',
        'Faster page load times',
        'Mobile-responsive design',
        'Enhanced security and reliability',
      ],
      services: [
        {
          name: 'WordPress Development',
          description: 'Custom WordPress sites and plugins',
        },
        {
          name: 'Shopify Store Setup',
          description: 'Complete e-commerce solutions',
        },
        {
          name: 'Webflow Design',
          description: 'Modern, responsive Webflow sites',
        },
        {
          name: 'UX/UI Optimization',
          description: 'User-centered design improvements',
        },
        {
          name: 'Performance Enhancement',
          description: 'Speed and efficiency optimization',
        },
        {
          name: 'SEO Optimization',
          description: 'Technical SEO and on-page optimization',
        },
      ],
    },
    'creative-services': {
      title: 'Creative Services',
      subtitle: 'Bring your brand vision to life',
      icon: '/assets/generated/creative-icon-transparent.png',
      description:
        'Our creative team combines artistic talent with strategic thinking to deliver visuals and content that resonate with your audience. From brand identity to marketing materials, we create designs that make an impact.',
      benefits: [
        'Stand out from competitors',
        'Build strong brand recognition',
        'Increase engagement rates',
        'Professional, polished materials',
        'Consistent brand messaging',
        'Cost-effective creative solutions',
      ],
      services: [
        {
          name: 'Graphic Design',
          description: 'Eye-catching designs for all media',
        },
        {
          name: 'Brand Identity',
          description: 'Complete brand development and guidelines',
        },
        {
          name: 'Video Production',
          description: 'Engaging video content creation',
        },
        {
          name: 'Content Creation',
          description: 'Compelling written and visual content',
        },
        {
          name: 'Social Media Graphics',
          description: 'Platform-optimized visual content',
        },
        {
          name: 'Marketing Materials',
          description: 'Brochures, flyers, and promotional items',
        },
      ],
    },
    'software-development': {
      title: 'Software & App Development Support',
      subtitle: 'Expert support for your development projects',
      icon: '/assets/generated/software-icon-transparent.png',
      description:
        'Our technical support team helps you deliver quality software products on time and within budget. From UI/UX design to QA testing, we provide the expertise you need at every stage of development.',
      benefits: [
        'Faster time to market',
        'Improved product quality',
        'Reduced development costs',
        'Access to specialized skills',
        'Better project coordination',
        'Comprehensive documentation',
      ],
      services: [
        {
          name: 'UI/UX Design Assistance',
          description: 'User-centered design support',
        },
        {
          name: 'Quality Assurance Testing',
          description: 'Comprehensive testing and bug detection',
        },
        {
          name: 'Project Coordination',
          description: 'Efficient project management support',
        },
        {
          name: 'Documentation',
          description: 'Clear, comprehensive technical documentation',
        },
        {
          name: 'Bug Tracking',
          description: 'Systematic issue identification and tracking',
        },
        {
          name: 'Release Management',
          description: 'Smooth deployment and release processes',
        },
      ],
    },
  };

  const service = serviceDetails[serviceId];

  if (!service) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Service Not Found</h1>
        <Button onClick={() => navigate({ to: '/services' })}>Back to Services</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-brand-primary/5 via-background to-brand-secondary/5">
        <div className="container">
          <Button
            variant="ghost"
            className="mb-8"
            onClick={() => navigate({ to: '/services' })}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Services
          </Button>
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="space-y-6">
              <Badge className="bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20 border-brand-primary/20">
                Professional Service
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                {service.title}
              </h1>
              <p className="text-xl text-muted-foreground">{service.subtitle}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-brand-primary hover:bg-brand-primary-dark"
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
                  Request a Quote
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="w-64 h-64 rounded-full bg-brand-primary/10 flex items-center justify-center">
                <img src={service.icon} alt={service.title} className="w-40 h-40" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Overview</h2>
            <p className="text-lg text-muted-foreground">{service.description}</p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Key Benefits</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Why businesses choose our {service.title.toLowerCase()}
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {service.benefits.map((benefit: string, index: number) => (
              <Card key={index} className="border-2">
                <CardContent className="p-6 flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-brand-primary flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">{benefit}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Included */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What's Included</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive services tailored to your needs
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {service.services.map((item: any, index: number) => (
              <Card key={index} className="hover:shadow-lg transition-all border-2 hover:border-brand-primary/50">
                <CardContent className="p-6 space-y-3">
                  <h3 className="text-xl font-semibold">{item.name}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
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
            Let's discuss how our {service.title.toLowerCase()} can help you achieve your goals
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-brand-primary hover:bg-gray-100"
              onClick={() => navigate({ to: '/contact' })}
            >
              Contact Us Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              onClick={() => navigate({ to: '/how-it-works' })}
            >
              See How It Works
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
