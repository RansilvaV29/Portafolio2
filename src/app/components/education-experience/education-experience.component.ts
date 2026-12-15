import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Education {
  title: string;
  institution: string;
  period: string;
  status?: string;
  certificateUrl?: string;
}

interface Experience {
  position: string;
  company: string;
  period: string;
  current?: boolean;
  points: string[];
  technologies?: string[];
}

@Component({
  selector: 'app-education-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education-experience.component.html',
  styleUrls: ['./education-experience.component.css'],
})
export class EducationExperienceComponent {
  degree: Education = {
    title: 'Ingeniería de Software',
    institution: 'Universidad de las Fuerzas Armadas ESPE',
    period: '2021 - 2026',
  };

  certifications: Education[] = [
    { title: 'Diplomado Avanzado en Criptografía', institution: 'Alison', period: '2026' },
    {
      title: 'Diplomado en Programación en Java',
      institution: 'Politécnico de Colombia',
      period: '2025',
      certificateUrl:
        'https://politecnicodecolombia.edu.co/contable/app/certificados/pages/certificado.php?Id=9PvdWVq6BwwM4DyxJEZM',
    },
    { title: 'Ethical Hacker', institution: 'Cisco Networking Academy', period: '2025' },
    { title: 'Linux Essentials', institution: 'Cisco Networking Academy', period: '2025' },
  ];

  experiences: Experience[] = [
    {
      position: 'Desarrollador Jr.',
      company: 'Etimet Cía. Ltda.',
      period: 'Sep. 2025 - Actualidad',
      current: true,
      points: [
        'Desarrollo Full Stack de una plataforma para el control de producción en la industria de etiquetas, incluyendo gestión de inventario y consumo de materia prima.',
        'Desarrollo de módulos con Spring Boot y Angular para calidad, soporte técnico y despachos, desde el levantamiento del proceso con cada área hasta las pruebas con usuarios.',
        'Desarrollo en Flutter de la aplicación para los técnicos de soporte en campo.',
        'Implementación del entorno de desarrollo sobre Kubernetes, con despliegue continuo mediante GitHub Actions y Argo CD.',
        'Consultas, reportes y proyecciones de consumo de materia prima con SQL Server, Reporting Services y Python.',
        'Administración de servidores, red y Microsoft 365, y soporte a usuarios.',
      ],
      technologies: ['Spring Boot', 'Angular', 'Flutter', 'Node.js', 'PostgreSQL', 'SQL Server', 'Python', 'Kubernetes', 'Argo CD', 'Microsoft 365'],
    },
    {
      position: 'Pasante de Desarrollo de Software',
      company: 'Agencia de Regulación y Control de Hidrocarburos (ARCH)',
      period: 'Mar. 2025 - Ago. 2025',
      points: [
        'Desarrollo Full Stack de una plataforma web para el registro y autorización de abastecedoras de derivados hidrocarburíferos.',
        'Levantamiento y análisis de requisitos funcionales.',
        'Backend con Spring Boot, frontend con Angular y despliegue en ambiente de pruebas con WildFly.',
      ],
      technologies: ['Angular', 'Spring Boot', 'WildFly', 'Oracle SQL'],
    },
    {
      position: 'Participante',
      company: 'Hackatón "Road to Start Hack"',
      period: 'Feb. 2025',
      points: [
        'Prototipo funcional con tecnologías web desarrollado en 12 horas, aplicando metodologías ágiles para planificar y ejecutar el proyecto.',
      ],
      technologies: ['Angular'],
    },
    {
      position: 'Crew Member',
      company: "McDonald's",
      period: '2021 - 2023',
      points: [
        'Atención al cliente y resolución de incidencias en un entorno de alta demanda, con trabajo en equipo y cumplimiento de estándares de calidad y seguridad alimentaria.',
      ],
    },
  ];
}
