import { DashboardLayout } from '@/components/dashbord-layout';
import { Task1Generator } from '@/components/task1-generator';

export default function Task1Page() {
  return (
    <DashboardLayout>
      <div className="flex-1 space-y-4 p-4 sm:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Task 1 Practice</h1>
        </div>
        <p className="text-muted-foreground">
          Analyze an IELTS Task 1 prompt from an image and get a model answer with detailed feedback.
        </p>
        <Task1Generator />
      </div>
    </DashboardLayout>
  );
}
