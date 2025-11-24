import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Server, HardDrive, Container, Shield, Zap, TrendingUp } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const products = [
  {
    icon: <Server className="h-10 w-10 text-primary" />,
    title: 'Virtual Servers',
    description: 'High-performance virtual machines with scalable CPU, RAM, and storage. Perfect for demanding enterprise applications.',
    price: 'Starting at $50/mo',
  },
  {
    icon: <HardDrive className="h-10 w-10 text-primary" />,
    title: 'Cloud Storage',
    description: 'Secure, durable, and highly-scalable object storage for your data, backups, and archives. S3-compatible API.',
    price: 'Starting at $0.01/GB',
  },
  {
    icon: <Container className="h-10 w-10 text-primary" />,
    title: 'Managed Kubernetes',
    description: 'Deploy, manage, and scale containerized applications using Kubernetes without the operational overhead.',
    price: 'Starting at $100/mo',
  },
];

const testimonials = [
  {
    quote: "Altitude Cloud's infrastructure has been a game-changer for our scalability. Their support is second to none.",
    name: 'Jane Doe',
    title: 'CTO, QuantumLeap',
    logo: PlaceHolderImages.find(img => img.id === 'logo-a'),
  },
  {
    quote: 'Migrating to Altitude Cloud was seamless. We\'ve seen a 20% improvement in performance and significant cost savings.',
    name: 'John Smith',
    title: 'CEO, Apex Financial',
    logo: PlaceHolderImages.find(img => img.id === 'logo-b'),
  },
  {
    quote: 'The reliability and security Altitude provides are critical for our business. We trust them with our most sensitive data.',
    name: 'Sam Wilson',
    title: 'Head of Engineering, InnovateNow',
    logo: PlaceHolderImages.find(img => img.id === 'logo-c'),
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              Enterprise Cloud. Elevated.
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground md:text-xl">
              Altitude Cloud provides the secure, scalable, and reliable infrastructure your business needs to innovate and grow without limits.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg">Request a Consultation</Button>
              <Button size="lg" variant="outline" className="border-primary/50 text-primary hover:bg-primary/5 hover:text-primary">View Products</Button>
            </div>
            <div className="mt-16 grid grid-cols-1 gap-y-8 gap-x-6 sm:grid-cols-3 max-w-5xl mx-auto text-left">
              <div className="flex items-center gap-4 justify-center sm:justify-start">
                <Shield className="h-8 w-8 text-primary flex-shrink-0" />
                <div>
                  <p className="font-semibold">Unmatched Security</p>
                  <p className="text-sm text-muted-foreground">Enterprise-grade protection</p>
                </div>
              </div>
              <div className="flex items-center gap-4 justify-center sm:justify-start">
                <Zap className="h-8 w-8 text-primary flex-shrink-0" />
                <div>
                  <p className="font-semibold">Blazing Performance</p>
                  <p className="text-sm text-muted-foreground">Optimized for speed</p>
                </div>
              </div>
              <div className="flex items-center gap-4 justify-center sm:justify-start">
                 <TrendingUp className="h-8 w-8 text-primary flex-shrink-0" />
                 <div>
                   <p className="font-semibold">Scalability on Demand</p>
                   <p className="text-sm text-muted-foreground">Grow without limits</p>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="bg-white py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Our Top-Tier Products</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Solutions designed for performance, security, and scalability.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <Card key={product.title} className="flex flex-col rounded-xl shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                  <CardHeader className="items-start">
                    {product.icon}
                    <CardTitle className="pt-4">{product.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-muted-foreground">{product.description}</p>
                  </CardContent>
                  <CardFooter className="flex flex-col items-start bg-muted/50 p-6 rounded-b-xl mt-4">
                    <p className="font-semibold">{product.price}</p>
                    <Button variant="link" className="px-0 h-auto pt-1 text-primary">Learn more &rarr;</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Trusted by Industry Leaders</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Enterprises across the globe build on Altitude Cloud.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name} className="flex flex-col justify-between rounded-xl shadow-sm">
                  <CardContent className="pt-6">
                    <p className="text-lg italic">"{testimonial.quote}"</p>
                  </CardContent>
                  <CardFooter className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center bg-muted/50 rounded-b-xl">
                    {testimonial.logo && (
                      <Image
                        src={testimonial.logo.imageUrl}
                        alt={`${testimonial.name}'s company logo`}
                        width={120}
                        height={40}
                        className="h-8 w-auto object-contain flex-shrink-0"
                        data-ai-hint={testimonial.logo.imageHint}
                      />
                    )}
                    <div className="border-t sm:border-t-0 sm:border-l border-border pt-4 sm:pt-0 sm:pl-4">
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-white py-16 sm:py-24">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Ready to Elevate Your Infrastructure?</h2>
            <p className="mt-4 mx-auto max-w-2xl text-lg text-muted-foreground">
              Talk to one of our cloud experts to find the perfect solution for your business. No pressure, just possibilities.
            </p>
            <div className="mt-8">
              <Button size="lg">Request a Free Consultation</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
