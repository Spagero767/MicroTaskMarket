import { getTask } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DisputeForm } from './dispute-form';
import { handleDispute } from './actions';
import { FileWarning } from 'lucide-react';

export default async function DisputePage({ params }: { params: { id: string } }) {
  const task = await getTask(params.id);

  if (!task) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Card className="mb-8">
        <CardHeader>
          <div className="flex items-center gap-4">
             <FileWarning className="h-8 w-8 text-destructive" />
             <div>
                <CardTitle className="text-2xl">Dispute Resolution</CardTitle>
                <CardDescription>Task: "{task.title}"</CardDescription>
             </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            A dispute has been opened for this task. To resolve it, please provide your evidence below. Our AI-powered resolution system will analyze the information from both parties to determine a fair outcome.
          </p>
        </CardContent>
      </Card>
      
      <DisputeForm task={task} handleDispute={handleDispute} />
    </div>
  );
}
