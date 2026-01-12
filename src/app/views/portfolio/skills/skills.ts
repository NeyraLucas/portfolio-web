import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Interface para las categorías de habilidades
export interface SkillCategory {
  title: string;
  icon: string; // Material icon name
  items: string[];
}

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  // Array de categorías de habilidades
  skillCategories: SkillCategory[] = [
    {
      title: 'Languages',
      icon: 'code',
      items: ['JavaScript (ES6+)', 'TypeScript', 'Java', 'Go', 'Python', 'C#']
    },
    {
      title: 'Frontend Frameworks',
      icon: 'layers',
      items: ['Angular (8-20)', 'RxJs', 'React', 'Next.js', 'Vue.js', 'Tailwind CSS', 'SvelteKit', 'Tailwindcss', 'Bootstrap', 'Angular Material', 'PrimeNG']
    },
    {
      title: 'Tools',
      icon: 'build',
      items: ['Git', 'Docker', 'Supabase', 'Firebase', 'AWS', 'Netlify', 'Vercel', 'Figma', 'VSCode', 'Antigravity', 'GitHub']
    },
    {
      title: 'Others',
      icon: 'design_services',
      items: ['Responsive Design', 'SEO Optimization', 'Web Accessibility', 'Agile/Scrum', 'Best practices', 'Version control', 'SOLID', 'Clean Code', 'Api REST', 'GraphQL']
    }
  ];
}
