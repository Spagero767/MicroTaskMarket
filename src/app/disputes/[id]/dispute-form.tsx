'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { FormState } from './actions';
import type { Task } from '@/lib/types';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Scale, BrainCircuit, Check, AlertTriangle } from 'lucide-react';

const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Analyzing...' : <> <Scale className="mr-2 h-4 w-4" /> Resolve Dispute </>}
    </Button>
  );
}

export function DisputeForm({ task, handleDispute }: { task: Task, handleDispute: (prevState: FormState, formData: FormData) => Promise<FormState> }) {
  const [state, formAction] = useFormState(handleDispute, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.outcome) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  if (state.outcome) {
    return (
      <Card className="bg-gradient-to-br from-primary/10 to-background">
        <CardHeader>
          <div className="flex items-center gap-4">
            <BrainCircuit className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="text-2xl">Resolution Outcome</CardTitle>
              <CardDescription>The AI has reached a decision.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold text-lg mb-2 flex items-center gap-2"><Check className="text-green-500" /> Outcome</h3>
            <p className="text-foreground p-4 rounded-md border bg-background">{state.outcome.outcome}</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2 flex items-center gap-2"><AlertTriangle className="text-amber-500" /> Reasoning</h3>
            <p className="text-muted-foreground p-4 rounded-md border bg-background">{state.outcome.reasoning}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="taskDescription" value={task.description} />
      <input type="hidden" name="agreedUponTerms" value={task.instructions} />
      
      <Card>
        <CardHeader>
          <CardTitle>Task Poster's Evidence</CardTitle>
          <CardDescription>The person who created the task provides their side of the story.</CardDescription>
        </CardHeader>
        <CardContent>
          <Label htmlFor="taskPosterEvidence" className="sr-only">Task Poster's Evidence</Label>
          <Textarea
            id="taskPosterEvidence"
            name="taskPosterEvidence"
            placeholder="Explain why the submitted work is not satisfactory. Provide specific details and examples."
            rows={6}
            required
          />
          {state.errors?.taskPosterEvidence && (
            <p className="text-sm text-destructive mt-2">{state.errors.taskPosterEvidence[0]}</p>
          )}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Worker's Evidence</CardTitle>
           <CardDescription>The person who completed the task provides their side of the story.</CardDescription>
        </CardHeader>
        <CardContent>
          <Label htmlFor="workerEvidence" className="sr-only">Worker's Evidence</Label>
          <Textarea
            id="workerEvidence"
            name="workerEvidence"
            placeholder="Explain how you completed the work according to the instructions. Provide proof of work."
            rows={6}
            required
          />
          {state.errors?.workerEvidence && (
            <p className="text-sm text-destructive mt-2">{state.errors.workerEvidence[0]}</p>
          )}
        </CardContent>
      </Card>
      
      <SubmitButton />
    </form>
  );
}
