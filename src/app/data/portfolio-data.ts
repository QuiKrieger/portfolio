export interface Profile {
  name: string;
  role: string;
  location: string;
  intro: string;
  email: string;
  links: { label: string; url: string }[];
}

export const PROFILE: Profile = {
  name: 'Larisa Smart',
  role: 'Junior Software-Developer',
  location: 'Stuttgart, Deutschland',
  intro:
    'Ich bin Fachinformatiker für Anwendungsentwicklung mit Schwerpunkt auf C#/.NET und SQL. ' +
    'Mich interessieren praxisnahe Softwarelösungen, Datenbankthemen und die Verbindung von Backend und Frontend. ' +
    'Dabei lege ich Wert auf saubere Lösungen, kontinuierliches Lernen und eine strukturierte Arbeitsweise.',
  email: 'larisa.smart@googlemail.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/quikrieger' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/larisa-smart' },
  ],
};

export interface ExperienceEntry {
  period: string;
  title: string;
  company: string;
  description: string;
  stack?: string[];
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    period: '2026 — heute',
    title: 'Junior Developer',
    company: 'QUIBIQ GmbH',
    description:
      'Weiterentwicklung und Pflege von Softwarelösungen mit C# und .NET. ' +
      'Projektmanagement mit Jira und Azure DevOps, agile Arbeitsweise nach Scrum und Kanban sowie Projektplanung mit Gantt-Diagrammen. ' +
      'Arbeit mit SQL-Datenbanken, Git und Microsoft Azure sowie Softwaretests und technischer Dokumentation.',
    stack: ['C#', '.NET', 'SQL', 'Git', 'Microsoft Azure', 'Azure AI Services', 'Jira', 'Azure DevOps', 'HTML', 'CSS'],
  },
  {
    period: '2023 — 2026',
    title: 'Ausbildung zum Fachinformatiker für Anwendungsentwicklung',
    company: 'QUIBIQ GmbH',
    description:
      'Mitarbeit an Softwarelösungen und Kundenprojekten mit C# und .NET. ' +
      'Entwicklung und Pflege von Datenbankanwendungen, Erstellung von SQL-Abfragen, ' +
      'Integration von Azure AI Services sowie Durchführung von Softwaretests und technischer Dokumentation.',
    stack: ['C#', '.NET', 'SQL', 'Git', 'Microsoft Azure', 'Azure AI Services', 'HTML', 'CSS'],
  },
];

export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  { category: 'Sprachen', items: ['C#', 'SQL'] },
  { category: 'Frontend', items: ['HTML', 'CSS', 'WordPress'] },
  { category: 'Frameworks', items: ['.NET', 'Angular (Grundlagen)'] },
  { category: 'Cloud & AI', items: ['Microsoft Azure', 'Azure AI Services'] },
  { category: 'Tools', items: ['Git', 'Visual Studio', 'Jira', 'Azure DevOps'] },
  { category: 'Praxis', items: ['Softwaretests', 'Technische Dokumentation', 'Projektmanagement', 'Scrum', 'Kanban', 'Gantt'] },
];

export interface Project {
  name: string;
  description: string;
  url?: string;
}

export const PROJECTS: Project[] = [
{
  name: 'Pixel Lounge',
  description: 'Selbst gehostetes Gaming-Community-Portal in PHP ohne Framework: Mitglieder verwalten ihre Konsolen und eine Spiele-Bibliothek (spiele ich, Backlog, durchgespielt), finden andere Spieler und tauschen sich im Forum aus. Mit Admin-Bereich, CSRF-Schutz, Rate-Limits und 178 automatisierten Tests.',
  url: 'https://github.com/quikrieger/acp-panel',
},
{
  name: 'Kontaktverwaltung',
  description: 'Anwendung zur Verwaltung einer Kontaktliste: Kontakte lassen sich anlegen und werden als Datenbankeinträge gespeichert.',
  url: 'https://github.com/quikrieger/Kontakte',
},
];