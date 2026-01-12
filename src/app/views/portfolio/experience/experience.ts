import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Interface para el modelo de datos de experiencia
export interface WorkExperience {
  period: string;
  title: string;
  company: string;
  description: string;
  technologies: string[];
}

@Component({
  selector: 'app-experience',
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  // Array de experiencias laborales
  experiences: WorkExperience[] = [
    {
      period: '2022 — Currently',
      title: 'Senior Frontend Engineer',
      company: 'Capgemini | BBVA',
      description: 'Tech Lead spearheading the development of a high-impact onboarding product for 18k+ monthly users using Angular and LitElement. I lead a 3-developer team, ensuring code excellence through SOLID patterns, code reviews, and E2E testing.',
      technologies: ['JavaScript', 'TypeScript', 'LitElement', 'Scrum', 'Git', 'Jira', 'Best Practices', 'SonarQube', 'E2E', 'Unit Testing', 'Bitbucket']
    },
    {
      period: 'July 2023 — December 2023',
      title: 'Java Fullstack Developer',
      company: 'Astecci - Grupo Salinas',
      description: 'Developed Fullstack solutions with Java Spring Boot and Angular, focusing on microservices optimization and legacy code modernization. Improved system reliability through JUnit/SonarQube testing and seamless API integrations.',
      technologies: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'Git', 'Jira', 'Best Practices', 'Docker', 'PL/SQL', 'Oracle', 'Maven', 'Gitlab']
    },
    {
      period: 'February 2023 — June 2023',
      title: 'Fullstack Developer',
      company: 'Codster',
      description: 'Built Fullstack features using Java microservices and Next.js, integrating GraphQL and Hasura for efficient data fetching. Focused on mobile-first development and visual testing to ensure high-quality UI/UX.',
      technologies: ['React', 'TypeScript', 'TailwindCSS', 'Git', 'Jira', 'Best Practices', 'Hasura', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'AWS', 'Graphql', 'Prisma', 'Stripe', 'PayPal', 'Stripe', 'AWS']
    },
    {
      period: 'July 2022 — February 2023',
      title: 'Fullstack Developer',
      company: 'BrandFactory',
      description: 'Designed and deployed scalable architectures from scratch using Angular, Node.js, and AWS Lambda. Automated backend processes and managed cloud infrastructure to deliver high-performance client solutions.',
      technologies: ['Angular', 'TypeScript', 'Angular Material', 'Amplify', 'Node.js', 'Graphql', 'Stripe']
    },
    {
      period: 'November 2021 — July 2022',
      title: 'Junior Application Developer',
      company: 'Atos',
      description: 'Streamlined HR operations by building custom automation tools with Angular 12. Collaborated closely with design teams to translate Figma/Adobe XD prototypes into functional, responsive interfaces.',
      technologies: ['Angular', 'C#', 'Net 5', 'TypeScript', 'Git', 'Azure']
    },
    {
      period: 'July 2021 - April 2022',
      title: 'UI Designer',
      company: 'Longbit',
      description: 'Created user-centric interfaces using Design Thinking and high-performance Vanilla JS Web Components. Developed data-driven backends with PHP and SQL for robust web applications.',
      technologies: ['Php', 'Figma', 'Adobre XD', 'Git', 'Experience Design']
    },
    {
      period: 'October 2020 - Dicember 2020',
      title: 'JR web developer',
      company: 'Innova Centre',
      description: 'Developed high-converting landing pages with React.js and integrated secure REST APIs. Implemented third-party services like reCAPTCHA and EmailJS for enhanced functionality.',
      technologies: ['React', 'CSS', 'HTML', 'Git', 'Hostinger']
    }
  ];
}
