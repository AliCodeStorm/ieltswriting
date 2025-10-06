import Link from 'next/link';
import { ArrowRight, BookOpenCheck, NotebookPen, Pencil, ScanSearch } from 'lucide-react';
import { DashboardLayout } from '@/components/dashbord-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const features = [
  {
    title: 'Task 1 Practice',
    description: 'Analyze IELTS Task 1 prompts from an image and get a model answer with detailed feedback.',
    href: '/task-1',
    icon: <BookOpenCheck className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Task 2 Practice',
    description: 'Generate IELTS Task 2 prompts by topic and receive a model answer with a full analysis.',
    href: '/task-2',
    icon: <Pencil className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Error Checker',
    description: 'Paste your essay to get it checked for common errors made by Pakistani candidates.',
    href: '/error-checker',
    icon: <ScanSearch className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Writing Course',
    description: 'Master Task 1 and Task 2 with our expert strategies, templates, and examples.',
    href: '/ielts-writing-course',
    icon: <NotebookPen className="h-8 w-8 text-primary" />,
  }
];

export default function Home() {
  return (
    <DashboardLayout>
      <div className="flex-1 space-y-8 p-4 sm:p-8 pt-6">
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Welcome to IELTS Ace</h1>
          <p className="text-muted-foreground">Your personal AI-powered IELTS writing coach.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center gap-4">
                {feature.icon}
                <div className="flex-1">
                  <CardTitle>{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href={feature.href}>
                    <>
                      Get Started <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
