import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Task } from '@/lib/types';
import { Icons } from '@/components/icons';
import { ArrowRight } from 'lucide-react';

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const CategoryIcon = Icons.categories[task.category];

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start">
            <CardTitle className="text-lg leading-tight pr-4">{task.title}</CardTitle>
             <Badge variant={task.status === 'Open' ? 'default' : 'secondary'} className="whitespace-nowrap bg-primary/10 text-primary hover:bg-primary/20">{task.status}</Badge>
        </div>
        <CardDescription className="flex items-center gap-2 pt-2">
            <CategoryIcon className="h-4 w-4 text-muted-foreground" />
            <span>{task.category}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground line-clamp-2">{task.description}</p>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <div className="text-lg font-bold text-primary">${task.payment}</div>
        <Button asChild size="sm">
          <Link href={`/tasks/${task.id}`}>
            View Task <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
