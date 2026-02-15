import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, UserCheck, Megaphone, Headphones, Monitor, Palette, Code } from 'lucide-react';

export default function ServicesPage() {
  const navigate = useNavigate();

  const services = [
    {
      id: 'virtual-assistant',
      icon: UserCheck,
      title: 'Virtual Assistant Services',
      description:
        'Comprehensive administrative support to streamline your daily operations and boost productivity.',
      features: [
        'Administrative Support',
        'Email & Calendar Management',
        'Data Entry & Organization',
        'Research & Analysis',
        'CRM Management',
        'Document Preparation',
      ],
    },
    {
      id: 'digital-marketing',
      icon: Megaphone,
      title: 'Digital Marketing Services',
      description: 'Strategic digital marketing solutions to grow your online presence and drive results.',
      features: [
        'Search Engine Optimization (SEO)',
        'Social Media Marketing',
        'Content Marketing',
        'Lead Generation',
        'Email Marketing Campaigns',
        'Analytics & Reporting',
      ],
    },
    {
      id: 'customer-support',
      icon: Headphones,
      title: 'Customer Support Services',
      description: 'Professional customer support that enhances satisfaction and builds loyalty.',
      features: [
        'Live Chat Support',
        'Email Support',
        'Phone Support',
        'CRM Handling',
        '24/7 Availability',
        'Multilingual Support',
      ],
    },
    {
      id: 'website-revamp',
      icon: Monitor,
      title: 'Website Revamp & Optimization',
      description: 'Transform your website into a powerful business tool with our expert development services.',
      features: [
        'WordPress Development',
        'Shopify Store Setup',
        'Webflow Design',
        'UX/UI Optimization',
        'Performance Enhancement',
        'SEO Optimization',
      ],
    },
    {
      id: 'creative-services',
      icon: Palette,
      title: 'Creative Services',
      description: 'Bring your brand to life with stunning visuals and compelling content.',
      features: [
        'Graphic Design',
        'Brand Identity',
        'Video Production',
        'Content Creation',
        'Social Media Graphics',
        'Marketing Materials',
      ],
    },
    {
      id: 'software-development',
      icon: Code,
      title: 'Software & App Development Support',
      description: 'Expert support for your software projects from concept to launch.',
      features: [
        'UI/UX Design Assistance',
        'Quality Assurance Testing',
        'Project Coordination',
        'Documentation',
        'Bug Tracking',
        'Release Management',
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
              Our <span className="text-brand-primary">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Comprehensive virtual assistant and business services designed to help your business thrive
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Card
                key={service.id}
                className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-brand-primary/50"
                onClick={() => navigate({ to: `/services/${service.id}` })}
              >
                <CardContent className="p-8 space-y-6">
                  <div className="flex items-center justify-center w-20 h-20 rounded-xl bg-blue-600/10">
                    <service.icon className="w-10 h-10 text-blue-600" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-semibold group-hover:text-brand-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                  <ul className="space-y-2">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-muted-foreground">
                        <ArrowRight className="h-4 w-4 mr-2 text-brand-primary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full bg-brand-primary hover:bg-brand-primary-dark"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate({ to: `/services/${service.id}` });
                    }}
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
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
            Ready to Get Started?
          </h2>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Let's discuss how our services can help your business grow
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-brand-primary hover:bg-gray-100"
            onClick={() => navigate({ to: '/contact' })}
          >
            Contact Us Today
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
