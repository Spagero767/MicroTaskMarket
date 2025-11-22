import { notFound } from 'next/navigation';
import { getUser, getPostedTasks, getCompletedTasks } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, Briefcase, CheckCircle } from 'lucide-react';
import { TaskCard } from '@/components/task-card';

export default async function ProfilePage({ params }: { params: { id: string } }) {
  const user = await getUser(params.id);
  if (!user) {
    notFound();
  }

  const postedTasks = await getPostedTasks(user.id);
  const completedTasks = await getCompletedTasks(user.id);

  return (
    <div className="container mx-auto py-8 space-y-8">
      <header className="flex flex-col md:flex-row items-center gap-8">
        <Avatar className="h-32 w-32 border-4 border-primary shadow-lg">
          <AvatarImage src={user.avatarUrl} alt={user.name} />
          <AvatarFallback className="text-4xl">{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold">{user.name}</h1>
          <div className="flex items-center justify-center md:justify-start gap-4 mt-2 text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
              <span className="font-semibold text-lg">{user.reputation} Reputation</span>
            </div>
            <div className="flex items-center gap-1">
              <Briefcase className="h-5 w-5 text-primary" />
              <span>{postedTasks.length} Tasks Posted</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span>{completedTasks.length} Tasks Completed</span>
            </div>
          </div>
        </div>
      </header>

      <Tabs defaultValue="posted" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="posted">Posted Tasks</TabsTrigger>
          <TabsTrigger value="completed">Completed Tasks</TabsTrigger>
        </TabsList>
        <TabsContent value="posted">
          <Card>
            <CardHeader>
              <CardTitle>Tasks Posted by {user.name}</CardTitle>
            </CardHeader>
            <CardContent>
              {postedTasks.length > 0 ? (
                 <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {postedTasks.map(task => <TaskCard key={task.id} task={task} />)}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">No tasks posted yet.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="completed">
          <Card>
            <CardHeader>
              <CardTitle>Tasks Completed by {user.name}</CardTitle>
            </CardHeader>
            <CardContent>
               {completedTasks.length > 0 ? (
                 <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {completedTasks.map(task => <TaskCard key={task.id} task={task} />)}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">No tasks completed yet.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
