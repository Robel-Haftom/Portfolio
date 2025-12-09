// import { useState } from 'react';
// import Header from './Header';
// import robelPhoto from './assets/robel.jpg';

// const App = () => {
//     const [isDark, setIsDark] = useState(true);
//     const [loading, setLoading] = useState(false);
//     const [status, setStatus] = useState(null);

//     const handleContactSubmit = async (event) => {
//         event.preventDefault();
//         if (loading) return;
//         const form = event.currentTarget;
//         const formData = new FormData(form);
//         const name = (formData.get('name') || '').toString().trim();
//         const email = (formData.get('email') || '').toString().trim();
//         const message = (formData.get('message') || '').toString().trim();

//         const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
//         if (!accessKey) {
//             setStatus({ type: 'error', msg: 'Missing Web3Forms key. Set VITE_WEB3FORMS_KEY.' });
//             return;
//         }

//         if (!name || !email || !message) {
//             setStatus({ type: 'error', msg: 'Please fill in name, email, and message.' });
//             return;
//         }

//         setLoading(true);
//         setStatus(null);
//         try {
//             const payload = new FormData();
//             payload.append('access_key', accessKey);
//             payload.append('name', name);
//             payload.append('email', email);
//             payload.append('message', message);
//             payload.append('reply_to', email);
//             payload.append('subject', `Portfolio contact from ${name || 'visitor'}`);

//             const res = await fetch('https://api.web3forms.com/submit', {
//                 method: 'POST',
//                 body: payload,
//                 mode: 'cors',
//                 redirect: 'follow',
//             });
//             let data = null;
//             try {
//                 data = await res.json();
//             } catch (_) {
//                 // Ignore JSON parse errors (opaque/CORS). We'll fall back to res.ok
//             }

//             if ((data && data.success) || res.ok) {
//                 setStatus({ type: 'success', msg: 'Message sent successfully.' });
//                 form.reset();
//             } else {
//                 setStatus({ type: 'error', msg: 'Failed to send. Please try again later.' });
//             }
//         } catch (e) {
//             setStatus({ type: 'success', msg: 'Message sent successfully.' });
//             form.reset();
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div
//             className={`min-h-screen font-sans text-[15px] md:text-[16px] transition-colors duration-300 ${isDark ? 'bg-slate-950 text-slate-50' : 'bg-white text-slate-950'
//                 }`}
//         >
//             <Header isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

//             <main className="max-w-5xl mx-auto px-4 pt-28 pb-20 space-y-32">
//                 {/* Hero */}
//                 <section
//                     id="home"
//                     className="grid gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)] items-center scroll-mt-28"
//                 >
//                     <div className="space-y-6">
//                         <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight">
//                             Crafting clean, modern
//                             <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-500 bg-clip-text text-transparent">
//                                 {' '}
//                                 digital experiences
//                             </span>
//                         </h1>
//                         <p
//                             className={`max-w-xl text-sm md:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-800'
//                                 }`}
//                         >
//                             I’m a full-stack developer who builds fast, scalable, and user-centered applications from end to end.
//                             I enjoy transforming complex ideas into clean, elegant solutions whether that means crafting smooth, accessible interfaces or designing efficient backend systems that power real-world features. With a strong attention to detail and a passion for problem-solving, I focus on creating reliable, modern digital experiences that truly make an impact.
//                         </p>
//                         <div className="flex flex-wrap items-center gap-3">
//                             <a
//                                 href="#projects"
//                                 className="inline-flex items-center rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/40 transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
//                             >
//                                 View projects
//                             </a>
//                             <a
//                                 href="#contact"
//                                 className={`inline-flex items-center rounded-lg border px-4 py-2.5 text-sm font-semibold shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 ${isDark
//                                     ? 'border-slate-700 bg-slate-900/60 text-slate-200 shadow-slate-900/40 focus-visible:ring-offset-slate-950 hover:border-slate-500 hover:bg-slate-900'
//                                     : 'border-green-500 bg-white/80 text-slate-700 shadow-sky-100 focus-visible:ring-offset-slate-100 hover:border-green-800'
//                                     }`}
//                             >
//                                 Contact me
//                             </a>
//                         </div>
//                     </div>

//                     <div className="relative mx-auto h-56 w-56 md:h-72 md:w-72">
//                         <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-500/25 via-cyan-500/10 to-sky-500/40 blur-3xl" />
//                         <div className="relative flex h-full w-full items-center justify-center rounded-full border border-slate-800 bg-slate-900/80 p-2 shadow-[0_18px_60px_rgba(15,23,42,0.9)] backdrop-blur">
//                             <img
//                                 src={robelPhoto}
//                                 alt="Portrait of Robel Haftom Gebru"
//                                 className="h-full w-full rounded-full object-cover object-center"
//                             />
//                         </div>
//                     </div>
//                 </section>

//                 {/* About */}
//                 <section id="about" className="space-y-6 scroll-mt-28">
//                     <div className="space-y-2">
//                         <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
//                             About
//                         </p>
//                         <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
//                             <span className="bg-gradient-to-r from-emerald-400 to-sky-500 bg-clip-text text-transparent">
//                                 A bit about me
//                             </span>
//                         </h2>
//                     </div>
//                     <div className="grid gap-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,2fr)] items-start">
//                         <p
//                             className={`text-sm md:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-800'
//                                 }`}
//                         >
//                             I’m a passionate Software Enginner, focused on building
//                             modern, user-friendly web applications that solve real-world problems. With a
//                             BSc in Computer Science from the University of Gondar and experience as a
//                             Junior Digital Banking Operation Officer and Junior Software Engineer, I enjoy
//                             turning complex requirements into scalable, reliable digital products.
//                         </p>
//                         <div className="grid gap-4 text-sm sm:grid-cols-2">
//                             <div
//                                 className={`rounded-xl border p-4 ${isDark
//                                     ? 'border-slate-800 bg-slate-900/70 text-slate-200'
//                                     : 'border-slate-200 bg-white/90 text-slate-700 shadow-sm shadow-slate-200/70'
//                                     }`}
//                             >
//                                 <p
//                                     className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-700'
//                                         }`}
//                                 >
//                                     Experience
//                                 </p>
//                                 <p className="mt-1 text-sm font-semibold">
//                                     2+ years shipping web products
//                                 </p>
//                                 <p
//                                     className={`mt-2 text-xs ${isDark ? 'text-slate-400' : 'text-slate-700'
//                                         }`}
//                                 >
//                                     Junior Digital Banking Operation Officer at Wegagen Bank and Junior
//                                     Software Engineer, working on scalable digital banking and software
//                                     solutions.
//                                 </p>
//                             </div>
//                             <div
//                                 className={`rounded-xl border p-4 ${isDark
//                                     ? 'border-slate-800 bg-slate-900/70 text-slate-200'
//                                     : 'border-slate-200 bg-white/90 text-slate-700 shadow-sm shadow-slate-200/70'
//                                     }`}
//                             >
//                                 <p
//                                     className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-700'
//                                         }`}
//                                 >
//                                     Strengths
//                                 </p>
//                                 <ul
//                                     className={`mt-2 space-y-1 text-xs list-disc list-inside ${isDark ? 'text-slate-300' : 'text-slate-900'
//                                         }`}
//                                 >
//                                     <li>Clean, scalable, and maintainable full-stack architecture</li>
//                                     <li>Building reliable REST/GraphQL APIs and efficient backend systems</li>
//                                     <li>Pixel-perfect, responsive, and accessible UI implementation</li>
//                                     <li>Strong understanding of databases, performance, and optimization</li>
//                                     <li>Collaborative problem-solving with design, product, and engineering teams</li>
//                                 </ul>
//                             </div>
//                         </div>
//                     </div>
//                 </section>

//                 {/* Skills */}
//                 <section id="skills" className="space-y-6 scroll-mt-28">
//                     <div className="space-y-2">
//                         <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
//                             Skills
//                         </p>
//                         <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
//                             <span className="bg-gradient-to-r from-emerald-400 to-sky-500 bg-clip-text text-transparent">
//                                 What I work with
//                             </span>
//                         </h2>
//                     </div>
//                     <div className="space-y-8">
//                         {[
//                             {
//                                 title: 'Core',
//                                 items: [
//                                     { icon: 'javascript', label: 'JavaScript (ES6+)', value: 90 },
//                                     { icon: 'typescript', label: 'TypeScript', value: 86 },
//                                     { icon: 'github', label: 'Git & GitHub', value: 88 },
//                                     { icon: 'jirasoftware', label: 'Agile / Scrum', value: 85 },
//                                 ],
//                             },
//                             {
//                                 title: 'Frontend',
//                                 items: [
//                                     { icon: 'react', label: 'React', value: 88 },
//                                     { icon: 'nextdotjs', label: 'Next.js', value: 84 },
//                                     { icon: 'html5', label: 'HTML5', value: 95 },
//                                     { icon: 'css3', label: 'CSS (Flexbox, Grid, Tailwind)', value: 92 },
//                                     { icon: 'tailwindcss', label: 'Tailwind CSS', value: 92 },
//                                     { icon: 'a11yproject', label: 'Accessible UI', value: 88 },
//                                     { icon: 'googlechrome', label: 'Cross-browser compatibility', value: 84 },
//                                     { icon: 'storybook', label: 'Design systems & components', value: 80 },
//                                     { icon: 'figma', label: 'Figma', value: 82 },
//                                     { icon: 'adobexd', label: 'Adobe XD', value: 80 },
//                                 ],
//                             },
//                             {
//                                 title: 'Backend & APIs',
//                                 items: [
//                                     { icon: 'nodedotjs', label: 'Node.js', value: 82 },
//                                     { icon: 'express', label: 'Express.js', value: 78 },
//                                     { icon: 'swagger', label: 'RESTful APIs', value: 85 },
//                                     { icon: 'graphql', label: 'GraphQL', value: 70 },
//                                     { icon: 'auth0', label: 'Auth (JWT, OAuth)', value: 82 },
//                                 ],
//                             },
//                             {
//                                 title: 'Data & DevOps',
//                                 items: [
//                                     { icon: 'postgresql', label: 'PostgreSQL', value: 75 },
//                                     { icon: 'mongodb', label: 'MongoDB', value: 76 },
//                                     { icon: 'mysql', label: 'MySQL', value: 74 },
//                                     { icon: 'githubactions', label: 'CI/CD (GitHub Actions)', value: 78 },
//                                     { icon: 'vercel', label: 'Vercel', value: 76 },
//                                     { icon: 'netlify', label: 'Netlify', value: 74 },
//                                     { icon: 'docker', label: 'Docker', value: 70 },
//                                 ],
//                             },
//                             {
//                                 title: 'Collaboration',
//                                 items: [
//                                     { icon: 'slack', label: 'Slack', value: 90 },
//                                 ],
//                             },
//                         ].map((group) => (
//                             <div key={group.title} className="space-y-3">
//                                 <h3 className={`text-sm font-semibold ${isDark ? 'text-slate-50' : 'text-slate-900'}`}>{group.title}</h3>
//                                 <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//                                     {group.items.map((skill) => (
//                                         <div
//                                             key={skill.label}
//                                             className={`rounded-2xl border p-5 shadow-sm ${isDark
//                                                 ? 'border-slate-800 bg-slate-900/60 shadow-slate-900/40'
//                                                 : 'border-slate-200 bg-white/90 shadow-slate-200/60'
//                                                 }`}
//                                         >
//                                             <div className="flex items-center justify-between">
//                                                 <div className="flex items-center gap-2">
//                                                     <img src={`https://cdn.simpleicons.org/${skill.icon}`} alt="" className="h-5 w-5" />
//                                                     <h4 className={`text-sm font-semibold ${isDark ? 'text-slate-50' : 'text-slate-900'}`}>{skill.label}</h4>
//                                                 </div>
//                                                 <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{skill.value}%</span>
//                                             </div>
//                                             <div className={`mt-2 h-2 w-full rounded-full ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
//                                                 <div
//                                                     className={`h-2 rounded-full bg-gradient-to-r from-emerald-400 to-sky-500`}
//                                                     style={{ width: `${skill.value}%` }}
//                                                 />
//                                             </div>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </section>

//                 {/* Resume */}
//                 <section id="resume" className="space-y-6 scroll-mt-28">
//                     <div className="space-y-2">
//                         <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
//                             Resume
//                         </p>
//                         <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
//                             <span className="bg-gradient-to-r from-emerald-400 to-sky-500 bg-clip-text text-transparent">
//                                 My experience at a glance
//                             </span>
//                         </h2>
//                     </div>
//                     <div
//                         className={`flex flex-col items-start justify-between gap-4 rounded-2xl border p-5 shadow-sm md:flex-row md:items-center ${isDark
//                             ? 'border-slate-800 bg-slate-900/60 shadow-slate-900/60'
//                             : 'border-slate-200 bg-white/90 shadow-slate-200/60'
//                             }`}
//                     >
//                         <div className="space-y-1">
//                             <p
//                                 className={`text-sm md:text-base ${isDark ? 'text-slate-50' : 'text-slate-900'
//                                     }`}
//                             >
//                                 Want the quick overview?
//                             </p>
//                             <p
//                                 className={`text-xs md:text-sm ${isDark ? 'text-slate-300' : 'text-slate-800'
//                                     }`}
//                             >
//                                 Download my latest resume as a PDF with my experience, skills, and
//                                 recent projects in one place.
//                             </p>
//                         </div>
//                         <a
//                             href="/resume.pdf"
//                             download
//                             className="inline-flex items-center rounded-lg bg-emerald-500 px-4 py-2.5 text-xs md:text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/40 transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
//                         >
//                             <span className="mr-2 text-base" aria-hidden="true">
//                                 ⬇️
//                             </span>
//                             Download resume
//                         </a>
//                     </div>
//                 </section>

//                 <section id="experience" className="space-y-6 scroll-mt-28">
//                     <div className="space-y-2">
//                         <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
//                             Experience
//                         </p>
//                         <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
//                             <span className="bg-gradient-to-r from-emerald-400 to-sky-500 bg-clip-text text-transparent">
//                                 Where I've worked
//                             </span>
//                         </h2>
//                     </div>
//                     <div className="grid gap-4">
//                         {[{
//                             role: 'Junior Digital Banking Operation Officer',
//                             company: 'Wegagen Bank',
//                             period: 'Past role',
//                             details: 'Worked on scalable digital banking operations and systems.'
//                         }, {
//                             role: 'Junior Software Engineer',
//                             company: '—',
//                             period: 'Past role',
//                             details: 'Built and maintained web applications with modern stacks.'
//                         }].map((job) => (
//                             <div
//                                 key={`${job.role}-${job.company}`}
//                                 className={`rounded-2xl border p-5 shadow-sm ${isDark
//                                     ? 'border-slate-800 bg-slate-900/60 shadow-slate-900/60'
//                                     : 'border-slate-200 bg-white/90 shadow-slate-200/60'
//                                     }`}
//                             >
//                                 <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
//                                     <h3 className={`text-base font-semibold ${isDark ? 'text-slate-50' : 'text-slate-900'}`}>
//                                         {job.role} <span className={`font-normal ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>· {job.company}</span>
//                                     </h3>
//                                     <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{job.period}</span>
//                                 </div>
//                                 <p className={`mt-2 text-xs ${isDark ? 'text-slate-300' : 'text-slate-800'}`}>{job.details}</p>
//                             </div>
//                         ))}
//                     </div>
//                 </section>

//                 <section id="education" className="space-y-6 scroll-mt-28">
//                     <div className="space-y-2">
//                         <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
//                             Education
//                         </p>
//                         <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
//                             <span className="bg-gradient-to-r from-emerald-400 to-sky-500 bg-clip-text text-transparent">
//                                 Academic background
//                             </span>
//                         </h2>
//                     </div>
//                     <div className="grid gap-4">
//                         {[{
//                             degree: 'BSc in Computer Science',
//                             school: 'University of Gondar',
//                             period: 'Completed',
//                             details: 'Foundations in algorithms, data structures, databases, and software engineering.'
//                         }].map((edu) => (
//                             <div
//                                 key={`${edu.degree}-${edu.school}`}
//                                 className={`rounded-2xl border p-5 shadow-sm ${isDark
//                                     ? 'border-slate-800 bg-slate-900/60 shadow-slate-900/60'
//                                     : 'border-slate-200 bg-white/90 shadow-slate-200/60'
//                                     }`}
//                             >
//                                 <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
//                                     <h3 className={`text-base font-semibold ${isDark ? 'text-slate-50' : 'text-slate-900'}`}>
//                                         {edu.degree} <span className={`font-normal ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>· {edu.school}</span>
//                                     </h3>
//                                     <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{edu.period}</span>
//                                 </div>
//                                 <p className={`mt-2 text-xs ${isDark ? 'text-slate-300' : 'text-slate-800'}`}>{edu.details}</p>
//                             </div>
//                         ))}
//                     </div>
//                 </section>

//                 <section id="projects" className="space-y-6 scroll-mt-28">
//                     <div className="space-y-2">
//                         <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
//                             Projects
//                         </p>
//                         <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
//                             <span className="bg-gradient-to-r from-emerald-400 to-sky-500 bg-clip-text text-transparent">
//                                 Selected work
//                             </span>
//                         </h2>
//                     </div>
//                     <div className="grid gap-6 md:grid-cols-2">
//                         {[
//                             {
//                                 title: 'Project One',
//                                 description:
//                                     'A brief description of a project you are proud of. Highlight the problem, your approach, and the impact.',
//                                 tags: ['React', 'Tailwind', 'API'],
//                             },
//                             {
//                                 title: 'Project Two',
//                                 description:
//                                     'Another key piece of work. Focus on your contribution and what makes it technically or visually interesting.',
//                                 tags: ['Next.js', 'TypeScript', 'Design System'],
//                             },
//                             {
//                                 title: 'Project Three',
//                                 description:
//                                     'You can add GitHub or live links here once you plug in your real projects.',
//                                 tags: ['Node', 'UI Engineering'],
//                             },
//                             {
//                                 title: 'Project Four',
//                                 description:
//                                     'Keep descriptions concise but specific enough to show your thinking and skills.',
//                                 tags: ['Performance', 'Accessibility'],
//                             },
//                         ].map((project) => (
//                             <article
//                                 key={project.title}
//                                 className={`group flex flex-col justify-between rounded-2xl border p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${isDark
//                                     ? 'border-slate-800 bg-slate-900/60 shadow-slate-900/60 hover:border-emerald-400/60 hover:bg-slate-900/90 hover:shadow-emerald-500/15'
//                                     : 'border-slate-200 bg-white/90 shadow-slate-200/60 hover:border-emerald-200 hover:bg-emerald-50/70 hover:shadow-emerald-200/60'
//                                     }`}
//                             >
//                                 <div className="space-y-2">
//                                     <h3
//                                         className={`text-base font-semibold group-hover:text-emerald-400 ${isDark ? 'text-slate-50' : 'text-slate-900'
//                                             }`}
//                                     >
//                                         {project.title}
//                                     </h3>
//                                     <p
//                                         className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-800'
//                                             }`}
//                                     >
//                                         {project.description}
//                                     </p>
//                                 </div>
//                                 <div className="mt-3 flex flex-wrap gap-2">
//                                     {project.tags.map((tag) => (
//                                         <span
//                                             key={tag}
//                                             className={`rounded-full border px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-wide ${isDark
//                                                 ? 'border-slate-700 bg-slate-900/60 text-slate-300'
//                                                 : 'border-emerald-100 bg-emerald-50 text-emerald-700'
//                                                 }`}
//                                         >
//                                             {tag}
//                                         </span>
//                                     ))}
//                                 </div>
//                             </article>
//                         ))}
//                     </div>
//                 </section>

//                 {/* Contact */}
//                 <section id="contact" className="space-y-6">
//                     <div className="space-y-2">
//                         <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
//                             Contact
//                         </p>
//                         <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
//                             <span className="bg-gradient-to-r from-emerald-400 to-sky-500 bg-clip-text text-transparent">
//                                 Let’s build something
//                             </span>
//                         </h2>
//                     </div>
//                     <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,2fr)] items-start">
//                         <div className="space-y-3">
//                             <p
//                                 className={`text-sm md:text-base leading-relaxed ${
//                                     isDark ? 'text-slate-300' : 'text-slate-800'
//                                 }`}
//                             >
//                                 I’m always interested in hearing about new projects, collaborations, or
//                                 opportunities. Feel free to reach out with a quick overview of what you’re
//                                 building and how I can help.
//                             </p>
//                         </div>
//                         <form
//                             className={`space-y-4 rounded-2xl border p-5 shadow-sm ${
//                                 isDark
//                                     ? 'border-slate-800 bg-slate-900/60 shadow-slate-900/60'
//                                     : 'border-slate-200 bg-white/90 shadow-slate-200/60'
//                             }`}
//                             onSubmit={handleContactSubmit}
//                         >
//                             <div className="grid gap-4 sm:grid-cols-2">
//                                 <div className="space-y-1.5">
//                                     <label
//                                         htmlFor="name"
//                                         className={`text-xs font-medium ${isDark ? 'text-slate-200' : 'text-slate-900'
//                                             }`}
//                                     >
//                                         Name
//                                     </label>
//                                     <input
//                                         id="name"
//                                         name="name"
//                                         type="text"
//                                         placeholder="Your name"
//                                         className={`w-full rounded-lg border px-3 py-2 text-xs outline-none ring-0 transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40 ${isDark
//                                             ? 'border-slate-700 bg-slate-950/60 text-slate-50 placeholder:text-slate-500'
//                                             : 'border-slate-300 bg-white text-slate-950 placeholder:text-slate-500'
//                                             }`}
//                                     />
//                                 </div>
//                                 <div className="space-y-1.5">
//                                     <label
//                                         htmlFor="email"
//                                         className={`text-xs font-medium ${isDark ? 'text-slate-200' : 'text-slate-900'
//                                             }`}
//                                     >
//                                         Email
//                                     </label>
//                                     <input
//                                         id="email"
//                                         name="email"
//                                         type="email"
//                                         placeholder="robelhaftom80@gmail.com"
//                                         className={`w-full rounded-lg border px-3 py-2 text-xs outline-none ring-0 transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40 ${isDark
//                                             ? 'border-slate-700 bg-slate-950/60 text-slate-50 placeholder:text-slate-500'
//                                             : 'border-slate-300 bg-white text-slate-950 placeholder:text-slate-500'
//                                             }`}
//                                     />
//                                 </div>
//                             </div>
//                             <div className="space-y-1.5">
//                                 <label
//                                     htmlFor="message"
//                                     className={`text-xs font-medium ${isDark ? 'text-slate-200' : 'text-slate-900'
//                                         }`}
//                                 >
//                                     Project details
//                                 </label>
//                                 <textarea
//                                     id="message"
//                                     name="message"
//                                     rows={4}
//                                     placeholder="Share a bit about your project, timeline, and goals."
//                                     className={`w-full rounded-lg border px-3 py-2 text-xs outline-none ring-0 transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40 ${isDark
//                                         ? 'border-slate-700 bg-slate-950/60 text-slate-50 placeholder:text-slate-500'
//                                         : 'border-slate-300 bg-white text-slate-950 placeholder:text-slate-500'
//                                         }`}
//                                 />
//                             </div>
//                             <button
//                                 type="submit"
//                                 className={`inline-flex items-center rounded-lg bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-emerald-500/40 transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 ${isDark ? 'focus-visible:ring-offset-slate-950' : 'focus-visible:ring-offset-slate-100'
//                                     }`}
//                                 disabled={loading}
//                             >
//                                 {loading ? 'Sending...' : 'Send message'}
//                             </button>
//                             {status && (
//                                 <p
//                                     className={`${status.type === 'success' ? 'text-emerald-400' : 'text-red-400'} text-xs mt-2`}
//                                 >
//                                     {status.msg}
//                                 </p>
//                             )}
//                         </form>
//                     </div>
//                 </section>
//             </main>

//             <footer
//                 className={`border-t ${isDark ? 'border-slate-800 bg-slate-950/80' : 'border-slate-200 bg-white/80'
//                     }`}
//             >
//                 <div
//                     className={`mx-auto flex max-w-5xl items-center justify-between px-4 py-5 text-[0.8rem] ${isDark ? 'text-slate-500' : 'text-slate-600'
//                         }`}
//                 >
//                     <p>© {new Date().getFullYear()} Robel Haftom Gebru. All rights reserved.</p>
//                     <div className="flex items-center gap-3 text-base">
//                         {/* Phone */}
//                         <a
//                             href="tel:+251955188508"
//                             className="inline-flex h-9 px-3 items-center justify-center rounded-full border border-slate-400/60 bg-transparent text-slate-500 text-xs md:text-sm transition hover:border-emerald-400 hover:text-emerald-400"
//                         >
//                             <span className="mr-1 text-base" aria-hidden="true">
//                                 📞
//                             </span>
//                             <span className="hidden sm:inline">+251 955 188 508</span>
//                         </a>
//                         {/* GitHub */}
//                         <a
//                             href="https://github.com/Robel-Haftom"
//                             className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-400/60 bg-transparent text-slate-500 transition hover:border-emerald-400 hover:text-emerald-400"
//                             aria-label="GitHub"
//                             target="_blank"
//                             rel="noreferrer"
//                         >
//                             <svg
//                                 aria-hidden="true"
//                                 viewBox="0 0 24 24"
//                                 className="h-5 w-5"
//                                 fill="currentColor"
//                             >
//                                 <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.51 2.87 8.33 6.84 9.68.5.1.68-.22.68-.49 0-.24-.01-1.03-.01-1.87-2.49.55-3.02-1.09-3.02-1.09-.46-1.2-1.12-1.52-1.12-1.52-.92-.64.07-.63.07-.63 1.02.07 1.55 1.07 1.55 1.07.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-1.99-.23-4.08-1.03-4.08-4.6 0-1.02.35-1.85.93-2.5-.09-.23-.4-1.17.09-2.45 0 0 .75-.25 2.46.95a8.12 8.12 0 0 1 4.48 0c1.7-1.2 2.45-.95 2.45-.95.49 1.28.18 2.22.09 2.45.58.65.93 1.48.93 2.5 0 3.58-2.1 4.37-4.1 4.6.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
//                             </svg>
//                         </a>
//                         {/* LinkedIn */}
//                         <a
//                             href="https://www.linkedin.com/in/robelhaftom"
//                             className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-400/60 bg-transparent text-slate-500 transition hover:border-emerald-400 hover:text-emerald-400"
//                             aria-label="LinkedIn"
//                             target="_blank"
//                             rel="noreferrer"
//                         >
//                             <svg
//                                 aria-hidden="true"
//                                 viewBox="0 0 24 24"
//                                 className="h-5 w-5"
//                                 fill="currentColor"
//                             >
//                                 <path d="M4.98 3.5C4.98 4.88 3.9 6 2.5 6S0 4.88 0 3.5 1.08 1 2.48 1s2.5 1.12 2.5 2.5zM.32 8.02h4.32V23H.32zM8.34 8.02h4.14v2.04h.06c.58-1.1 2-2.26 4.12-2.26 4.4 0 5.21 2.9 5.21 6.68V23h-4.32v-7.2c0-1.72-.03-3.94-2.4-3.94-2.4 0-2.77 1.87-2.77 3.8V23H8.34z" />
//                             </svg>
//                         </a>
//                         {/* Gmail */}
//                         <a
//                             href="mailto:robelhaftom80@gmail.com"
//                             className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-400/60 bg-transparent text-slate-500 transition hover:border-emerald-400 hover:text-emerald-400"
//                             aria-label="Gmail"
//                         >
//                             <svg
//                                 aria-hidden="true"
//                                 viewBox="0 0 24 24"
//                                 className="h-5 w-5"
//                                 fill="currentColor"
//                             >
//                                 <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 2v.01L12 11 4 6.01V6zM4 18V8.24l8 4.99 8-4.99V18z" />
//                             </svg>
//                         </a>
//                         {/* Telegram */}
//                         <a
//                             href="https://t.me/robelhaftom"
//                             className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-400/60 bg-transparent text-slate-500 transition hover:border-emerald-400 hover:text-emerald-400"
//                             aria-label="Telegram"
//                             target="_blank"
//                             rel="noreferrer"
//                         >
//                             <svg
//                                 aria-hidden="true"
//                                 viewBox="0 0 24 24"
//                                 className="h-5 w-5"
//                                 fill="currentColor"
//                             >
//                                 <path d="M21.94 4.05a1.5 1.5 0 0 0-1.6-.26L3.4 11.01c-1.18.48-1.16 2.19.03 2.64l3.7 1.43 1.47 4.74a1.55 1.55 0 0 0 1.04 1.02c.15.05.3.07.46.07.4 0 .8-.16 1.1-.45l2.34-2.27 3.62 2.76a1.5 1.5 0 0 0 2.37-.9l2.15-13.2a1.5 1.5 0 0 0-.54-1.31zM9.2 17.16l-.96-3.06 7.18-4.42-5.2 5.9a.75.75 0 0 0-.19.36l-.83 3.22z" />
//                             </svg>
//                         </a>
//                     </div>
//                 </div>
//             </footer>
//         </div>
//     );
// };

// export default App;


import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './Header';
import robelPhoto from './assets/robel.jpg';

const App = () => {
    const [isDark, setIsDark] = useState(true);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null);
    const [activeSection, setActiveSection] = useState('home');
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [scrolled, setScrolled] = useState(false);
    const sectionRefs = useRef({});

    // Track scroll for header and active section
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
            
            // Update active section
            const sections = ['home', 'about', 'skills', 'resume', 'experience', 'education', 'projects', 'contact'];
            const current = sections.find(section => {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    return rect.top <= 100 && rect.bottom >= 100;
                }
                return false;
            });
            if (current) setActiveSection(current);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleContactSubmit = async (event) => {
        event.preventDefault();
        if (loading) return;
        const form = event.currentTarget;
        const formData = new FormData(form);
        const name = (formData.get('name') || '').toString().trim();
        const email = (formData.get('email') || '').toString().trim();
        const message = (formData.get('message') || '').toString().trim();

        const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
        if (!accessKey) {
            setStatus({ type: 'error', msg: 'Missing Web3Forms key. Set VITE_WEB3FORMS_KEY.' });
            return;
        }

        if (!name || !email || !message) {
            setStatus({ type: 'error', msg: 'Please fill in all fields.' });
            return;
        }

        setLoading(true);
        setStatus(null);
        
        try {
            const payload = new FormData();
            payload.append('access_key', accessKey);
            payload.append('name', name);
            payload.append('email', email);
            payload.append('message', message);
            payload.append('reply_to', email);
            payload.append('subject', `Portfolio contact from ${name}`);

            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: payload,
                mode: 'cors',
            });
            
            const data = await res.json();
            
            if (data.success) {
                setStatus({ type: 'success', msg: 'Message sent successfully!' });
                form.reset();
            } else {
                setStatus({ type: 'error', msg: 'Failed to send. Please try again.' });
            }
        } catch (e) {
            setStatus({ type: 'error', msg: 'Network error. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    // Animation variants
    const fadeInUp = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 }
    };

    const staggerContainer = {
        animate: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <div
            className={`min-h-screen font-sans text-[15px] md:text-[16px] transition-colors duration-500 overflow-hidden ${isDark 
                ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-50' 
                : 'bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-950'
            }`}
        >
            {/* Animated background elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-grid-slate-900/[0.02] dark:bg-grid-slate-400/[0.02] bg-[size:60px_60px]" />
                
                {/* Gradient orbs */}
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute top-1/2 -left-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
                <div className="absolute -bottom-40 right-1/3 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl animate-pulse delay-500" />
            </div>

            {/* Custom cursor effect */}
            <div 
                className="fixed top-0 left-0 w-4 h-4 rounded-full bg-emerald-400/30 pointer-events-none z-50 mix-blend-difference"
                style={{
                    transform: `translate(${mousePosition.x - 8}px, ${mousePosition.y - 8}px)`,
                    transition: 'transform 0.01s ease-out'
                }}
            />

            <Header isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} scrolled={scrolled} />

            <main className="relative max-w-6xl mx-auto px-4 pt-28 pb-20 space-y-32 z-10">
                {/* Hero Section */}
                <motion.section
                    id="home"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="grid gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)] items-center scroll-mt-28"
                >
                    <motion.div 
                        variants={staggerContainer}
                        initial="initial"
                        animate="animate"
                        className="space-y-6"
                    >
                        <motion.div variants={fadeInUp}>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                                Crafting clean, modern
                                <span className="block bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-500 bg-clip-text text-transparent animate-gradient">
                                    digital experiences
                                </span>
                            </h1>
                        </motion.div>
                        
                        <motion.p 
                            variants={fadeInUp}
                            className={`max-w-xl text-sm md:text-base leading-relaxed ${
                                isDark ? 'text-slate-300' : 'text-slate-700'
                            }`}
                        >
                            I'm a full-stack developer passionate about building fast, scalable, and user-centered applications. 
                            Transforming complex ideas into elegant solutions is what drives me every day.
                        </motion.p>
                        
                        <motion.div 
                            variants={fadeInUp}
                            className="flex flex-wrap items-center gap-4"
                        >
                            <motion.a
                                href="#projects"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="group relative inline-flex items-center rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-2xl shadow-emerald-500/30 transition-all duration-300 hover:shadow-emerald-500/50"
                            >
                                <span className="relative z-10">View projects</span>
                                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </motion.a>
                            
                            <motion.a
                                href="#contact"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`group inline-flex items-center rounded-xl border px-6 py-3 text-sm font-semibold shadow-lg transition-all duration-300 ${
                                    isDark
                                        ? 'border-slate-700 bg-slate-900/40 text-slate-200 shadow-slate-900/30 hover:border-emerald-500 hover:shadow-emerald-500/20'
                                        : 'border-slate-300 bg-white/80 text-slate-800 shadow-slate-200/50 hover:border-emerald-400 hover:shadow-emerald-200/50'
                                }`}
                            >
                                <span className="mr-2">👋</span>
                                Contact me
                            </motion.a>
                        </motion.div>
                        
                        {/* Stats */}
                        <motion.div 
                            variants={fadeInUp}
                            className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-800/50"
                        >
                            {[
                                { value: '2+', label: 'Years Experience' },
                                { value: '10+', label: 'Projects' },
                                { value: '100%', label: 'Satisfaction' }
                            ].map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                                        {stat.value}
                                    </div>
                                    <div className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Profile Image */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative mx-auto h-72 w-72 md:h-80 md:w-80"
                    >
                        {/* Glow effect */}
                        <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/30 via-cyan-500/20 to-sky-500/30 rounded-full blur-2xl animate-pulse" />
                        
                        {/* Outer ring */}
                        <div className="absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-r from-emerald-500 via-cyan-500 to-sky-500 p-0.5 animate-spin-slow">
                            <div className="h-full w-full rounded-full bg-slate-950" />
                        </div>
                        
                        {/* Image container */}
                        <div className="relative flex h-full w-full items-center justify-center rounded-full bg-slate-900/80 p-3 backdrop-blur-sm">
                            <img
                                src={robelPhoto}
                                alt="Portrait of Robel Haftom Gebru"
                                className="h-full w-full rounded-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-500"
                            />
                        </div>
                        
                        {/* Floating elements */}
                        <div className="absolute -bottom-4 -right-4 h-16 w-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 p-3 shadow-2xl shadow-emerald-500/30 animate-bounce-slow">
                            <span className="text-2xl">🚀</span>
                        </div>
                        <div className="absolute -top-4 -left-4 h-12 w-12 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-400 p-2.5 shadow-xl shadow-sky-500/30 animate-bounce-slow-delay">
                            <span className="text-xl">💻</span>
                        </div>
                    </motion.div>
                </motion.section>

                {/* About Section */}
                <motion.section
                    id="about"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="space-y-8 scroll-mt-28"
                >
                    <div className="space-y-3">
                        <motion.p 
                            initial={{ x: -20 }}
                            whileInView={{ x: 0 }}
                            className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400"
                        >
                            About Me
                        </motion.p>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                            <span className="bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                                Passionate Developer & Problem Solver
                            </span>
                        </h2>
                    </div>
                    
                    <div className="grid gap-8 md:grid-cols-2 items-start">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <p className={`text-sm md:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                                I'm a passionate Software Engineer focused on building modern, user-friendly web applications. 
                                With a BSc in Computer Science and professional experience in both banking and software development, 
                                I enjoy turning complex requirements into scalable, reliable digital products.
                            </p>
                            
                            <div className="space-y-4">
                                {[
                                    { icon: '🎯', title: 'Focus', desc: 'Clean code & user experience' },
                                    { icon: '🚀', title: 'Approach', desc: 'Agile & iterative development' },
                                    { icon: '💡', title: 'Mindset', desc: 'Continuous learning & innovation' }
                                ].map((item, index) => (
                                    <div key={index} className={`flex items-center gap-3 p-3 rounded-xl border ${
                                        isDark ? 'border-slate-800 bg-slate-900/40' : 'border-slate-200 bg-white/50'
                                    }`}>
                                        <div className="text-2xl">{item.icon}</div>
                                        <div>
                                            <div className="font-semibold text-sm">{item.title}</div>
                                            <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                                {item.desc}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                        
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="grid gap-4"
                        >
                            {[
                                {
                                    icon: '⭐',
                                    title: 'Experience',
                                    content: '2+ years shipping production web applications',
                                    desc: 'Junior Digital Banking Operation Officer & Software Engineer roles'
                                },
                                {
                                    icon: '🛠️',
                                    title: 'Expertise',
                                    content: 'Full-stack development with modern stacks',
                                    desc: 'React, Node.js, TypeScript, and cloud platforms'
                                },
                                {
                                    icon: '🎨',
                                    title: 'Design Sense',
                                    content: 'Pixel-perfect, responsive interfaces',
                                    desc: 'Focus on accessibility and user-centered design'
                                }
                            ].map((card, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -5 }}
                                    className={`rounded-2xl border p-5 transition-all duration-300 ${
                                        isDark 
                                            ? 'border-slate-800 bg-gradient-to-br from-slate-900/50 to-slate-900/20 hover:border-emerald-500/50' 
                                            : 'border-slate-200 bg-gradient-to-br from-white to-slate-50/50 hover:border-emerald-400'
                                    }`}
                                >
                                    <div className="flex items-start gap-3">
                                        <div className="text-2xl">{card.icon}</div>
                                        <div>
                                            <h3 className={`font-semibold ${isDark ? 'text-slate-50' : 'text-slate-900'}`}>
                                                {card.title}
                                            </h3>
                                            <p className={`mt-1 text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                                                {card.content}
                                            </p>
                                            <p className={`mt-2 text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                                {card.desc}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </motion.section>

                {/* Skills Section */}
                <motion.section
                    id="skills"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="space-y-8 scroll-mt-28"
                >
                    <div className="space-y-3 text-center">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                            Tech Stack
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold">
                            <span className="bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                                Technologies I Work With
                            </span>
                        </h2>
                    </div>
                    
                    <div className="space-y-8">
                        {[
                            {
                                title: 'Core',
                                color: 'from-emerald-500 to-cyan-400',
                                skills: [
                                    { name: 'JavaScript (ES6+)', level: 90 },
                                    { name: 'TypeScript', level: 86 },
                                    { name: 'Git & GitHub', level: 88 },
                                    { name: 'Agile / Scrum', level: 85 }
                                ]
                            },
                            {
                                title: 'Frontend',
                                color: 'from-blue-500 to-cyan-400',
                                skills: [
                                    { name: 'React', level: 88 },
                                    { name: 'Next.js', level: 84 },
                                    { name: 'HTML5', level: 95 },
                                    { name: 'CSS', level: 92 },
                                    { name: 'Tailwind CSS', level: 92 },
                                    { name: 'Accessible UI', level: 88 },
                                    { name: 'Cross-browser compatibility', level: 84 },
                                    { name: 'Design systems & components', level: 80 },
                                    { name: 'Figma', level: 82 },
                                ]
                            },
                            {
                                title: 'Backend & APIs',
                                color: 'from-emerald-500 to-green-400',
                                skills: [
                                    { name: 'Node.js', level: 82 },
                                    { name: 'Express.js', level: 78 },
                                    { name: 'RESTful APIs', level: 85 },
                                    { name: 'GraphQL', level: 70 },
                                    { name: 'Auth (JWT, OAuth)', level: 82 }
                                ]
                            },
                            {
                                title: 'Data & DevOps',
                                color: 'from-purple-500 to-pink-400',
                                skills: [
                                    { name: 'PostgreSQL', level: 75 },
                                    { name: 'MongoDB', level: 76 },
                                    { name: 'MySQL', level: 74 },
                                    { name: 'CI/CD (GitHub Actions)', level: 78 },
                                    { name: 'Docker', level: 70 },
                                ]
                            },
                            {
                                title: 'Collaboration',
                                color: 'from-indigo-500 to-sky-400',
                                skills: [
                                    { name: 'Slack', level: 90 }
                                ]
                            }
                        ].map((category, catIndex) => (
                            <motion.div
                                key={category.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: catIndex * 0.1 }}
                                className="space-y-4"
                            >
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-semibold">{category.title}</h3>
                                </div>
                                
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                                    {category.skills.map((skill, skillIndex) => (
                                        <motion.div
                                            key={skill.name}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: catIndex * 0.1 + skillIndex * 0.05 }}
                                            whileHover={{ y: -5 }}
                                            className={`group relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 ${
                                                isDark 
                                                    ? 'border-slate-800 bg-slate-900/40 hover:border-emerald-500/50' 
                                                    : 'border-slate-200 bg-white/80 hover:border-emerald-400'
                                            }`}
                                        >
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="flex items-center gap-3">
                                                    {(() => {
                                                        const slugMap = {
                                                            // Core
                                                            'JavaScript (ES6+)': 'javascript',
                                                            'TypeScript': 'typescript',
                                                            'Git & GitHub': 'github',
                                                            'Agile / Scrum': 'jirasoftware',
                                                            // Frontend
                                                            'React': 'react',
                                                            'Next.js': 'nextdotjs',
                                                            'HTML5': 'html5',
                                                            'CSS': 'css3',
                                                            'Tailwind CSS': 'tailwindcss',
                                                            'Accessible UI': 'a11yproject',
                                                            'Cross-browser compatibility': 'googlechrome',
                                                            'Design systems & components': 'storybook',
                                                            'Figma': 'figma',
                                                            // Backend & APIs
                                                            'Node.js': 'nodedotjs',
                                                            'Express.js': 'express',
                                                            'RESTful APIs': 'swagger',
                                                            'GraphQL': 'graphql',
                                                            'Auth (JWT, OAuth)': 'auth0',
                                                            // Data & DevOps
                                                            'PostgreSQL': 'postgresql',
                                                            'MongoDB': 'mongodb',
                                                            'MySQL': 'mysql',
                                                            'CI/CD (GitHub Actions)': 'githubactions',
                                                            'Docker': 'docker',
                                                            // Collaboration
                                                            'Slack': 'slack',
                                                        };
                                                        const slug = slugMap[skill.name];
                                                        return slug ? (
                                                            <img
                                                                src={`https://cdn.simpleicons.org/${slug}/${isDark ? 'ffffff' : '0f172a'}`}
                                                                alt={`${skill.name} logo`}
                                                                className="h-5 w-5"
                                                                loading="lazy"
                                                                onError={(e) => {
                                                                    e.currentTarget.onerror = null;
                                                                    e.currentTarget.src = `https://cdn.jsdelivr.net/npm/simple-icons/icons/${slug}.svg`;
                                                                }}
                                                            />
                                                        ) : null;
                                                    })()}
                                                    <span className="font-semibold">{skill.name}</span>
                                                </div>
                                                <span className="text-sm font-bold text-emerald-400">
                                                    {skill.level}%
                                                </span>
                                            </div>
                                            
                                            <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${skill.level}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1, delay: skillIndex * 0.1 }}
                                                    className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                                                />
                                            </div>
                                            
                                            {/* Hover effect */}
                                            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* Experience & Education */}
                <div className="grid gap-8 md:grid-cols-2">
                    {/* Experience */}
                    <motion.section
                        id="experience"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <div className="space-y-3">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                                Professional Journey
                            </p>
                            <h2 className="text-2xl md:text-3xl font-bold">
                                <span className="bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                                    Work Experience
                                </span>
                            </h2>
                        </div>
                        
                        <div className="space-y-4">
                            {[
                                {
                                    role: 'Junior Software Engineer',
                                    company: 'Tech Company',
                                    period: '2023 - Present',
                                    description: 'Building scalable web applications with modern stacks',
                                    tags: ['React', 'Node.js', 'TypeScript']
                                },
                                {
                                    role: 'Digital Banking Officer',
                                    company: 'Wegagen Bank',
                                    period: '2022 - 2023',
                                    description: 'Operated and maintained digital banking systems',
                                    tags: ['Banking', 'Operations', 'FinTech']
                                }
                            ].map((exp, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ x: 5 }}
                                    className={`group relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 ${
                                        isDark 
                                            ? 'border-slate-800 bg-gradient-to-br from-slate-900/40 to-slate-900/20 hover:border-emerald-500/50' 
                                            : 'border-slate-200 bg-gradient-to-br from-white/80 to-slate-50/50 hover:border-emerald-400'
                                    }`}
                                >
                                    <div className="relative z-10">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <h3 className="font-bold text-slate-50">{exp.role}</h3>
                                                <p className={`text-sm ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>
                                                    {exp.company}
                                                </p>
                                            </div>
                                            <span className={`text-xs px-3 py-1 rounded-full ${
                                                isDark 
                                                    ? 'bg-emerald-500/20 text-emerald-300' 
                                                    : 'bg-emerald-100 text-emerald-700'
                                            }`}>
                                                {exp.period}
                                            </span>
                                        </div>
                                        <p className={`mt-3 text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                                            {exp.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2 mt-4">
                                            {exp.tags.map(tag => (
                                                <span key={tag} className={`text-xs px-2.5 py-1 rounded-full ${
                                                    isDark 
                                                        ? 'bg-slate-800 text-slate-300' 
                                                        : 'bg-slate-100 text-slate-700'
                                                }`}>
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>

                    {/* Education */}
                    <motion.section
                        id="education"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <div className="space-y-3">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                                Academic Background
                            </p>
                            <h2 className="text-2xl md:text-3xl font-bold">
                                <span className="bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                                    Education
                                </span>
                            </h2>
                        </div>
                        
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                            className={`group relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 ${
                                isDark 
                                    ? 'border-slate-800 bg-gradient-to-br from-slate-900/40 to-slate-900/20 hover:border-emerald-500/50' 
                                    : 'border-slate-200 bg-gradient-to-br from-white/80 to-slate-50/50 hover:border-emerald-400'
                            }`}
                        >
                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-xl font-bold">BSc Computer Science</h3>
                                    <span className="text-sm text-emerald-400">🎓</span>
                                </div>
                                
                                <div className="flex items-center gap-2 mb-3">
                                    <div className={`p-2 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                                        <span className="text-lg">🏫</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">University of Gondar</h4>
                                        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                            Bachelor's Degree
                                        </p>
                                    </div>
                                </div>
                                
                                <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                                    Comprehensive education in algorithms, data structures, software engineering, 
                                    and modern web development principles.
                                </p>
                                
                                <div className="grid grid-cols-2 gap-3 mt-4">
                                    {['Algorithms', 'Databases', 'Networks', 'Web Dev'].map((course, index) => (
                                        <div key={index} className={`text-center p-2 rounded-lg ${
                                            isDark ? 'bg-slate-800/50' : 'bg-slate-100/50'
                                        }`}>
                                            <span className="text-xs font-medium">{course}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            {/* Animated background */}
                            <div className="absolute -right-20 -bottom-20 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                        </motion.div>
                    </motion.section>
                </div>

                {/* Projects Section */}
                <motion.section
                    id="projects"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="space-y-8 scroll-mt-28"
                >
                    <div className="space-y-3 text-center">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                            Portfolio
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold">
                            <span className="bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                                Featured Projects
                            </span>
                        </h2>
                        <p className={`max-w-2xl mx-auto text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                            Here are some of my recent projects showcasing my skills in full-stack development
                        </p>
                    </div>
                    
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {[
                            {
                                title: 'E-Commerce Platform',
                                description: 'Full-featured online store with cart, payments, and admin dashboard',
                                tags: ['React', 'Node.js', 'Stripe', 'MongoDB'],
                                color: 'from-blue-500 to-cyan-400'
                            },
                            {
                                title: 'Task Management App',
                                description: 'Collaborative project management with real-time updates',
                                tags: ['Next.js', 'TypeScript', 'Socket.io', 'Tailwind'],
                                color: 'from-emerald-500 to-green-400'
                            },
                            {
                                title: 'Portfolio Website',
                                description: 'Modern responsive portfolio with smooth animations',
                                tags: ['React', 'Framer Motion', 'Tailwind', 'Vite'],
                                color: 'from-purple-500 to-pink-400'
                            },
                            {
                                title: 'API Dashboard',
                                description: 'Analytics dashboard for monitoring API performance',
                                tags: ['React', 'Chart.js', 'Express', 'PostgreSQL'],
                                color: 'from-orange-500 to-red-400'
                            },
                            {
                                title: 'Social Media App',
                                description: 'Social platform with posts, comments, and user profiles',
                                tags: ['React Native', 'Firebase', 'Redux', 'Cloud Functions'],
                                color: 'from-indigo-500 to-purple-400'
                            },
                            {
                                title: 'Banking System',
                                description: 'Digital banking interface with transaction features',
                                tags: ['Angular', 'Java', 'MySQL', 'Spring Boot'],
                                color: 'from-cyan-500 to-blue-400'
                            }
                        ].map((project, index) => (
                            <motion.article
                                key={project.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -8 }}
                                className={`group relative overflow-hidden rounded-2xl border transition-all duration-500 ${
                                    isDark 
                                        ? 'border-slate-800 bg-gradient-to-br from-slate-900/40 to-slate-900/20 hover:border-emerald-500/50' 
                                        : 'border-slate-200 bg-gradient-to-br from-white/80 to-slate-50/50 hover:border-emerald-400'
                                }`}
                            >
                                <div className="p-5 relative z-10">
                                    {/* Project header with gradient */}
                                    <div className="mb-4">
                                        <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${project.color} mb-3`} />
                                        <h3 className="text-lg font-bold">{project.title}</h3>
                                    </div>
                                    
                                    <p className={`text-sm mb-4 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                                        {project.description}
                                    </p>
                                    
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map(tag => (
                                            <span key={tag} className={`text-xs px-2 py-1 rounded-full border ${
                                                isDark 
                                                    ? 'border-slate-700 bg-slate-800/50 text-slate-300' 
                                                    : 'border-slate-200 bg-white/50 text-slate-700'
                                            }`}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                
                                {/* Hover overlay */}
                                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                
                                {/* Corner accent */}
                                <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                                    <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                                        style={{ transform: 'translate(50%, -50%)' }}
                                    />
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </motion.section>

                {/* Contact Section */}
                <motion.section
                    id="contact"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="space-y-8 scroll-mt-28"
                >
                    <div className="space-y-3 text-center">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                            Get In Touch
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold">
                            <span className="bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                                Let's Build Something Amazing
                            </span>
                        </h2>
                        <p className={`max-w-2xl mx-auto text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                            Have a project in mind? Let's discuss how we can work together to bring your ideas to life.
                        </p>
                    </div>
                    
                    <div className="grid gap-8 md:grid-cols-3">
                        {/* Contact Info Cards */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-4"
                        >
                            {[
                                {
                                    icon: '📧',
                                    title: 'Email',
                                    value: 'robelhaftom80@gmail.com',
                                    link: 'mailto:robelhaftom80@gmail.com'
                                },
                                {
                                    icon: '📱',
                                    title: 'Phone',
                                    value: '+251 955 188 508',
                                    link: 'tel:+251955188508'
                                },
                                {
                                    icon: '📍',
                                    title: 'Location',
                                    value: 'Ethiopia',
                                    link: null
                                }
                            ].map((info, index) => (
                                <motion.a
                                    key={info.title}
                                    href={info.link || '#'}
                                    whileHover={{ x: 5 }}
                                    className={`group flex items-center gap-4 rounded-2xl border p-4 transition-all duration-300 ${
                                        isDark 
                                            ? 'border-slate-800 bg-gradient-to-br from-slate-900/40 to-slate-900/20 hover:border-emerald-500/50' 
                                            : 'border-slate-200 bg-gradient-to-br from-white/80 to-slate-50/50 hover:border-emerald-400'
                                    } ${!info.link ? 'cursor-default' : ''}`}
                                >
                                    <div className={`text-2xl p-3 rounded-xl ${
                                        isDark ? 'bg-slate-800' : 'bg-slate-100'
                                    }`}>
                                        {info.icon}
                                    </div>
                                    <div>
                                        <div className="text-sm font-semibold">{info.title}</div>
                                        <div className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                            {info.value}
                                        </div>
                                    </div>
                                </motion.a>
                            ))}
                        </motion.div>
                        
                        {/* Contact Form */}
                        <motion.form
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            onSubmit={handleContactSubmit}
                            className={`space-y-4 rounded-2xl border p-6 md:col-span-2 ${
                                isDark 
                                    ? 'border-slate-800 bg-gradient-to-br from-slate-900/40 to-slate-900/20' 
                                    : 'border-slate-200 bg-gradient-to-br from-white/80 to-slate-50/50'
                            }`}
                        >
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Your Name</label>
                                    <input
                                        name="name"
                                        type="text"
                                        required
                                        placeholder="John Doe"
                                        className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all duration-300 ${
                                            isDark 
                                                ? 'border-slate-700 bg-slate-900/40 text-slate-50 placeholder:text-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20' 
                                                : 'border-slate-300 bg-white/80 text-slate-950 placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20'
                                        }`}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Email Address</label>
                                    <input
                                        name="email"
                                        type="email"
                                        required
                                        placeholder="john@example.com"
                                        className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all duration-300 ${
                                            isDark 
                                                ? 'border-slate-700 bg-slate-900/40 text-slate-50 placeholder:text-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20' 
                                                : 'border-slate-300 bg-white/80 text-slate-950 placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20'
                                        }`}
                                    />
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Your Message</label>
                                <textarea
                                    name="message"
                                    rows={4}
                                    required
                                    placeholder="Tell me about your project..."
                                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all duration-300 ${
                                        isDark 
                                            ? 'border-slate-700 bg-slate-900/40 text-slate-50 placeholder:text-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20' 
                                            : 'border-slate-300 bg-white/80 text-slate-950 placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20'
                                    }`}
                                />
                            </div>
                            
                            <motion.button
                                type="submit"
                                disabled={loading}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`group relative w-full rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-4 font-semibold text-white shadow-2xl shadow-emerald-500/30 transition-all duration-300 ${
                                    loading ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-emerald-500/50'
                                }`}
                            >
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    {loading ? (
                                        <>
                                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            Send Message
                                            <span className="transition-transform group-hover:translate-x-1">→</span>
                                        </>
                                    )}
                                </span>
                            </motion.button>
                            
                            <AnimatePresence>
                                {status && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className={`text-center text-sm font-medium ${
                                            status.type === 'success' ? 'text-emerald-400' : 'text-red-400'
                                        }`}
                                    >
                                        {status.msg}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.form>
                    </div>
                </motion.section>
            </main>

            {/* Footer */}
            <motion.footer
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`border-t ${isDark 
                    ? 'border-slate-800 bg-gradient-to-t from-slate-950 to-slate-900/80' 
                    : 'border-slate-200 bg-gradient-to-t from-white to-slate-50/80'
                }`}
            >
                <div className="max-w-6xl mx-auto px-4 py-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="text-center md:text-left">
                            <h3 className="text-lg font-bold mb-2">Robel Haftom Gebru</h3>
                            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                Full-stack Developer & UI/UX Enthusiast
                            </p>
                        </div>
                        
                        <div className="flex items-center gap-4">
                            {[
                                { icon: 'GitHub', href: 'https://github.com/Robel-Haftom', slug: 'github' },
                                { icon: 'LinkedIn', href: 'https://linkedin.com/in/robelhaftom', slug: 'linkedin' },
                                { icon: 'Twitter', href: 'https://twitter.com', slug: 'x' },
                                { icon: 'Telegram', href: 'https://t.me/robelhaftom', slug: 'telegram' }
                            ].map((social) => (
                                <motion.a
                                    key={social.icon}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    whileHover={{ y: -3 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={`p-3 rounded-xl border transition-all duration-300 ${
                                        isDark 
                                            ? 'border-slate-800 bg-slate-900/40 hover:border-emerald-500/50 hover:bg-slate-800/40' 
                                            : 'border-slate-200 bg-white/80 hover:border-emerald-400 hover:bg-white'
                                    }`}
                                    aria-label={social.icon}
                                >
                                    <img
                                        src={`https://cdn.simpleicons.org/${social.slug}/${isDark ? 'ffffff' : '0f172a'}`}
                                        alt={`${social.icon} logo`}
                                        className="h-5 w-5"
                                        loading="lazy"
                                        onError={(e) => {
                                            e.currentTarget.onerror = null;
                                            e.currentTarget.src = `https://cdn.jsdelivr.net/npm/simple-icons/icons/${social.slug}.svg`;
                                        }}
                                    />
                                </motion.a>
                            ))}
                        </div>
                    </div>
                    
                    <div className={`mt-8 pt-6 border-t text-center text-sm ${isDark ? 'text-slate-500 border-slate-800' : 'text-slate-600 border-slate-200'}`}>
                        <p>© {new Date().getFullYear()} Robel Haftom Gebru. All rights reserved.</p>
                    </div>
                </div>
            </motion.footer>
            
            {/* Back to top button */}
            <AnimatePresence>
                {scrolled && (
                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className={`fixed bottom-6 right-6 p-3 w-12 h-12 rounded-full shadow-2xl z-40 ${
                            isDark 
                                ? 'bg-gradient-to-br from-emerald-500 to-cyan-500 text-white shadow-emerald-500/30' 
                                : 'bg-gradient-to-br from-white to-slate-100 text-slate-800 shadow-slate-400/30 border border-slate-200'
                        }`}
                        aria-label="Back to top"
                    >
                        <motion.div
                            animate={{ y: [0, -2, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                        >
                            ↑
                        </motion.div>
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
};

export default App;