'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { analyzeTask1Action } from '@/lib/actions';
import type { Task1Result } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Loader2, CheckCircle, BarChart, List, Lightbulb, Pencil, AlertTriangle, Upload, Link as LinkIcon, Copy } from 'lucide-react';
import Image from 'next/image';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Textarea } from './ui/textarea';

const formSchema = z.object({
  inputType: z.enum(['url', 'upload']),
  imageUrl: z.string().optional(),
  imageFile: z.any().optional(),
  userAnswer: z.string().optional(),
  targetBand: z.string(),
}).refine(
  (data) => {
    if (data.inputType === 'url') {
      return !!data.imageUrl && z.string().url().safeParse(data.imageUrl).success;
    }
    if (data.inputType === 'upload') {
      return !!data.imageFile && data.imageFile.size > 0;
    }
    return false;
  },
  {
    message: 'Please provide a valid image URL or upload a file.',
    path: ['imageUrl'],
  }
);

const bandScores = ['5.0', '5.5', '6.0', '6.5', '7.0', '7.5', '8.0', '8.5', '9.0'];

const ModelAnswer = ({ text }: { text: string }) => {
  const parts = text.split(/(Intro:|Overview:|P1:|P2:)/).filter(Boolean);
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

export function Task1Generator() {
  const [result, setResult] = useState<Task1Result | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      inputType: 'url',
      imageUrl: '',
      userAnswer: '',
      targetBand: '6.5',
    },
  });

  const inputType = form.watch('inputType');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      form.setValue('imageFile', file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const url = event.target.value;
    form.setValue('imageUrl', url);
    if (z.string().url().safeParse(url).success) {
      setPreviewUrl(url);
    } else {
      setPreviewUrl(null);
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);

    let imageDataUri = '';

    if (values.inputType === 'url' && values.imageUrl) {
      try {
        // Use a proxy to fetch the image to avoid CORS issues
        const response = await fetch(`/api/cors-proxy?url=${encodeURIComponent(values.imageUrl)}`);
        if (!response.ok) {
           throw new Error(`Failed to fetch image: ${response.statusText}`);
        }
        const blob = await response.blob();
        const reader = new FileReader();
        imageDataUri = await new Promise((resolve, reject) => {
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
      } catch (error) {
        console.error(error);
        toast({
          variant: 'destructive',
          title: 'Error fetching image',
          description: 'Could not fetch the image from the provided URL. Please try another URL or upload the file directly.',
        });
        setIsLoading(false);
        return;
      }
    } else if (values.inputType === 'upload' && values.imageFile) {
       const reader = new FileReader();
       imageDataUri = await new Promise((resolve, reject) => {
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(values.imageFile);
       });
    }

    if (!imageDataUri) {
      toast({
        variant: 'destructive',
        title: 'Image Error',
        description: 'No valid image was provided.',
      });
      setIsLoading(false);
      return;
    }

    const response = await analyzeTask1Action({
      imageDataUri,
      targetBand: values.targetBand,
      userAnswer: values.userAnswer
    });
    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
      toast({
        title: 'Analysis Complete',
        description: 'Your Task 1 analysis is ready.',
        variant: 'default',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: response.error || 'An unknown error occurred.',
      });
    }
  }

  if (!isClient) {
    return (
        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Task 1 Input</CardTitle>
                        <CardDescription>Provide an image and optionally your answer.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex h-full min-h-[400px] items-center justify-center">
                            <Loader2 className="h-12 w-12 animate-spin text-primary" />
                        </div>
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-2">
                <Card className="flex h-full min-h-[500px] items-center justify-center">
                    <div className="text-center">
                        <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
                        <p className="mt-4 text-lg font-medium">Loading...</p>
                    </div>
                </Card>
            </div>
        </div>
    );
  }

  return (
    <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card className="transition-all duration-300 hover:shadow-lg">
          <CardHeader>
            <CardTitle>Task 1 Input</CardTitle>
            <CardDescription>Provide an image and optionally your answer.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="inputType"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Input Type</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={(value) => {
                            field.onChange(value);
                            form.reset({
                                ...form.getValues(),
                                imageUrl: '',
                                imageFile: null
                            });
                            setPreviewUrl(null);
                          }}
                          defaultValue={field.value}
                          className="flex space-x-4"
                        >
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="url" />
                            </FormControl>
                            <FormLabel className="font-normal flex items-center gap-2"><LinkIcon className="h-4 w-4" /> URL</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="upload" />
                            </FormControl>
                            <FormLabel className="font-normal flex items-center gap-2"><Upload className="h-4 w-4" /> Upload</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {inputType === 'url' && (
                  <FormField
                    control={form.control}
                    name="imageUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Image URL</FormLabel>
                        <FormControl>
                          <Input placeholder="https://example.com/image.png" {...field} onChange={handleUrlChange} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                {inputType === 'upload' && (
                   <FormField
                    control={form.control}
                    name="imageFile"
                    render={() => (
                      <FormItem>
                        <FormLabel>Upload Image</FormLabel>
                        <FormControl>
                          <Input type="file" accept="image/*" onChange={handleFileChange} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                {previewUrl && (
                  <div className="relative aspect-video w-full overflow-hidden rounded-md border animate-in fade-in">
                    <Image
                      src={previewUrl}
                      alt="Task 1 Prompt Preview"
                      data-ai-hint="chart graph"
                      fill
                      className="object-cover"
                      onError={(e) => {
                        e.currentTarget.src = 'https://picsum.photos/seed/123/800/500?grayscale';
                        e.currentTarget.srcset = '';
                      }}
                    />
                  </div>
                )}
                 <FormField
                  control={form.control}
                  name="userAnswer"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Answer (Optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Paste your essay for analysis. If you leave this empty, a model answer will be generated for you."
                          className="min-h-[150px] resize-y"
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
                      Analyzing...
                    </>
                  ) : (
                    'Analyze Task 1'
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
              <p className="mt-4 text-lg font-medium">Analyzing your prompt...</p>
              <p className="text-muted-foreground">This may take a moment.</p>
            </div>
          </Card>
        )}
        {result ? (
          <Card className="transition-all duration-300 hover:shadow-lg">
            <CardHeader>
              <CardTitle>Analysis Results</CardTitle>
              <CardDescription>{result.task_text}</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="model_answer" className="w-full">
                <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3">
                  <TabsTrigger value="model_answer">Model Answer</TabsTrigger>
                  <TabsTrigger value="analysis">Analysis</TabsTrigger>
                  <TabsTrigger value="feedback">Feedback</TabsTrigger>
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
                    {result.summary_bullets && result.summary_bullets.length > 0 && (
                       <AccordionItem value="item-2">
                        <AccordionTrigger>
                          <div className="flex items-center gap-2">
                            <List className="h-5 w-5" />
                            <span className="font-semibold">Key Data Summary</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pt-2">
                          <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                            {result.summary_bullets.map((bullet, i) => <li key={i}>{bullet}</li>)}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    )}
                  </Accordion>
                </TabsContent>
                <TabsContent value="feedback" className="mt-4 space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-semibold text-lg flex items-center gap-2"><Lightbulb className="h-5 w-5 text-yellow-400" />Feedback</h3>
                    <ul className="list-none space-y-2 pl-2">
                      {result.feedback.map((item, i) => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" /> <span className="text-muted-foreground">{item}</span></li>)}
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-lg flex items-center gap-2"><Pencil className="h-5 w-5 text-blue-400" />Improvement Plan</h3>
                    <ul className="list-decimal space-y-2 pl-6 text-muted-foreground">
                      {result.improvement_plan.map((item, i) => <li key={i}>{item}</li>)}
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
                <Card className="flex h-full min-h-[500px] items-center justify-center transition-all duration-300 hover:shadow-lg">
                  <div className="text-center">
                    <p className="text-lg font-medium">Results will appear here</p>
                    <p className="text-muted-foreground">Submit a prompt to get started.</p>
                  </div>
                </Card>
              )
        )}
        </div>
      </div>
    </div>
  );
}
