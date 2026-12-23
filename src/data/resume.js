// Content mirrors my (EC) latest resume/ .pdf.
// Wondering if a CV is necessary
export const resume = {
  name: 'Ethan H.R. Cox',
  contact: [
    { label: 'ecox46@gatech.edu', href: 'mailto:ecox46@gatech.edu' },
    {
      label: 'linkedin.com/in/ethan-hr-cox',
      href: 'https://www.linkedin.com/in/ethan-hr-cox/',
    },
    { label: 'kenjatochi.github.io', href: 'https://kenjatochi.github.io/' },
  ],
  education: [
    {
      school: 'Georgia Institute of Technology',
      detail: ', OMSCS',
      programs: [
        {
          degree:
            'Master of Science in Computer Science, Human Computer Interaction',
        },
      ],
    },
    {
      school: 'Georgia Southern University',
      detail: ', Statesboro, Georgia',
      programs: [
        {
          degree: 'Bachelor of Science in Computer Science',
          details: 'July 2026, GPA: 3.89,',
          honors: 'Magna Cum Laude',
        },
        {
          text: 'Certification: Game Programming',
        },
      ],
    },
  ],
  skillGroups: [
    {
      label: 'Programming Languages:',
      items: 'Java, Python, HTML, CSS, GDScript, Linux, C#',
    },
    {
      label: 'Software & Tools:',
      items:
        'JGRASP, Unity, Godot, GitHub, Visual Studio, Microsoft Office, FlashPrint, Autodesk Fusion, Ultimaker Cura, Blender, Wireshark, Formspree',
    },
  ],
  projectExperience: [
    {
      title: 'Portfolio Website',
      meta: 'React, Vite, Tailwind CSS',
      date: 'April 2025 - Present',
      bullets: [
        'Built a responsive multipage portfolio website and automated builds and deployment to Github',
        'Implemented light/dark themes, project pages, and a formspree contact form',
      ],
    },
    {
      title: 'LATTIS',
      meta: 'Python | Capstone Project in Visual Studio (limited description)',
      date: 'May 2026 - July 2026',
      bullets: [
        'Developed core training and detection scripts, using YOLOv8 and BoT-SORT',
        'Compiled upwards of 350 GBs or 300,000 images for training purposes using Roboflow',
        'Created a customizable detection writer to customize orientation and RGB values in real time',
      ],
    },
    {
      title: 'Credit Card Fraud Detection',
      meta: 'Machine Learning | Python, PyTorch',
      date: 'February 2026 - May 2026',
      bullets: [
        'Load and preprocess Kaggle credit card dataset, split into training, validation, and test sets with stratified sampling to maintain class balance',
        'Evaluated model performance with classification report and confusion matrix, focusing on precision, recall, and F1-score to optimize fraud detection',
      ],
    },
    {
      title: 'Arms Race',
      meta: 'GDScript | Godot (2D platform fighter / Super Smash-style)',
      date: 'August 2025 - December 2025',
      bullets: [
        'Architected UI systems with pause menus, settings panels, and audio sliders',
        'Built round system with timers and randomized rule logic for scalable gameplay',
        'Integrated multiple maps and designed character upgrade framework',
      ],
    },
  ],
  workExperience: [
    {
      title: '402nd Software Engineering Group',
      meta: 'Computer Scientist | Warner Robins, GA',
      date: 'July 2026 - Present',
      bullets: [
        'Completed two temporary duty assignments (TDYs): testing event and project research visit',
        'Became one of the teams fastest growing contributors, independently completing a dozen tickets',
      ],
    },
    {
      title: 'Cox 3-D Prints',
      href: 'https://www.cox3dprints.com/',
      meta: 'Personal Business | Sole Proprietor',
      date: 'January 2023 - January 2025',
      bullets: [
        'Founded a 3D printing business with partnerships at local colleges.',
        'Built outreach tools using Google Domains and Google Sites to drive business growth.',
      ],
    },
  ],
  activities: [
    {
      title: 'Sweg Force',
      meta: 'New Employee Officer',
      date: 'December 2026 - Present',
    },
    {
      title: 'Association for Computing Machinery',
      meta: 'Marketer',
      date: 'August 2024 - August 2026',
      bullets: [
        'Manage promotional campaigns across 3 channels, doubling student meeting attendance',
      ],
    },
    {
      title: 'George Anne Media Group',
      meta: 'Reflector Staff',
      date: 'March 2025 - May 2025',
      bullets: [
        'Expanded email outreach database by 10,000+ contacts; earned $1,000+ commission.',
      ],
    },
  ],
  awards: [
    {
      label: "President's List:",
      detail:
        'Georgia Southern University, Fall 2025, Fall 2024; South Georgia State College, Spring 2023, Fall 2022',
    },
    {
      label: "Dean's List:",
      detail:
        'Georgia Southern University, Spring 2026; South Georgia State College, Spring 2024, Fall 2023',
    },
    {
      label: 'Academic Honors List:',
      detail: 'South Georgia State College, Summer 2024, Summer 2023',
    },
    {
      label: 'Remote Pilot Certification Part 107:',
      detail: 'Federal Aviation Administration, May 2023 - August 2027',
    },
  ],
}
