import { DashboardLayout } from '@/components/dashbord-layout';
import { Task2Generator } from '@/components/task2-generator';

export default function Task2Page() {
  return (
    <DashboardLayout>
      <div className="flex-1 space-y-4 p-4 sm:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Task 2 Practice</h1>
        </div>
        <p className="text-muted-foreground">
          Generate an IELTS Task 2 prompt by topic and get a model answer with a full analysis.
        </p>
        <Task2Generator />
      </div>
    </DashboardLayout>
  );
}
