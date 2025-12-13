import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ThemeToggle } from '@/components/ThemeToggle';
import { motion } from 'framer-motion';
import { ArrowRight, ScanLine, Edit3, Share2 } from 'lucide-react';
const features = [
  {
    icon: <ScanLine className="h-8 w-8 text-brand-950" />,
    title: 'Instant Digitization',
    description: 'Snap a photo of any recipe card, and our AI-powered OCR will transcribe it into editable text in seconds.',
  },
  {
    icon: <Edit3 className="h-8 w-8 text-brand-950" />,
    title: 'Intelligent Editing',
    description: 'Easily correct, format, and enhance your recipes with our smart editor that understands ingredients, units, and steps.',
  },
  {
    icon: <Share2 className="h-8 w-8 text-brand-950" />,
    title: 'Beautiful & Shareable',
    description: 'Generate stunning, printable recipe cards to save, share with family, or build your personal digital cookbook.',
  },
];
export function HomePage() {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-foreground">
      <ThemeToggle className="fixed top-4 right-4" />
      <main>
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 lg:py-40 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-100/50 to-stone-50 dark:from-brand-950/20 dark:to-stone-950 opacity-50"></div>
          <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-serif font-extrabold tracking-tight text-balance">
                Give Your Family Recipes a <span className="text-gradient">Digital</span> Life
              </h1>
              <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                Chef's Scribe transforms your cherished handwritten and printed recipe cards into beautiful, structured digital formats. Preserve your culinary heritage, forever.
              </p>
              <div className="mt-10 flex justify-center">
                <Button asChild size="lg" className="btn-gradient text-lg px-8 py-6 shadow-lg shadow-brand-900/20 hover:shadow-brand-900/40">
                  <Link to="/studio">
                    Start Digitizing Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
        {/* Features Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-serif font-bold">How It Works</h2>
              <p className="mt-4 text-lg text-muted-foreground">From paper to pantry in three simple steps.</p>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <CardHeader>
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-950/30">
                        {feature.icon}
                      </div>
                      <CardTitle className="mt-4">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="py-8 bg-stone-100 dark:bg-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>Built with ���️ at Cloudflare</p>
        </div>
      </footer>
    </div>
  );
}