// Facts come from docs/RESUME.md. Used by the home page and /resume.

export const person = {
  name: 'Shailesh Adhikari',
  title: 'Lead Machine Learning Engineer',
  location: 'Kathmandu, Nepal',
  email: 'adk.shailesh@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shailesh-adhikari/',
  github: 'https://github.com/ShaileshAdhikari',
  resume: 'https://drive.google.com/file/d/1shgYCOYNjmaqaYtWkbt_kBsuLmj0bW_r/view?usp=drivesdk',
  statement:
    'I lead teams that take computer vision and generative AI from research to production.',
  summary:
    'I work on applied machine learning for sports, education and media at Olive Group. Before that I led a team of 20 engineers at TAI, working with partners in Japan and across Asia.',
};

export interface Role {
  org: string;
  url?: string;
  courseUrl?: string;
  title: string;
  period: string;
  place: string;
  points: string[];
}

export const roles: Role[] = [
  {
    org: 'Olive Group',
    url: 'https://www.linkedin.com/company/theolivegroup/',
    title: 'Lead Machine Learning Engineer',
    period: 'Sept 2023 to present',
    place: 'Dublin, Ireland and Kathmandu, Nepal',
    points: [
      'Lead applied research projects in computer vision and generative AI from start to finish, with a focus on scalable deployment and real-world performance.',
      'Lead a cross-functional engineering group serving sports, education and media, and mentor junior developers.',
    ],
  },
  {
    org: 'Technology and Intelligence (TAI)',
    url: 'https://www.linkedin.com/company/taigroup/',
    title: 'Senior Machine Learning Engineer',
    period: 'Sept 2022 to Aug 2023',
    place: 'Tokyo, Japan and Kathmandu, Nepal',
    points: [
      'Led a team of 20 engineers on AI projects, working closely with partners from Japan and other Asian countries.',
      'Contributed to applied and exploratory research across several areas of AI.',
    ],
  },
  {
    org: 'Rasello',
    url: 'https://www.linkedin.com/company/rasello/',
    title: 'Data Analyst to Machine Learning Engineer',
    period: 'Nov 2020 to Aug 2022',
    place: 'Dar es Salaam, Tanzania',
    points: [
      'Progressed from intern to Machine Learning Engineer, contributing to projects in data analysis and model development.',
      'Worked with a team across Africa and the U.S., and mentored interns and junior engineers.',
    ],
  },
];

export const teaching = {
  org: 'Skill Shikshya',
  url: 'https://skillshikshya.com/',
  courseUrl: 'https://skillshikshya.com/courses/data-science-machine-learning-course-in-nepal',
  title: 'Data Science and Machine Learning Instructor',
  period: 'Mar 2023 to present',
  place: 'Kathmandu, Nepal',
  points: [
    'Teach an intermediate course on Python and machine learning, covering computer vision, natural language processing and time series forecasting.',
    'Set up a structured apprenticeship program that trains new machine learning engineers and tracks their progress.',
    'Write the lesson plans, readings, assignments and projects.',
  ],
} satisfies Role;

export const skills = [
  { group: 'Machine learning', items: ['PyTorch', 'TensorFlow', 'Scikit-learn'] },
  { group: 'Languages', items: ['Python', 'R', 'JavaScript'] },
  { group: 'Services and web', items: ['FastAPI', 'Flask', 'Next.js'] },
  { group: 'Cloud', items: ['AWS', 'SageMaker', 'S3', 'EC2', 'Azure'] },
  { group: 'Data', items: ['MySQL', 'MongoDB', 'Neo4j'] },
  { group: 'Working tools', items: ['Linux', 'Docker', 'Git'] },
];

export const education = [
  {
    name: "Master's in Computer Engineering",
    org: 'EEC, Pokhara University',
    period: 'Nov 2026 to present',
  },
  {
    name: "Bachelor's in Computer Engineering",
    org: 'Kathmandu University',
    period: 'Aug 2016 to Sept 2020',
    note: 'CGPA 3.48/4',
  },
];

export const certifications = [
  {
    name: 'Microdegree in Machine Learning',
    org: 'Fusemachines',
    period: 'July 2022',
    url: 'https://drive.google.com/file/d/1_8nOtxZlrmZf2XhE-BZ9qkByb2uAI73Q/view?usp=drivesdk',
  },
  {
    name: 'Data, Data, Everywhere',
    org: 'Google Data Analytics, Coursera',
    period: 'July 2021',
    url: 'https://coursera.org/share/473f8637428995ea72e74dfdfd3129be',
  },
  {
    name: 'Hands-on Covid-19 Data Analysis and Visualization',
    org: 'Udemy',
    period: 'Sept 2020',
    url: 'https://www.udemy.com/certificate/UC-74a7d948-afe2-4580-8c08-21b14f4d6f29',
  },
  {
    name: 'AI Expo Nepal, project exhibitor',
    org: 'Fusemachines and AI for Development Nepal',
    period: 'Aug 2019',
  },
];
