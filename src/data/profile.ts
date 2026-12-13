export const profile = {
  name: 'Nigel Shen',
  role: 'PhD Candidate in CSE',
  institution: 'Massachusetts Institute of Technology',
  homeIntro:
    'I study high order numerical methods for partial differential equations defined on irregular and deformable domains, and apply them to simulate complex physical problems such as fluid-structure interactions 🐳, plasma physics ☀️ and wave propagation 🌊. I am very fortunate to be advised by [Prof. Wim van Rees](https://vanreeslab.mit.edu/) during my PhD study. I also have collaboration with many amazing researchers across [MIT](https://web.mit.edu/) and the [Flatiron Institute](https://www.simonsfoundation.org/flatiron/).',
  shortResearch:
    'I study numerical methods for partial differential equations. I am interested in developing high order embedded boundary methods and immersed methods using advanced finite difference, discontinuous Galerkin and spectral discretizations. I am fortunate to be advised by Prof. Wim van Rees during my PhD study.',
  biography:
    'I am a PhD student focusing on numerical methods for PDEs and their applications in fluid dynamics. My research bridges mathematical theory and practical computation, with current work on high-order immersed finite difference, discontinuous Galerkin, and spectral methods for irregular domains. I am fortunate to be advised by Prof. Wim van Rees at MIT.',
  advisor: 'Prof. Wim van Rees',
  email: 'shen827@mit.edu',
  links: {
    github: 'https://github.com/Nigel-Shen',
    scholar: 'https://scholar.google.com/citations?user=1TIG2qwAAAAJ&hl=zh-CN',
  },
  cv: {
    pdfPath: '/cv/Nigel_Shen_CV.pdf' as string | null,
    lastUpdated: '2026-12-13',
  },
  timeline: [
    {
      period: '2025 - Present',
      title: 'Ph.D. Student',
      description: '[Computational Science & Engineering](https://cse.mit.edu/) at MIT',
    },
    {
      period: 'Summer 2024 & 2025',
      title: 'Graduate Research Assistant',
      description: '[Flatiron Institute](https://www.simonsfoundation.org/flatiron/)',
    },
    {
      period: '2023 - 2025',
      title: 'S.M. Student',
      description: '[Computational Science & Engineering](https://cse.mit.edu/) at MIT',
    },
    {
      period: '2019 - 2023',
      title: 'Undergraduate Student',
      description: 'Mathematics at [NYU Courant](https://math.nyu.edu/dynamic/)',
    },
  ],
  honors: [
    {
      title: 'Hollis Cooley Memorial Prize',
      institution: 'NYU Courant',
      year: '2023',
    },
    {
      title: 'Magna Cum Laude',
      institution: 'NYU',
      year: '2023',
    },
  ],
  skills: ['Julia', 'Python', 'MATLAB', 'LaTeX', 'Markdown', 'Java'],
};
