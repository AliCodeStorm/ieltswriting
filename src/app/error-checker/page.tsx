import { DashboardLayout } from '@/components/dashbord-layout';
import { ErrorCheckerTool } from '@/components/error-checker-tool';

export default function ErrorCheckerPage() {
  return (
    <DashboardLayout>
      <div className="flex-1 space-y-4 p-4 sm:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Error Checker</h1>
        </div>
        <p className="text-muted-foreground">
          Paste your essay to get it checked for common errors, with suggested fixes.
        </p>
        <ErrorCheckerTool />
      </div>
    </DashboardLayout>
  );
}
