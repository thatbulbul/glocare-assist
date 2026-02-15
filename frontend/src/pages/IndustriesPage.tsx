import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export default function IndustriesPage() {
  const industries = [
    {
      name: 'Startups',
      image: '/Startup.png',
      description:
        'Empower your startup with flexible, cost-effective virtual assistance that scales with your growth.',
      benefits: [
        'Reduce overhead costs significantly',
        'Access to diverse skill sets',
        'Scale quickly without hiring delays',
        'Focus on product development',
        'Flexible engagement models',
      ],
    },
    {
      name: 'Small & Medium Enterprises (SMEs)',
      image: '/enterprise.png',
      description:
        'Optimize operations and compete with larger companies through strategic virtual assistance.',
      benefits: [
        'Improve operational efficiency',
        'Professional support without full-time costs',
        'Expand capabilities rapidly',
        'Better work-life balance for owners',
        'Access to enterprise-level expertise',
      ],
    },
    {
      name: 'Enterprises',
      image: '/assets/generated/enterprise-industry.jpg',
      description:
        'Enhance productivity across departments with dedicated virtual assistant teams.',
      benefits: [
        'Streamline complex operations',
        'Support for multiple departments',
        'Consistent quality at scale',
        'Global coverage and support',
        'Cost optimization strategies',
      ],
    },
    {
      name: 'E-commerce',
      image: '/ecommerce.png',
      description:
        'Boost your online store performance with specialized e-commerce virtual assistants.',
      benefits: [
        'Product listing and optimization',
        'Customer service excellence',
        'Order processing and fulfillment',
        'Inventory management',
        'Marketing and promotions support',
      ],
    },
    {
      name: 'Real Estate',
      image: '/real-esate.png',
      description:
        'Free up time to close more deals with virtual assistants who understand real estate.',
      benefits: [
        'Lead generation and qualification',
        'Transaction coordination',
        'Marketing and social media',
        'Database management',
        'Client communication',
      ],
    },
    {
      name: 'Technology Companies',
      image: '/assets/generated/startup-industry.jpg',
      description:
        'Support your tech team with specialized virtual assistants for development and operations.',
      benefits: [
        'Project coordination support',
        'QA and testing assistance',
        'Documentation management',
        'Customer onboarding',
        'Technical support coordination',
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
              Industries We <span className="text-brand-primary">Serve</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Trusted by businesses across diverse sectors worldwide
            </p>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="space-y-20">
            {industries.map((industry, index) => (
              <div
                key={index}
                className={`grid gap-12 lg:grid-cols-2 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{industry.name}</h2>
                  <p className="text-lg text-muted-foreground">{industry.description}</p>
                  <div className="space-y-3">
                    {industry.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-start space-x-3">
                        <CheckCircle2 className="h-6 w-6 text-brand-primary flex-shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">{benefit}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <Card className="overflow-hidden border-2 hover:border-brand-primary/50 transition-all">
                    <img
                      src={industry.image}
                      alt={industry.name}
                      className="w-full h-[400px] object-cover"
                    />
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-brand-primary/5 to-brand-secondary/5">
        <div className="container">
          <Card className="border-2 border-brand-primary/20">
            <CardContent className="p-12 text-center space-y-6">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Don't See Your Industry?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We work with businesses across all sectors. Contact us to discuss how we can support your
                specific industry needs.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
