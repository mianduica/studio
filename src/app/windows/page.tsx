import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { windowsVersions } from './data';
import { Badge } from '@/components/ui/badge';

export default function WindowsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <section className="py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                History of Windows
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                An overview of the most iconic versions of the Microsoft Windows operating system.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {windowsVersions.map((version) => (
                <Card key={version.name} className="flex flex-col overflow-hidden rounded-xl shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                  {version.image && (
                    <div className="aspect-video overflow-hidden">
                       <Image
                        src={version.image.imageUrl}
                        alt={`Image of ${version.name}`}
                        width={600}
                        height={400}
                        className="h-full w-full object-cover"
                        data-ai-hint={version.image.imageHint}
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {version.name}
                      <Badge variant="secondary">{version.releaseYear}</Badge>
                    </CardTitle>
                    <CardDescription>Version: {version.version}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-muted-foreground">{version.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
