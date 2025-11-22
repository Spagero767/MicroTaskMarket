'use client';

import * as React from 'react';
import { PlusCircle, ListFilter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from '@/components/ui/dropdown-menu';
import { TaskCard } from '@/components/task-card';
import { CreateTaskDialog } from '@/components/create-task-dialog';
import { tasks as allTasks } from '@/lib/data';
import type { Task, TaskCategory } from '@/lib/types';
import { TASK_CATEGORIES } from '@/lib/types';
import { Input } from '@/components/ui/input';

export default function Dashboard() {
  const [tasks, setTasks] = React.useState<Task[]>(allTasks);
  const [isCreateDialogOpen, setCreateDialogOpen] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [categoryFilters, setCategoryFilters] = React.useState<
    Record<TaskCategory, boolean>
  >(
    TASK_CATEGORIES.reduce(
      (acc, category) => ({ ...acc, [category]: true }),
      {} as Record<TaskCategory, boolean>
    )
  );

  React.useEffect(() => {
    const filtered = allTasks.filter(task => {
      const matchesCategory = categoryFilters[task.category];
      const matchesSearch = task.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
    setTasks(filtered);
  }, [searchTerm, categoryFilters]);

  const handleCategoryFilterChange = (category: TaskCategory, checked: boolean) => {
    setCategoryFilters(prev => ({ ...prev, [category]: checked }));
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <div className="flex flex-col sm:gap-4 sm:py-4">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <h1 className="text-2xl font-bold tracking-tight">Task Marketplace</h1>
        </header>
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          <div className="flex items-center gap-4">
             <div className="relative flex-1">
               <Input
                placeholder="Search for tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-10 gap-1">
                  <ListFilter className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Filter
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Filter by category</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {TASK_CATEGORIES.map(category => (
                   <DropdownMenuCheckboxItem
                    key={category}
                    checked={categoryFilters[category]}
                    onCheckedChange={(checked) => handleCategoryFilterChange(category, !!checked)}
                  >
                    {category}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Button
              size="sm"
              className="h-10 gap-1"
              onClick={() => setCreateDialogOpen(true)}
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Post Task
              </span>
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {tasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </main>
      </div>
      <CreateTaskDialog
        open={isCreateDialogOpen}
        onOpenChange={setCreateDialogOpen}
      />
    </div>
  );
}
