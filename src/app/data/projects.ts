export const projects = [
  {
    id: 'linkup',
    title: 'LinkUp - Social Media Platform',
    shortDescription:
      'A feature-rich full-stack social media application with real-time messaging, posts, friends system, and modern UI animations.',
    fullDescription: `LinkUp is a complete social media web application built with the MERN stack. 
    It includes global feeds, personal messaging, customizable profiles, friends system, saved posts, and settings. 
    The UI is enhanced with Framer Motion animations and Tailwind CSS + DaisyUI for a modern look.`,
    image: '/projects/linkup.jpg',
    tech: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Firebase Authentication',
      'Framer Motion',
      'Tailwind CSS',
      'DaisyUI',
      'Axios',
      'Context API',
    ],
    live: 'https://linkup-f4145.web.app/',
    github: 'https://github.com/anujpaul27/LinkUp-Social-Media',
    challenges: [
      'Implementing real-time messaging and feed updates efficiently',
      'Managing complex state with React Context API across multiple features',
      'Creating a fully responsive design that works seamlessly on mobile and desktop',
      'Securing private routes with Firebase Authentication',
    ],
    futurePlans: [
      'Add real-time notifications using Socket.io',
      'Implement post reactions and advanced comment threads',
      'Add dark/light theme toggle',
      'Improve performance with infinite scrolling and image optimization',
    ],
  },
  {
    id: 'thinkshare',
    title: 'ThinkShare - Collaborative Idea Sharing Platform',
    shortDescription:
      'A community-driven platform for sharing, discovering, and discussing startup ideas with real-time search and authentication.',
    fullDescription: `ThinkShare is a full-stack application built with Next.js 16, Express.js, and MongoDB. 
    Users can share startup ideas, engage in threaded discussions, and discover new concepts through a powerful real-time search. 
    Authentication is handled with BetterAuth (email/password + Google OAuth).`,
    image: '/projects/thinkshare.jpg',
    tech: [
      'Next.js 16',
      'Express.js',
      'MongoDB',
      'BetterAuth',
      'JWT + Cookie Sessions',
      'SWR',
      'Tailwind CSS v4',
      'DaisyUI',
      'HeroUI',
      'Framer Motion',
    ],
    live: 'https://think-share-amber.vercel.app/',
    github: 'https://github.com/anujpaul27/ThinkShare-Client_Site',
    challenges: [
      'Building a secure authentication system with BetterAuth supporting both email and Google OAuth',
      'Implementing efficient real-time debounced search',
      'Designing a clean and animated UI with multiple component libraries',
      'Managing client-side caching and revalidation with SWR',
    ],
    futurePlans: [
      'Add upvote/downvote system for ideas',
      'Implement real-time collaboration features',
      'Add AI-powered idea suggestions',
      'Create admin dashboard for content moderation',
    ],
  },
  {
    id: 'book-chimp',
    title: 'Modern full-stack book management platform',
    shortDescription:
      'A modern, fully responsive BookChimp built with Next.js, Tailwind CSS, and Framer Motion.',
    fullDescription: `BookChimp is a modern full-stack book management platform that enables users to discover, browse, and manage books through an intuitive and responsive interface. The application focuses on providing a seamless reading and book exploration experience with secure authentication and efficient data management.`,
    image: '/projects/book-chimp.jpg',
    tech: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'react-icons', 'TypeScript','Node.js','Express.js', 'MongoDB','Mongoose'],
    live: 'https://bookchimp-frontend.onrender.com/',
    github: 'https://github.com/anujpaul27/BookChimp-Frontend',
    challenges: [
      'Designing a scalable folder structure',
      'Managing application state efficiently',
      'Creating responsive layouts for all screen sizes',
      'Handling API loading and error states',
      'Authentication flow implementation'
    ],
    futurePlans: [
      'Add blog section',
      'Implement dark/light mode toggle',
      'Add more interactive 3D elements',
    ],
  },
];

export type Project = (typeof projects)[0];

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}