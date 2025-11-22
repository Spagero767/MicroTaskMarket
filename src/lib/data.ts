import type { Task, User } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

export const users: User[] = [
  { id: '1', name: 'Alice Johnson', avatarUrl: findImage('user-1'), reputation: 4.8 },
  { id: '2', name: 'Bob Williams', avatarUrl: findImage('user-2'), reputation: 4.5 },
  { id: '3', name: 'Charlie Brown', avatarUrl: findImage('user-3'), reputation: 4.9 },
  { id: '4', name: 'Diana Miller', avatarUrl: findImage('user-4'), reputation: 4.2 },
];

export const tasks: Task[] = [
  {
    id: '1',
    title: 'Create a logo for my new blog',
    description: 'I need a simple, modern logo for my tech blog. The name is "CodeStream".',
    instructions: 'Please provide the logo in SVG format. The color scheme should be blue and black.',
    category: 'Development',
    payment: 50,
    status: 'Open',
    posterId: '1',
  },
  {
    id: '2',
    title: 'Write 5 engaging tweets about Web3',
    description: 'Craft 5 tweets to promote our new Web3 platform. They should be engaging and include relevant hashtags.',
    instructions: 'Tweets should be between 150-280 characters. Use #Web3 and #Crypto.',
    category: 'Social Media',
    payment: 25,
    status: 'In Progress',
    posterId: '2',
    workerId: '3',
  },
  {
    id: '3',
    title: 'Annotate 100 images of cats',
    description: 'Draw bounding boxes around all cats in the provided dataset of 100 images.',
    instructions: 'Be precise with the bounding boxes. Skip images with no cats.',
    category: 'AI Annotation',
    payment: 100,
    status: 'In Review',
    posterId: '3',
    workerId: '1',
    submission: {
      text: 'All 100 images have been annotated as requested. The dataset is ready for review.',
      submittedAt: new Date('2023-10-26T10:00:00Z'),
    },
  },
  {
    id: '4',
    title: 'Find a bug in our new checkout flow',
    description: 'We are offering a bounty for any critical bug found in our new e-commerce checkout flow.',
    instructions: 'Please provide a detailed report with steps to reproduce the bug. Payment depends on the severity of the bug.',
    category: 'Bug Bounty',
    payment: 200,
    status: 'Completed',
    posterId: '4',
    workerId: '2',
    submission: {
      text: 'Found a critical bug where the payment form allows submission with an expired credit card.',
      submittedAt: new Date('2023-10-25T14:30:00Z'),
    },
  },
  {
    id: '5',
    title: 'Fix a CSS bug on my website',
    description: 'There is a layout issue on the homepage on mobile devices. I need someone to fix it.',
    instructions: 'The issue is with the main grid. Please provide the updated CSS file.',
    category: 'Development',
    payment: 75,
    status: 'Disputed',
    posterId: '1',
    workerId: '4',
    submission: {
        text: 'The fix has been implemented and pushed to the staging branch.',
        submittedAt: new Date('2023-10-27T11:00:00Z'),
    }
  },
  {
    id: '6',
    title: 'Translate a short document from English to Spanish',
    description: 'A 500-word document about our company needs to be translated.',
    instructions: 'Maintain a professional tone. The document is attached.',
    category: 'AI Annotation', // Using this category as a stand-in for "Writing/Translation"
    payment: 40,
    status: 'Open',
    posterId: '2',
  },
  {
    id: '7',
    title: 'Manage our Instagram for a week',
    description: 'Post once a day and engage with comments for one week.',
    instructions: 'Content will be provided. You need to schedule the posts and respond to user comments.',
    category: 'Social Media',
    payment: 150,
    status: 'Open',
    posterId: '3',
  }
];

// Helper functions to get data
export const getTask = (id: string): Task | undefined => tasks.find(task => task.id === id);
export const getUser = (id: string): User | undefined => users.find(user => user.id === id);
export const getTasksByUser = (userId: string) => tasks.filter(task => task.posterId === userId || task.workerId === userId);
export const getPostedTasks = (userId: string) => tasks.filter(task => task.posterId === userId);
export const getCompletedTasks = (userId: string) => tasks.filter(task => task.workerId === userId && task.status === 'Completed');
