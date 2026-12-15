import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  name: string;
  year: string;
  description: string;
  technologies: string[];
  images: string[];
  github?: string;
  githubFront?: string;
  githubBack?: string;
  preview?: string;
  adminCredentials?: string;
  userCredentials?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css'],
})
export class ProjectsComponent implements OnInit, OnDestroy {
  projects: Project[] = [
    {
      name: 'Gestión de quejas, reclamos y producto no conforme',
      year: '2026',
      description: 'Módulo para el área de calidad de una fábrica de etiquetas, desde el levantamiento del proceso y el diagrama BPMN hasta las pruebas con usuarios. Registra solicitudes a partir de la factura o la orden de producción, guarda evidencias, guía el análisis de causa raíz (Ishikawa y 5 porqués) y genera los informes en PDF. Backend por capas, micro frontend en Angular y permisos por rol con Keycloak.',
      technologies: ['Spring Boot', 'Angular', 'PostgreSQL', 'Keycloak', 'Micro frontends', 'Docker', 'Kubernetes'],
      images: ['assets/quejas-1.png', 'assets/quejas-2.png'],
    },
    {
      name: 'App de soporte técnico en campo',
      year: '2026',
      description: 'Aplicación en Flutter, para Android y web, con la que los técnicos gestionan sus visitas: planificación semanal, órdenes de servicio con fotos y firma, equipos, bodegas de repuestos y mapas. El backend en Spring Boot maneja roles y permisos, sesiones JWT con rotación de tokens, aprobación de órdenes, reportes y generación de PDF.',
      technologies: ['Flutter', 'Spring Boot', 'PostgreSQL', 'JWT', 'Docker', 'Kubernetes'],
      images: ['assets/soporte-1.png'],
    },
    {
      name: 'Despachos y rutas de entrega',
      year: '2026',
      description: 'Módulo de bodega que lleva cada factura o guía de remisión desde la carga hasta la entrega, sea en ruta propia, retiro en planta o transportista externo. Incluye planes de viaje por vehículo y chofer, puntos de entrega en el mapa, hoja de ruta en PDF y registro de entregas y novedades.',
      technologies: ['Spring Boot', 'Angular', 'PostgreSQL', 'Micro frontends', 'Docker', 'Kubernetes'],
      images: [],
    },
    {
      name: 'Plataforma de desarrollo con Kubernetes y GitOps',
      year: '2026',
      description: 'Entorno de desarrollo montado desde cero en un VPS con k3s para microservicios y micro frontends. Cada push compila la imagen con GitHub Actions, la publica en un registro Harbor propio y Argo CD la despliega desde Git. Incluye certificados TLS automáticos, secretos cifrados con Sealed Secrets, Keycloak, PostgreSQL y un servidor asegurado (SSH solo con llave, firewall y Fail2ban).',
      technologies: ['Kubernetes', 'Argo CD', 'GitHub Actions', 'Docker', 'Keycloak', 'Linux'],
      images: [],
    },
    {
      name: 'HidroSentinel: monitoreo de riesgo sanitario marino',
      year: '2026',
      description: 'Proyecto de titulación desarrollado en equipo de dos. Plataforma que gestiona boyas y sensores, procesa cargas masivas de telemetría en CSV, calcula estadísticas por período y alerta cuando una lectura cruza su umbral de riesgo. Usa PostgreSQL para los datos relacionales e InfluxDB para las series temporales.',
      technologies: ['React', 'Node.js', 'Express', 'PostgreSQL', 'InfluxDB', 'Docker'],
      images: ['assets/hidrosentinel-1.png', 'assets/hidrosentinel-2.png', 'assets/hidrosentinel-3.png'],
      github: 'https://github.com/AllanPanchi/Sistema_Sensores_2026',
    },
    {
      name: 'Dentics: sistema de gestión para consultorios dentales',
      year: '2026',
      description: 'Sistema web para administrar consultorios dentales con varias sedes: agenda de citas y lista de espera, pacientes, historia clínica en formato MSP 033 con diagnósticos CIE-10, inventario con control de vencimientos, mantenimiento de equipos, planes de pago y abonos, reportes de ingresos y un portal para pacientes. Backend con arquitectura modular y hexagonal, autenticación JWT por roles, y despliegue dockerizado en un VPS con una base de datos e instancia por clínica, HTTPS con Caddy, respaldos diarios cifrados fuera del servidor y CI/CD con GitHub Actions.',
      technologies: ['Spring Boot', 'Angular', 'PostgreSQL', 'Docker', 'GitHub Actions'],
      images: ['assets/dentics-1.png', 'assets/dentics-2.png', 'assets/dentics-3.png', 'assets/dentics-4.png'],
    },
    {
      name: 'Middleware para marcadora láser industrial SUNINE K‑Series',
      year: '2026',
      description: 'Middleware en Node.js que implementa el protocolo propietario del fabricante (tramas ASCII con checksum sobre TCP/IP) para controlar de forma remota una máquina de marcado láser CO2 industrial. Incluye un editor visual en Angular (SVG) para posicionar, rotar y editar los objetos a marcar, y telemetría de producción en tiempo real mediante WebSockets.',
      technologies: ['Node.js', 'Angular', 'WebSockets', 'TCP/IP'],
      images: [],
    },
    {
      name: 'Sistema de gestión de tickets con definición de procesos',
      year: '2026',
      description: 'Aplicación web basada en microservicios para la gestión de tickets y definición de flujos de trabajo personalizados. Sistema escalable que permite configurar distintos tipos de tickets y procesos, más allá del soporte de TI. Incluye actualización de tickets en tiempo real, autenticación con Keycloak y despliegue con Docker y Kubernetes.',
      technologies: ['Spring Boot', 'Angular', 'WebSockets', 'Keycloak', 'Docker', 'Kubernetes', 'Microservicios'],
      images: [],
    },
    {
      name: 'Proyección de consumo de materia prima',
      year: '2026',
      description: 'Herramienta en Python que lee el historial de consumo desde SQL Server, clasifica cada material por importancia (ABC) y tipo de demanda, y elige el modelo de pronóstico con menor error histórico, incluido Croston para demanda intermitente. Entrega proyecciones mensuales, trimestrales, semestrales y anuales en Excel.',
      technologies: ['Python', 'Pandas', 'SQL Server'],
      images: ['assets/consumos-1.png'],
    },
    {
      name: 'Sistema de toma de inventario para materia prima',
      year: '2025',
      description: 'Plataforma que valida el inventario existente contra el inventario escaneado con pistolas lectoras de códigos de barras, extrayendo características de la materia prima y comparándolas con el peso real para verificar que las medidas sean correctas.',
      technologies: ['Node.js', 'Express', 'SQL Server', 'Angular'],
      images: [],
    },
    {
      name: 'Sistema de gestión de gimnasio',
      year: '2025',
      description: 'Aplicación web para administrar usuarios, membresías, seguimiento de peso, reservas de clases en tiempo real, ejercicios y rutinas personalizadas, con validaciones personalizadas y dos perfiles de usuario: administrador y cliente.',
      technologies: ['Angular', 'PostgreSQL', 'Spring Boot', 'WebSockets', 'Docker'],
      images: ['assets/proyecto4-1.png', 'assets/proyecto4-2.png', 'assets/proyecto4-3.png', 'assets/proyecto4-4.png'],
      githubFront: 'https://github.com/Rabedon1/fitclubAngular',
      githubBack: 'https://github.com/RansilvaV29/GimnasioBackend',
      preview: 'https://fitclubangular.onrender.com',
      adminCredentials: 'raul29247@gmail.com: admin1',
      userCredentials: 'user@gmail.com: admin'
    },
    {
      name: 'Página de información de una boda + visor de fotos',
      year: '2025',
      description: 'Página de información para una boda, con un carrusel de fotos, conteo regresivo para la fecha y una sección para que los invitados suban fotografías del evento.',
      technologies: ['Angular', 'Firebase'],
      images: ['assets/proyecto1-1.jpeg', 'assets/proyecto1-2.jpeg'],
      github: 'https://github.com/RansilvaV29/Boda-cristina-jorge',
      preview: 'https://boda-cristina-jorge.web.app/'
    },
    {
      name: 'Visor de fotos con búsqueda de rostros',
      year: '2025',
      description: 'Complemento del proyecto de información para la boda, que permite buscar fotos por rostros utilizando la inteligencia artificial de AWS Rekognition.',
      technologies: ['React', 'Node.js', 'AWS', 'Rekognition'],
      images: ['assets/proyecto1-3.jpeg', 'assets/proyecto1-4.jpeg'],
      github: 'https://github.com/RansilvaV29/frontend-visorfotos',
      preview: 'https://frontend-visorfotos.onrender.com/'
    },
    {
      name: 'Sistema de gestión de licorería',
      year: '2024',
      description: 'Aplicación web para administrar una licorería, con seguimiento de inventario, gestión de ventas y organización del catálogo de productos.',
      technologies: ['React', 'Express', 'PostgreSQL'],
      images: [],
    },
    {
      name: 'Recopilación de requisitos para sistema de asistencia del Club de Software',
      year: '2024',
      description: 'Participación en el equipo responsable de recopilar y analizar los requisitos para un sistema de gestión de asistencia del Club de Software de la universidad: entrevistas, encuestas y talleres colaborativos, y documentación de requisitos funcionales y no funcionales.',
      technologies: ['Elicitación de Requisitos', 'UML'],
      images: [],
    },
    {
      name: 'Máquina expendedora en C++',
      year: '2023',
      description: 'Máquina expendedora hecha en C++ con el fin de practicar estructuras de datos, con crédito y productos leídos desde archivos de texto y un crédito aleatorio generado en cada ejecución.',
      technologies: ['C++'],
      images: ['assets/proyecto2-2.png'],
      github: 'https://github.com/RansilvaV29/MaquinaExpendedora',
      preview: ''
    },
    {
      name: 'Ideart',
      year: '2022',
      description: 'Mi primer proyecto web, para un emprendimiento real: levantamiento de requisitos con el cliente y un CRUD básico sobre una base de datos SQL.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PostgreSQL'],
      images: ['assets/proyecto3-1.png'],
      github: 'https://github.com/Rabedon1/WEB-14766',
      preview: ''
    }
  ];
  /** Índice de imagen visible por proyecto (clave: nombre). */
  activeImage: Record<string, number> = {};
  intervalId?: ReturnType<typeof setInterval>;

  filteredProjects: Project[] = [];
  allTechnologies: string[] = [];
  selectedTechnology = 'all';

  ngOnInit() {
    // Más recientes primero; en el mismo año, los que tienen capturas van antes
    this.projects = [...this.projects].sort(
      (a, b) => Number(b.year) - Number(a.year) || Number(b.images.length > 0) - Number(a.images.length > 0),
    );
    this.projects.forEach(p => (this.activeImage[p.name] = 0));
    const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      this.intervalId = setInterval(() => {
        this.projects.forEach(p => {
          if (p.images.length > 1) {
            this.activeImage[p.name] = (this.activeImage[p.name] + 1) % p.images.length;
          }
        });
      }, 3500);
    }

    this.filteredProjects = this.projects;
    const counts = new Map<string, number>();
    this.projects.flatMap(p => p.technologies).forEach(t => counts.set(t, (counts.get(t) ?? 0) + 1));
    this.allTechnologies = [...counts.entries()]
      .filter(([, n]) => n > 1)
      .sort((a, b) => b[1] - a[1])
      .map(([t]) => t);
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  selectTechnology(tech: string) {
    this.selectedTechnology = tech;
    this.filteredProjects =
      tech === 'all' ? this.projects : this.projects.filter(p => p.technologies.includes(tech));
  }
}
