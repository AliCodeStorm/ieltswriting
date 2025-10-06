'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { generateTask2Action } from '@/lib/actions';
import type { Task2Result } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Loader2, CheckCircle, BarChart, List, Lightbulb, Pencil, AlertTriangle, Copy } from 'lucide-react';
import { Textarea } from './ui/textarea';

const formSchema = z.object({
  question: z.string().min(10, 'Please enter a valid question statement.'),
  userAnswer: z.string().optional(),
  targetBand: z.string(),
});

const bandScores = ['5.0', '5.5', '6.0', '6.5', '7.0', '7.5', '8.0', '8.5', '9.0'];

const ModelAnswer = ({ text }: { text: string }) => {
    const parts = text.split(/(Intro\+Thesis:|P1\+Example:|P2\+Example:|Conclusion:)/).filter(Boolean);
    const paragraphs = [];
    for (let i = 0; i < parts.length; i += 2) {
      if (parts[i] && parts[i+1]) {
        paragraphs.push(
          <p key={i}>
            <strong>{parts[i]}</strong>
            {parts[i + 1]}
          </p>
        );
      } else {
        paragraphs.push(<p key={i}>{parts[i]}</p>)
      }
    }
    return <div className="space-y-4">{paragraphs}</div>;
  };

export function Task2Generator() {
  const [result, setResult] = useState<Task2Result | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      question: '',
      userAnswer: '',
      targetBand: '7.0',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    const response = await generateTask2Action(values);
    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
      toast({
        title: 'Analysis Complete',
        description: 'Your Task 2 analysis is ready.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: response.error || 'An unknown error occurred.',
      });
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Task 2 Input</CardTitle>
            <CardDescription>Enter the question and optionally your answer.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="question"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Question Statement</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Paste the full Task 2 question here..."
                          className="min-h-[100px] resize-y"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="userAnswer"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Answer (Optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Paste your essay here for analysis. If you leave this empty, a model answer will be generated for you."
                          className="min-h-[200px] resize-y"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="targetBand"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Target Band</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a band score" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {bandScores.map((band) => (
                            <SelectItem key={band} value={band}>
                              {band}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    'Analyze Task 2'
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <div className="h-full animate-in fade-in-50 duration-500">
        {isLoading && (
          <Card className="flex h-full min-h-[500px] items-center justify-center">
            <div className="text-center">
              <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
              <p className="mt-4 text-lg font-medium">Analyzing your essay...</p>
              <p className="text-muted-foreground">This may take a moment.</p>
            </div>
          </Card>
        )}
        {result ? (
          <Card>
            <CardHeader>
              <CardTitle>Generated Task & Analysis</CardTitle>
              <CardDescription>{result.task_text}</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="model_answer" className="w-full">
                <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3">
                  <TabsTrigger value="model_answer">Model Answer</TabsTrigger>
                  <TabsTrigger value="analysis">Analysis</TabsTrigger>
                  <TabsTrigger value="resources">Resources</TabsTrigger>
                </TabsList>
                <TabsContent value="model_answer" className="mt-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg">Model Answer</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        navigator.clipboard.writeText(result.model_answer);
                        toast({ title: 'Copied!', description: 'Model answer copied to clipboard.' });
                      }}
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </Button>
                  </div>
                  <div className="prose prose-sm dark:prose-invert max-w-none p-4 bg-muted/50 rounded-md">
                     <ModelAnswer text={result.model_answer} />
                  </div>
                </TabsContent>
                <TabsContent value="analysis" className="mt-4 space-y-4">
                  <Accordion type="single" collapsible defaultValue="item-1">
                    <AccordionItem value="item-1">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <BarChart className="h-5 w-5" />
                          <span className="font-semibold">Band Score Analysis</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-4 pt-2">
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-bold text-primary">{result.band_estimate.toFixed(1)}</span>
                          <span className="text-muted-foreground">Estimated Band</span>
                        </div>
                        <div className="grid gap-2">
                           {Object.entries(result.band_breakdown).map(([key, value]) => (
                            <div key={key} className="flex flex-col sm:flex-row justify-between sm:items-start text-sm p-2 rounded-md bg-muted/50 gap-2">
                              <span className="font-medium text-foreground/80">{key.replace(/_/g, ' ')}</span>
                              <p className="sm:text-right text-muted-foreground sm:w-2/3">{value}</p>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="item-2">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <List className="h-5 w-5" />
                          <span className="font-semibold">Essay Plan</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pt-2">
                        <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap text-muted-foreground p-2 bg-muted/50 rounded-md">
                            {result.essay_plan}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </TabsContent>
                <TabsContent value="resources" className="mt-4 space-y-4">
                    <div className="space-y-2">
                        <h3 className="font-semibold text-lg flex items-center gap-2"><Lightbulb className="h-5 w-5 text-yellow-400" />Vocabulary Bank</h3>
                        <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                            {result.vocab_bank.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                    <div className="space-y-2">
                        <h3 className="font-semibold text-lg flex items-center gap-2"><Pencil className="h-5 w-5 text-blue-400" />Feedback</h3>
                         <ul className="list-none space-y-2 pl-2">
                            {result.feedback.map((item, i) => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" /> <span className="text-muted-foreground">{item}</span></li>)}
                        </ul>
                    </div>
                    <div className="space-y-2">
                        <h3 className="font-semibold text-lg flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-orange-400" />Common Errors</h3>
                        <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                            {result.common_errors.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        ) : (
            !isLoading && (
                <Card className="flex h-full min-h-[500px] items-center justify-center">
                    <div className="text-center">
                        <p className="text-lg font-medium">Results will appear here</p>
                        <p className="text-muted-foreground">Submit a question to get started.</p>
                    </div>
                </Card>
            )
        )}
        </div>
      </div>
    </div>
  );
}
