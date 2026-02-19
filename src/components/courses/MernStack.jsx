import React from 'react';
import { FaArrowLeft, FaDatabase, FaReact, FaServer, FaCode, FaGithub, FaCloudUploadAlt, FaLightbulb } from 'react-icons/fa';
import { SiMongodb, SiExpress, SiNodedotjs } from 'react-icons/si';
import { Link } from 'react-router-dom';

export default function MernStack() {
    const sections = [
        { id: "essentials", title: "1. Mastering the Essentials", icon: <FaCode className="text-orange-500" /> },
        { id: "react", title: "2. Exploring React", icon: <FaReact className="text-blue-400" /> },
        { id: "backend", title: "3. Express & Node.js", icon: <SiNodedotjs className="text-green-500" /> },
        { id: "database", title: "4. MongoDB & Mongoose", icon: <SiMongodb className="text-green-600" /> },
        { id: "git", title: "5. Version Control", icon: <FaGithub /> },
        { id: "deployment", title: "6. Deployments", icon: <FaCloudUploadAlt className="text-purple-500" /> },
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Header */}
            <header className='bg-slate-900 text-white py-16 px-6 md:px-20'>
                <Link to="/" className="flex items-center gap-2 text-purple-400 hover:text-white mb-8 transition-all w-fit">
                    <FaArrowLeft /> Back To home
                </Link>
                <div className='max-w-4xl'>
                    <h1 className='text-4xl md:text-6xl font-extrabold mb-4'>MERN Stack Development</h1>
                    <p className="text-xl text-slate-300 leading-relaxed">
                        The ultimate JavaScript roadmap. Build full-stack applications using MongoDB, Express, React, and Node.js.
                    </p>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-6 pb-20">
                {/* Roadmap Image */}
                <div className="-mt-12 bg-white rounded-xl shadow-xl overflow-hidden mb-12">
                    <img 
                        src="https://media.geeksforgeeks.org/wp-content/uploads/20240305101528/Roadmap-to-Mern-stack-developer-copy-(3).webp" 
                        alt="MERN Roadmap"
                        className="w-full h-auto"
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sticky Sidebar Navigation */}
                    <aside className="lg:col-span-1">
                        <div className="sticky top-8 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                            <h3 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-widest">Table of Contents</h3>
                            <nav className="space-y-3">
                                {sections.map((section) => (
                                    <a key={section.id} href={`#${section.id}`} className="flex items-center gap-3 text-slate-600 hover:text-purple-600 transition-colors text-sm font-medium">
                                        {section.icon} {section.title}
                                    </a>
                                ))}
                            </nav>
                        </div>
                    </aside>

                    {/* Content Area */}
                    <div className="lg:col-span-3 space-y-16">
                        {/* Intro Section */}
                        <section className="prose prose-slate max-w-none">
                            <h2 className="text-3xl font-bold text-slate-900">What is the MERN Stack?</h2>
                            <p className="text-slate-600 text-lg">
                                The MERN stack is a JavaScript stack designed for easier and faster deployment of full-stack web applications. 
                                It comprises 4 key technologies: <strong>MongoDB, Express, React, and Node.js</strong>.
                            </p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                                <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r">
                                    <h4 className="font-bold flex items-center gap-2"><FaReact /> Frontend</h4>
                                    <p className="text-sm">ReactJS for interactive, component-based User Interfaces.</p>
                                </div>
                                <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded-r">
                                    <h4 className="font-bold flex items-center gap-2"><SiNodedotjs /> Backend</h4>
                                    <p className="text-sm">Node.js & Express for server-side logic and API routing.</p>
                                </div>
                            </div>
                        </section>

                        {/* Section 1: Essentials */}
                        <section id="essentials" className="scroll-mt-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <span className="bg-orange-100 p-2 rounded-lg"><FaCode className="text-orange-600"/></span>
                                1. Mastering the Essentials
                            </h2>
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-800 mb-2">HTML & CSS</h3>
                                    <p className="text-slate-600 mb-4">The foundation of the web. Focus on Semantic HTML, Flexbox, Grid, and Responsive Design.</p>
                                    <ul className="grid grid-cols-2 gap-2 text-sm text-slate-500">
                                        <li>• Box Model</li>
                                        <li>• Forms & Validations</li>
                                        <li>• CSS Variables</li>
                                        <li>• Transitions/Animations</li>
                                    </ul>
                                </div>
                                <div className="pt-6 border-t border-slate-100">
                                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Modern JavaScript (ES6+)</h3>
                                    <p className="text-slate-600 mb-4">Mastering JS is non-negotiable. It powers every layer of the MERN stack.</p>
                                    <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg text-xs overflow-x-auto">
                                        {`const greet = () => console.log("Hello MERN!");\nconst { name, age } = user; // Destructuring\nawait fetch('/api/data'); // Async/Await`}
                                    </pre>
                                </div>
                            </div>
                        </section>

                        {/* Section 2: React */}
                        <section id="react" className="scroll-mt-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <span className="bg-blue-100 p-2 rounded-lg"><FaReact className="text-blue-600"/></span>
                                2. Exploring React
                            </h2>
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                                <p className="text-slate-600 mb-6">Build dynamic UI with functional components and hooks. Focus on State management and the Virtual DOM.</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {['useState', 'useEffect', 'useContext', 'useMemo', 'React Router', 'Custom Hooks'].map(hook => (
                                        <div key={hook} className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg text-sm font-medium">
                                            <div className="w-2 h-2 bg-blue-400 rounded-full" /> {hook}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* Section 3 & 4: Backend & Database */}
                        <section id="backend" className="scroll-mt-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <span className="bg-green-100 p-2 rounded-lg"><FaServer className="text-green-600"/></span>
                                3 & 4. Backend & Database
                            </h2>
                            <div className="bg-slate-900 text-slate-300 p-8 rounded-2xl shadow-lg space-y-6">
                                <div>
                                    <h3 className="text-white font-bold mb-2">Node.js & Express</h3>
                                    <p className="text-sm mb-4">Build robust REST APIs, handle middleware, and manage JWT authentication.</p>
                                </div>
                                <div className="pt-6 border-t border-slate-700">
                                    <h3 className="text-white font-bold mb-2">MongoDB & Mongoose</h3>
                                    <p className="text-sm">Flexible NoSQL storage. Use Mongoose to define schemas and perform CRUD operations.</p>
                                </div>
                            </div>
                        </section>

                        {/* Project Ideas */}
                        <section className="bg-purple-50 p-8 rounded-3xl border border-purple-100">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-purple-900">
                                <FaLightbulb className="text-yellow-500"/>
                                10 Portfolio Project Ideas
                            </h2>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-purple-800">
                                {[
                                    "Stock Market Portfolio", "Hospital Management", "Social Media Platform",
                                    "E-commerce Bookstore", "Real-time Chat App", "Restaurant Reservation",
                                    "Real Estate Portal", "Event Management", "Disaster Relief Tracker",
                                    "AI Restaurant Discovery"
                                ].map((project, i) => (
                                    <li key={i} className="flex items-center gap-2 bg-white/50 p-3 rounded-lg border border-purple-200">
                                        <span className="font-bold text-purple-400">0{i+1}</span> {project}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <footer className="pt-10 text-center border-t border-slate-200">
                            <h3 className="text-xl font-bold text-slate-800 mb-2">Ready to start building?</h3>
                            <p className="text-slate-500">The MERN stack journey is a marathon, not a sprint. Keep coding!</p>
                        </footer>
                    </div>
                </div>
            </main>
        </div>
    );
}