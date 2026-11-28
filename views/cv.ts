export type WorkExp = {
  company: string
  title: string
  location: string
  startYear: number
  endYear?: number
  description: string
}

export type Education = {
  institution: string
  degree: string
  startYear: number
  endYear: number
}

export const cv = {
  name: 'Xiaoxing Hu',
  email: 'work@xiaoxing.dev',
  github: 'xiaoxinghu',
  intro:
    'I am a full-stack software engineer with over 15 years of professional experience. I focus on delivering high-quality software that is practical, testable, and maintainable.',
  workExps: [
    {
      company: 'nib group',
      title: 'Senior Software Engineer',
      location: 'Auckland',
      startYear: 2019,
      description:
        'Led delivery of nibApply for adviser sales in New Zealand, integrating new life products into legacy platforms and handling complex third-party integrations.'
    },
    {
      company: 'Fiserv',
      title: 'Software Engineer in Test (Tech Lead)',
      location: 'Auckland',
      startYear: 2013,
      endYear: 2019,
      description:
        'Built and led automation frameworks for mobile banking applications, improving release confidence, speed, and quality.'
    },
    {
      company: 'Sinosoft',
      title: 'Senior Software Engineer',
      location: 'Beijing',
      startYear: 2007,
      endYear: 2011,
      description:
        'Led a small engineering team across data processing systems and performance-critical Linux deployments.'
    }
  ] as WorkExp[],
  educations: [
    {
      institution: 'University of Auckland',
      degree: 'Master, Software Engineering',
      startYear: 2012,
      endYear: 2013
    },
    {
      institution: 'Liaoning University',
      degree: "Bachelor's degree, Computer Science",
      startYear: 2003,
      endYear: 2007
    }
  ] as Education[]
}
