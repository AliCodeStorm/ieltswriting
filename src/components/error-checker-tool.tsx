'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { checkErrorsAction } from '@/lib/actions';
import type { ErrorCheckResult } from '@/lib/types';

// Add the SuggestedFix interface here
interface SuggestedFix {
  error: string;
  fix: string;
  location: string;
}
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const formSchema = z.object({
  text: z.string().min(50, 'Please enter at least 50 characters of text.'),
  taskType: z.enum(['Task 1', 'Task 2'], {
    required_error: 'You need to select a task type.',
  }),
});

export function ErrorCheckerTool() {
  const [result, setResult] = useState<ErrorCheckResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      text: '',
      taskType: 'Task 2',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    const response = await checkErrorsAction(values);
    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
      toast({
        title: 'Check Complete',
        description: 'Errors have been identified and highlighted.',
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
            <CardTitle>Essay Input</CardTitle>
            <CardDescription>Paste your text and select the task type.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="taskType"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Task Type</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex space-x-4"
                        >
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Task 1" />
                            </FormControl>
                            <FormLabel className="font-normal">Task 1</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Task 2" />
                            </FormControl>
                            <FormLabel className="font-normal">Task 2</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="text"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Essay</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Paste your essay text here..."
                          className="min-h-[250px] resize-y"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Checking...
                    </>
                  ) : (
                    'Check for Errors'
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
                <p className="mt-4 text-lg font-medium">Checking your essay...</p>
                <p className="text-muted-foreground">This may take a moment.</p>
            </div>
          </Card>
        )}
        {result ? (
            <Card className="min-h-[500px]">
                <CardHeader>
                    <CardTitle>Analysis Results</CardTitle>
                    <CardDescription>Here are the highlighted errors and suggested fixes.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        <div>
                        <h3 className="font-semibold mb-2">Highlighted Text</h3>
                        <div className="prose prose-sm dark:prose-invert max-w-none p-4 bg-muted/50 rounded-md whitespace-pre-wrap">
                            {result.highlightedText}
                        </div>
                        </div>
                        <div>
                        <h3 className="font-semibold mb-2">Suggested Fixes</h3>
                        <div className="rounded-md border">
                            <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead className="w-[30%]">Error</TableHead>
                                <TableHead className="w-[30%]">Suggested Fix</TableHead>
                                <TableHead className="w-[40%] hidden sm:table-cell">Location</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {result.suggestedFixes.length > 0 ? (
                                result.suggestedFixes.map((fix: SuggestedFix, i: number) => (
                                  <TableRow key={i}>
                                  <TableCell className="font-medium">{fix.error}</TableCell>
                                  <TableCell className="text-green-400">{fix.fix}</TableCell>
                                  <TableCell className="text-muted-foreground hidden sm:table-cell">{fix.location}</TableCell>
                                  </TableRow>
                                ))
                                ) : (
                                  <TableRow>
                                    <TableCell colSpan={3} className="text-center text-muted-foreground">
                                      No errors found!
                                    </TableCell>
                                  </TableRow>
                                )}
                            </TableBody>
                            </Table>
                        </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        ) : (
          !isLoading && (
            <Card className="flex h-full min-h-[500px] items-center justify-center text-center">
                <div>
                <p className="text-lg font-medium">Results will appear here</p>
                <p className="text-muted-foreground">Submit your essay to get started.</p>
                </div>
            </Card>
          )
        )}
        </div>
      </div>
    </div>
  );
}
