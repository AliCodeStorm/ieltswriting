import { DashboardLayout } from '@/components/dashbord-layout';
import { IELTSWritingCourse } from '@/components/ietls-writing-course';

export default function IELTSWritingCoursePage() {
  return (
    <DashboardLayout>
      <div className="flex-1 space-y-4 p-4 sm:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">IELTS Writing Course</h1>
        </div>
        <p className="text-muted-foreground">
          Master Task 1 and Task 2 with our expert strategies, templates, and examples.
        </p>
        <IELTSWritingCourse />
      </div>
    </DashboardLayout>
  );
}
