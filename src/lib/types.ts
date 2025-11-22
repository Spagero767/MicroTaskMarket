export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  reputation: number;
};

export type TaskCategory = 'Social Media' | 'AI Annotation' | 'Development' | 'Bug Bounty';

export const TASK_CATEGORIES: TaskCategory[] = ['Social Media', 'AI Annotation', 'Development', 'Bug Bounty'];

export type Submission = {
    text: string;
    submittedAt: Date;
};

export type Task = {
  id: string;
  title: string;
  description: string;
  instructions: string;
  category: TaskCategory;
  payment: number;
  status: 'Open' | 'In Progress' | 'In Review' | 'Completed' | 'Disputed';
  posterId: string;
  workerId?: string;
  submission?: Submission;
};
