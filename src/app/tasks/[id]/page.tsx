'use client';

import { useState, useEffect } from 'react';
import { notFound, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  getTask,
  getUser,
} from '@/lib/data';
import type { Task } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Icons } from '@/components/icons';
import { useToast } from '@/hooks/use-toast';
import { AlertCircle, CheckCircle, Clock, FileText, User as UserIcon, DollarSign } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

// Assume the current user is the worker for tasks in progress/review, and poster for others.
const MOCK_CURRENT_USER_ID = '1';

export default function TaskPage({ params }: { params: { id: string } }) {
  const [task, setTask] = useState<Task | null>(null);
  const [submissionText, setSubmissionText] = useState('');
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const foundTask = getTask(params.id);
    if(foundTask) {
        setTask(foundTask);
    } else {
        notFound();
    }
  }, [params.id]);

  if (!task) {
    return <div>Loading...</div>;
  }

  const poster = getUser(task.posterId);
  const CategoryIcon = Icons.categories[task.category];

  const isPoster = MOCK_CURRENT_USER_ID === task.posterId;
  const isWorker = MOCK_CURRENT_USER_ID === task.workerId;

  const handleAcceptTask = () => {
    setTask({ ...task, status: 'In Progress', workerId: MOCK_CURRENT_USER_ID });
    toast({ title: "Task Accepted!", description: "You can now start working on this task." });
  };
  
  const handleSubmitWork = () => {
    if (submissionText.trim() === '') {
      toast({ variant: 'destructive', title: "Submission can't be empty." });
      return;
    }
    setTask({ ...task, status: 'In Review', submission: { text: submissionText, submittedAt: new Date() } });
    toast({ title: "Work Submitted!", description: "Your submission is now awaiting review." });
  };
  
  const handleApprove = () => {
    setTask({ ...task, status: 'Completed' });
    toast({ title: "Task Approved!", description: `Payment of $${task.payment} USDC has been sent.` });
  };
  
  const handleDispute = () => {
    setTask({ ...task, status: 'Disputed' });
    router.push(`/disputes/${task.id}`);
  };

  return (
    <div className="container mx-auto py-8">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-3xl font-bold">{task.title}</CardTitle>
                <Badge className="text-sm" variant={task.status === 'Open' ? 'default' : 'secondary'}>{task.status}</Badge>
              </div>
              <CardDescription className="flex items-center gap-4 text-md pt-2">
                 <div className="flex items-center gap-2">
                    <CategoryIcon className="h-4 w-4" /> {task.category}
                </div>
                 <Separator orientation="vertical" className="h-4" />
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4" /> ${task.payment} USDC
                </div>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-2">Description</h3>
                <p className="text-muted-foreground">{task.description}</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Instructions</h3>
                <p className="text-muted-foreground">{task.instructions}</p>
              </div>
            </CardContent>
          </Card>

          {task.status === 'In Progress' && isWorker && (
            <Card>
              <CardHeader><CardTitle>Submit Your Work</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <Textarea 
                  placeholder="Describe your work and provide any relevant links or information..."
                  value={submissionText}
                  onChange={(e) => setSubmissionText(e.target.value)}
                  rows={5}
                />
                <Button onClick={handleSubmitWork}>Submit for Review</Button>
              </CardContent>
            </Card>
          )}

          {task.submission && (task.status === 'In Review' || task.status === 'Completed' || task.status === 'Disputed') && (
            <Card>
              <CardHeader><CardTitle>Work Submission</CardTitle></CardHeader>
              <CardContent className="space-y-2">
                 <div className="flex items-center gap-2 text-sm text-muted-foreground">
                   <Clock className="h-4 w-4" />
                   <span>Submitted {formatDistanceToNow(task.submission.submittedAt, { addSuffix: true })}</span>
                 </div>
                 <p className="border p-4 rounded-md bg-muted/50">{task.submission.text}</p>
              </CardContent>
            </Card>
          )}

        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle>About the Poster</CardTitle></CardHeader>
            <CardContent className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src={poster?.avatarUrl} />
                <AvatarFallback>{poster?.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{poster?.name}</p>
                <p className="text-sm text-muted-foreground">Reputation: {poster?.reputation}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
             <CardHeader><CardTitle>Actions</CardTitle></CardHeader>
             <CardContent>
              {task.status === 'Open' && (
                <Button className="w-full" onClick={handleAcceptTask}>Accept Task</Button>
              )}
              {task.status === 'In Review' && isPoster && (
                <div className="flex flex-col gap-2">
                  <Button className="w-full bg-green-600 hover:bg-green-700" onClick={handleApprove}><CheckCircle className="mr-2 h-4 w-4"/> Approve & Pay</Button>
                  <Button className="w-full" variant="destructive" onClick={handleDispute}><AlertCircle className="mr-2 h-4 w-4"/> Open Dispute</Button>
                </div>
              )}
              {task.status === 'Disputed' && (
                <Button className="w-full" variant="secondary" asChild>
                    <Link href={`/disputes/${task.id}`}>View Dispute</Link>
                </Button>
              )}
              {task.status !== 'Open' && task.status !== 'In Review' && task.status !== 'Disputed' && (
                <p className="text-sm text-muted-foreground text-center">No actions available at this time.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
