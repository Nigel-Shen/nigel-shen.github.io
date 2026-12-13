/**
 * Structured CV content rendered by src/pages/cv.astro.
 * Keep in sync with the downloadable PDF in public/cv/.
 */

export interface CvEntry {
  title: string;
  period: string;
  subtitle?: string;
  detail?: string;
}

export const cv = {
  summary:
    'PhD student in Computational Science and Engineering at MIT. I develop high-order accurate numerical solvers for partial differential equations, with applications to fluid dynamics and plasma physics, specializing in immersed finite difference, discontinuous Galerkin, spectral, and particle-in-cell methods.',

  education: [
    {
      title: 'Massachusetts Institute of Technology',
      period: 'Expected 2028–2029',
      subtitle: 'Ph.D., Computational Science & Engineering',
    },
    {
      title: 'Massachusetts Institute of Technology',
      period: 'May 2025',
      subtitle: 'S.M., Computational Science & Engineering',
      detail: 'GPA 4.9 / 5.0',
    },
    {
      title: 'New York University',
      period: 'May 2023',
      subtitle: 'B.A. magna cum laude, Mathematics with departmental honors',
      detail: 'GPA 3.93 / 4.0',
    },
  ] satisfies CvEntry[],

  research: [
    {
      title: 'Spectrally accurate PDE solvers on arbitrary domains',
      period: 'Oct 2025–Present',
      subtitle: 'With Dan Fortunato, Keaton Burns, and Wim van Rees',
      detail:
        'Proposed an apodized spectral method for hyperbolic PDEs on arbitrary domains with provable energy stability and spectral accuracy; applications include wave propagation, electromagnetism, and fluid dynamics.',
    },
    {
      title: 'Interface-coupled multiphysics simulation',
      period: 'Jan 2025–Present',
      subtitle: 'Graduate Research Assistant · Advisor: Wim van Rees',
      detail:
        'Developed a fourth-order strongly coupled immersed interface method for fluid–structure interaction, validated on tumbling ellipses and elastic rods immersed in fluids.',
    },
    {
      title: 'Flatiron Institute, Simons Foundation',
      period: 'May–Aug 2024 & 2025',
      subtitle: 'Summer Research Associate · Advisors: Andrew Giuliani, Dan Fortunato, Marsha Berger',
      detail:
        'Developed a high-order discontinuous Galerkin solver for elliptic PDEs on irregular cut-cell domains with state redistribution stabilization, using multigrid-preconditioned conjugate gradient for fast linear solves.',
    },
    {
      title: 'Interpolating wavelet transforms on arbitrary domains',
      period: 'Sep 2023–Mar 2026',
      subtitle: 'Graduate Research Assistant · Advisor: Wim van Rees',
      detail:
        'Designed high-order, efficient, information-preserving wavelet transforms on irregular domains and integrated them with the immersed interface method for adaptive-resolution simulations.',
    },
    {
      title: 'Energy-conserving particle-in-cell method',
      period: 'Jan 2022–Aug 2024',
      subtitle: 'Undergraduate Research Assistant · Advisors: Antoine Cerfon, Sriramkrishnan Muralikrishnan',
      detail:
        'Proposed a particle-in-Fourier method for free-space and Dirichlet boundary conditions and proved conservation of charge, momentum, and total energy.',
    },
  ] satisfies CvEntry[],

  publications: [
    {
      authors: 'C. Shen, D. Fortunato, K. Burns, W. van Rees',
      title: 'Apodized spectral methods for hyperbolic PDEs on smooth irregular domains with energy stability',
      venue: 'Submitted to SIAM Journal on Scientific Computing',
      year: '2026',
    },
    {
      authors: 'C. Shen, W. van Rees',
      title: 'Wavelet-based grid adaptation with consistent treatment of high-order sharp immersed geometries',
      venue: 'Submitted to Journal of Scientific Computing',
      year: '2026',
    },
    {
      authors: 'X. Ji, C. Shen, W. van Rees',
      title:
        'A fourth order sharp immersed method for the incompressible Navier–Stokes equations with stationary and moving boundaries and interfaces',
      venue: 'Journal of Computational Physics',
      year: '2026',
    },
    {
      authors: 'C. Shen, A. Cerfon, S. Muralikrishnan',
      title: 'A particle-in-Fourier method with energy conservation for non-periodic boundary conditions',
      venue: 'Journal of Computational Physics',
      year: '2024',
    },
  ],

  honors: [
    { title: 'MIT CCSE College of Computing PhD Fellowship', period: 'Sep 2026–May 2027' },
    {
      title: 'Hollis Cooley Memorial Prize, Courant Institute',
      period: 'May 2023',
      detail: 'One recipient per year, for excellence and exceptional promise in mathematics.',
    },
    { title: 'Meritorious Winner (top 7%), Mathematical Contest in Modeling', period: '2022' },
    { title: "Dean's List, NYU Tandon / College of Arts & Science", period: '2019–2022' },
    { title: 'NYU AM-SURE Fellowship', period: 'May–Aug 2022' },
    { title: 'NYU UGSRP Fellowship', period: 'May–Aug 2020' },
  ] satisfies CvEntry[],

  teaching: [
    {
      title: 'Teaching Assistant, MIT 2.086 Numerical Methods for Engineers',
      period: 'Sep 2025–May 2026',
      detail:
        'Held office hours, labs, and student interviews; designed homework rubrics, graded coursework, and helped manage course logistics.',
    },
  ] satisfies CvEntry[],

  presentations: [
    { title: 'MIT MERE 2026, MIT Department of Mechanical Engineering', period: 'Mar 2026' },
    { title: 'SIAM CSE 2025, Fort Worth, TX', period: 'Mar 2025' },
    { title: 'MIT CCSE Retreat 2024', period: 'Oct 2024' },
    { title: 'NYU AM-SURE 2022, Courant Institute', period: 'Jul 2022' },
    { title: 'NYU UGSRP 2020, NYU Tandon (online)', period: 'Aug 2020' },
  ] satisfies CvEntry[],

  skills: [
    { label: 'Proficient', items: ['Python', 'Julia', 'MATLAB', 'Java'] },
    { label: 'Intermediate', items: ['C++', 'Scheme'] },
    { label: 'Tools', items: ['LaTeX', 'Markdown'] },
    { label: 'Languages', items: ['Mandarin Chinese (native)', 'English (fluent)'] },
  ],
};
