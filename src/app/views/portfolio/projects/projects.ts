import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Interface para el modelo de datos de proyectos
export interface Project {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  codeUrl?: string;
  demoUrl?: string;
}

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  openUrl(url: string) {
    window.open(url, '_blank');
  }
  projects: Project[] = [
    {
      title: 'SaaS Appointments',
      description: 'A comprehensive data visualization dashboard built for SaaS metrics monitoring with real-time updates.',
      image: 'projects/saas.png',
      imageAlt: 'Dashboard interface with data visualization charts and graphs',
      technologies: ['Svelte', 'TailwindCSS', 'TypeScript', 'Golang', 'PostgreSQL', 'Docker'],
    },
    {
      title: 'Arquimedes Contadores',
      description: 'Real-time cryptocurrency tracking application featuring market trends, wallet integration, and alerts.',
      image: 'projects/arquimedescontadores.png',
      imageAlt: 'Mobile application interface for cryptocurrency tracking dark mode',
      technologies: ['React', 'TailwindCSS', 'TypeScript', 'EmailJS'],
      codeUrl: 'https://github.com/NeyraLucas/arquimides-contadores-landing',
      demoUrl: 'https://www.arquimedescontadores.com.mx/'
    },
    {
      title: 'Click and Learn',
      description: 'A highly interactive promotional site for a digital agency with WebGL effects and smooth scrolling.',
      image: 'projects/click-and-learn.png',
      imageAlt: 'Sleek modern website landing page design on a laptop screen',
      technologies: ['React', 'TailwindCSS', 'TypeScript'],
      demoUrl: 'https://click-n-learn-r7fu8alhg-neyras-projects.vercel.app/'
    },
    {
      title: 'Sistema Integral Restaurantero',
      description: 'A highly interactive promotional site for a digital agency with WebGL effects and smooth scrolling.',
      image: 'projects/dpsi.png',
      imageAlt: 'Sleek modern website landing page design on a laptop screen',
      technologies: ['Angular', 'Angular Material', 'TypeScript', 'Firebase', 'PdfMake', 'rxjs'],
      codeUrl: 'https://github.com/NeyraLucas/DPSI',
    }
  ];
}
