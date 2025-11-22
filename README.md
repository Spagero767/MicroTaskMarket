# MicroTask Market

This is a Next.js application that implements a micro-task marketplace. Users can post tasks, complete tasks, and get paid in a simulated stablecoin environment. The application also features an AI-powered dispute resolution system.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (using App Router)
- **UI:** [React](https://react.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
- **Generative AI:** [Genkit](https://firebase.google.com/docs/genkit)
- **Language:** [TypeScript](https://www.typescriptlang.org/)

## Project Structure

Here's a brief overview of the key directories and files:

-   `src/app/`: Contains the core application routes and pages.
    -   `src/app/page.tsx`: The main marketplace page where tasks are listed.
    -   `src/app/tasks/[id]/page.tsx`: The detailed view for a single task.
    -   `src/app/profile/[id]/page.tsx`: User profile page showing posted and completed tasks.
    -   `src/app/disputes/[id]/page.tsx`: The page for resolving a dispute between a task poster and a worker.
-   `src/components/`: Reusable React components used throughout the application.
    -   `src/components/ui/`: UI components from ShadCN.
    -   `src/components/task-card.tsx`: The card component for displaying a task.
-   `src/lib/`: Contains application logic, data, and type definitions.
    -   `src/lib/data.ts`: Mock data for users and tasks.
    -   `src/lib/types.ts`: TypeScript types for the application's data structures.
-   `src/ai/`: Contains the Genkit AI flows.
    -   `src/ai/flows/ai-dispute-resolution.ts`: The Genkit flow for resolving disputes.
-   `public/`: Static assets.

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    ```
2.  Navigate to the project directory:
    ```bash
    cd <project-directory>
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

To run the application in development mode, use the following command:

```bash
npm run dev
```

This will start the Next.js development server, typically on [http://localhost:9002](http://localhost:9002).

### Running Genkit Flows

To start the Genkit development server and interact with your AI flows:

```bash
npm run genkit:dev
```

This will start the Genkit UI, where you can test and monitor your flows. It's usually available at [http://localhost:4000](http://localhost:4000).
