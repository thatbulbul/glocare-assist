import { Card, CardContent } from '@/components/ui/card';
import { Globe, Users, Target, Award, TrendingUp, Heart } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for excellence in every task, delivering quality that exceeds expectations.',
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'Trust and transparency are at the core of everything we do.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We work as an extension of your team, fostering strong partnerships.',
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'We embrace new technologies and methods to deliver cutting-edge solutions.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-brand-primary/5 via-background to-brand-secondary/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              About <span className="text-brand-primary">Glocare Assist</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Your trusted partner in virtual assistance and business growth since our inception
            </p>
          </div>
        </div>
      </section>

      {/* Company Background */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Story</h2>
              <p className="text-lg text-muted-foreground">
                Glocare Assist was founded with a simple yet powerful vision: to help businesses worldwide access
                top-tier virtual assistance services that drive growth and efficiency.
              </p>
              <p className="text-lg text-muted-foreground">
                What started as a small team of dedicated professionals has grown into a global network of over 500
                skilled virtual assistants, serving clients across multiple industries and continents.
              </p>
              <p className="text-lg text-muted-foreground">
                Today, we're proud to be a leading provider of virtual assistant services, helping businesses of all
                sizes scale their operations, reduce costs, and focus on what matters most—growing their business.
              </p>
            </div>
            <div className="relative">
              <img
                src="/office.png"
                alt="Our office"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Global Expertise */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="order-2 lg:order-1 relative">
              <img
                src="/global.png"
                alt="Global team"
                // className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <div className="flex items-center space-x-3">
                <Globe className="h-10 w-10 text-brand-primary" />
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Global Expertise</h2>
              </div>
              <p className="text-lg text-muted-foreground">
                Our team spans multiple time zones, ensuring 24/7 coverage for your business needs. We carefully vet
                and train each virtual assistant to meet the highest standards of professionalism and expertise.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-brand-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Virtual Assistants</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-brand-primary">50+</div>
                  <div className="text-sm text-muted-foreground">Countries Served</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-brand-primary">98%</div>
                  <div className="text-sm text-muted-foreground">Client Satisfaction</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-brand-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">Support Available</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="border-2 border-brand-primary/20">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-center space-x-3">
                  <Target className="h-10 w-10 text-brand-primary" />
                  <h3 className="text-2xl font-bold">Our Mission</h3>
                </div>
                <p className="text-lg text-muted-foreground">
                  To empower businesses worldwide with exceptional virtual assistance services that drive efficiency,
                  reduce costs, and enable sustainable growth. We're committed to being more than just a service
                  provider—we're your strategic partner in success.
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 border-brand-secondary/20">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-center space-x-3">
                  <Award className="h-10 w-10 text-brand-secondary" />
                  <h3 className="text-2xl font-bold">Our Vision</h3>
                </div>
                <p className="text-lg text-muted-foreground">
                  To be the world's most trusted virtual assistance provider, recognized for our commitment to
                  excellence, innovation, and client success. We envision a future where every business, regardless of
                  size, has access to world-class virtual assistance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-brand-primary/5 to-brand-secondary/5">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Card key={index} className="border-2 hover:border-brand-primary/50 transition-all">
                <CardContent className="p-6 space-y-4 text-center">
                  <div className="flex justify-center">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary/10">
                      <value.icon className="h-8 w-8 text-brand-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Approach */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Team Approach</h2>
              <p className="text-lg text-muted-foreground">
                We don't just provide virtual assistants—we build dedicated teams that integrate seamlessly with your
                business
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardContent className="p-6 space-y-3">
                  <div className="text-3xl font-bold text-brand-primary">01</div>
                  <h3 className="text-xl font-semibold">Careful Selection</h3>
                  <p className="text-muted-foreground">
                    We rigorously vet every virtual assistant, ensuring they have the skills, experience, and
                    professionalism your business deserves.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 space-y-3">
                  <div className="text-3xl font-bold text-brand-primary">02</div>
                  <h3 className="text-xl font-semibold">Ongoing Training</h3>
                  <p className="text-muted-foreground">
                    Continuous professional development ensures our team stays ahead of industry trends and best
                    practices.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 space-y-3">
                  <div className="text-3xl font-bold text-brand-primary">03</div>
                  <h3 className="text-xl font-semibold">Dedicated Support</h3>
                  <p className="text-muted-foreground">
                    Your success is our priority. We provide ongoing support and management to ensure optimal
                    performance.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
