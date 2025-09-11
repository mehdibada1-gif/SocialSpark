
import { Button } from '@/components/ui/button';
import { ArrowRight, Lightbulb, Users, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { LandingHeader } from '@/components/app-header';
import { AppFooter } from '@/components/app-footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-full bg-background">
      <LandingHeader />
      <main className="flex-1">
        <section className="w-full py-20 md:py-32 lg:py-40">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-6 text-center">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                  Ignite Your Social Venture
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  SocialSpark provides young social entrepreneurs with the
                  tools, resources, and community to turn their ideas into
                  impactful realities.
                </p>
              </div>
              <Button size="lg" asChild>
                <Link href="/dashboard">
                  Get Started
                  <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 bg-secondary">
            <div className="container px-4 md:px-6">
                 <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Everything You Need to Succeed</h2>
                    <p className="max-w-[700px] text-muted-foreground md:text-lg">
                        Our platform is designed to support you at every stage of your journey.
                    </p>
                </div>
                <div className="grid gap-8">
                    <Card>
                        <CardHeader className="flex flex-row items-center gap-4">
                            <Lightbulb className="w-10 h-10 text-primary" />
                            <CardTitle>AI-Powered Tools</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">
                                Refine your ideas and perfect your pitch with our intelligent AI assistants, trained to help social entrepreneurs succeed.
                            </p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader className="flex flex-row items-center gap-4">
                            <Users className="w-10 h-10 text-primary" />
                            <CardTitle>Expert Mentorship</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">
                               Connect with experienced professionals and social entrepreneurs who can provide guidance, support, and valuable industry insights.
                            </p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader className="flex flex-row items-center gap-4">
                            <MessageSquare className="w-10 h-10 text-primary" />
                            <CardTitle>Vibrant Community</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">
                               Join discussions, share your progress, and collaborate with a network of peers who share your passion for social change.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
        
        <section className="w-full py-20 md:py-32">
            <div className="container px-4 md:px-6 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                    Ready to Make an Impact?
                </h2>
                <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl mt-4 mb-8">
                    Join SocialSpark today and start building a better future. Your journey as a social entrepreneur begins now.
                </p>
                <Button size="lg" asChild>
                    <Link href="/signup">
                        Sign Up for Free
                        <ArrowRight className="ml-2" />
                    </Link>
                </Button>
            </div>
        </section>
        
        <section className="w-full py-12 border-t">
          <div className="container px-4 md:px-6">
            <div className="grid gap-8 md:grid-cols-2 md:gap-16 items-center">
              <div className="text-sm text-muted-foreground space-y-2">
                <p>
                  Funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or the European Education and Culture Executive Agency (EACEA). Neither the European Union nor EACEA can be held responsible for them.
                </p>
              </div>
              <div className="flex justify-center md:justify-end">
                <Image
                  src="https://dare4.masterpeace.org/wp-content/uploads/sites/19/2024/03/EN-Co-Funded-by-the-EU_PANTONE-1536x322.png"
                  alt="Co-Funded by the EU"
                  width={300}
                  height={63}
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </section>

      </main>
      <AppFooter />
    </div>
  );
}
