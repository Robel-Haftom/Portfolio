// const Header = ({ isDark, onToggleTheme }) => {
//     return (
//         <header
//             className={`fixed inset-x-0 top-0 z-30 border-b backdrop-blur transition-colors duration-300 ${
//                 isDark
//                     ? 'border-slate-800 bg-slate-950/80'
//                     : 'border-slate-200 bg-white/80 shadow-sm shadow-slate-200/60'
//             }`}
//         >
//             <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 text-xs">
//                 <a href="#home" className="flex items-center gap-2">
//                     <div
//                         className={`flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-sky-500 text-sm font-bold shadow-lg shadow-emerald-500/40 ${
//                             isDark ? 'text-slate-950' : 'text-white'
//                         }`}
//                     >
//                         R
//                     </div>
//                     <span
//                         className={`hidden text-[0.8rem] font-medium tracking-tight sm:inline ${
//                             isDark ? 'text-slate-900 md:text-slate-50' : 'text-slate-900'
//                         }`}
//                     >
//                         Robel Haftom Gebru
//                     </span>
//                 </a>
//                 <div className="flex items-center gap-4">
//                     <div className="hidden items-center gap-5 sm:flex">
//                         {['About', 'Skills', 'Experience', 'Education', 'Projects', 'Contact'].map((item) => (
//                             <a
//                                 key={item}
//                                 href={`#${item.toLowerCase()}`}
//                                 className={`text-[0.7rem] font-medium uppercase tracking-[0.16em] transition hover:text-emerald-400 ${
//                                     isDark ? 'text-slate-300' : 'text-slate-600'
//                                 }`}
//                             >
//                                 {item}
//                             </a>
//                         ))}
//                     </div>
//                     <button
//                         type="button"
//                         onClick={onToggleTheme}
//                         className={`hidden h-8 w-8 items-center justify-center rounded-full border text-[0.7rem] font-semibold transition sm:inline-flex ${
//                             isDark
//                                 ? 'border-slate-600 bg-slate-950/80 text-amber-300 hover:border-emerald-400 hover:text-emerald-200'
//                                 : 'border-slate-300 bg-white text-slate-700 hover:border-emerald-400 hover:text-emerald-600'
//                         }`}
//                         aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
//                     >
//                         {isDark ? (
//                             <span className="text-base" aria-hidden="true">
//                                 ☀️
//                             </span>
//                         ) : (
//                             <span className="text-base" aria-hidden="true">
//                                 🌙
//                             </span>
//                         )}
//                     </button>
//                     <a
//                         href="mailto:robelhaftom80@gmail.com"
//                         className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[0.7rem] font-semibold shadow-sm transition ${
//                             isDark
//                                 ? 'border-emerald-400/60 bg-slate-950/80 text-emerald-200 shadow-emerald-500/30 hover:bg-emerald-500 hover:text-slate-950 hover:shadow-lg hover:shadow-emerald-500/40'
//                                 : 'border-emerald-400/70 bg-emerald-500/90 text-white shadow-emerald-400/40 hover:bg-emerald-400 hover:text-slate-950 hover:shadow-lg hover:shadow-emerald-400/50'
//                         }`}
//                     >
//                         <span className="mr-1 text-xs" aria-hidden="true">
//                             ✉️
//                         </span>
//                         <span>Let&apos;s talk</span>
//                     </a>
//                 </div>
//             </nav>
//         </header>
//     );
// };

// export default Header;


import { motion } from 'framer-motion';

const Header = ({ isDark, onToggleTheme, scrolled }) => {
    const navItems = ['About', 'Skills', 'Experience', 'Education', 'Projects', 'Contact'];
    
    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed inset-x-0 top-0 z-40 backdrop-blur-lg transition-all duration-500 ${
                scrolled ? 'py-3' : 'py-4'
            } ${isDark 
                ? 'bg-slate-950/80 border-b border-slate-800/50' 
                : 'bg-white/80 border-b border-slate-200/50'
            }`}
        >
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <motion.a
                        href="#home"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-3"
                    >
                        <div className={`relative h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg ${
                            isDark ? 'shadow-emerald-500/30' : 'shadow-emerald-400/30'
                        }`}>
                            <span className="text-lg font-bold text-white">R</span>
                            {/* Animated border */}
                            <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-500 opacity-20 animate-pulse" />
                        </div>
                        <span className={`font-bold text-sm md:text-base tracking-tight ${
                            isDark ? 'text-slate-50' : 'text-slate-900'
                        }`}>
                            Robel Haftom
                        </span>
                    </motion.a>
                    
                    {/* Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        {navItems.map((item, index) => (
                            <motion.a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className={`text-xs font-medium uppercase tracking-wider transition-all duration-300 relative ${
                                    isDark ? 'text-slate-300 hover:text-emerald-400' : 'text-slate-600 hover:text-emerald-600'
                                }`}
                            >
                                {item}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-500 transition-all duration-300 group-hover:w-full" />
                            </motion.a>
                        ))}
                    </div>
                    
                    {/* Right side buttons */}
                    <div className="flex items-center gap-3">
                        {/* Theme toggle */}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={onToggleTheme}
                            className={`p-2 rounded-full border transition-all duration-300 ${
                                isDark 
                                    ? 'border-slate-700 bg-slate-900/40 hover:border-emerald-500 hover:bg-slate-800/40' 
                                    : 'border-slate-300 bg-white/80 hover:border-emerald-400 hover:bg-white'
                            }`}
                            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                        >
                            {isDark ? (
                                <span className="text-lg">☀️</span>
                            ) : (
                                <span className="text-lg">🌙</span>
                            )}
                        </motion.button>
                        
                        {/* Contact button */}
                        <motion.a
                            href="mailto:robelhaftom80@gmail.com"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold shadow-lg transition-all duration-300 ${
                                isDark 
                                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-emerald-500/30 hover:shadow-emerald-500/50' 
                                    : 'bg-gradient-to-r from-emerald-400 to-cyan-400 text-white shadow-emerald-400/30 hover:shadow-emerald-400/50'
                            }`}
                        >
                            <span>Let's Talk</span>
                            <span className="text-lg">👋</span>
                        </motion.a>
                    </div>
                </div>
            </div>
        </motion.header>
    );
};

export default Header;