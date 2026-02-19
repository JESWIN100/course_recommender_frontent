import React from 'react';
import { FaArrowLeft, FaDatabase, FaReact, FaServer, FaCode, FaGithub, FaCloudUploadAlt, FaLightbulb, FaPython } from 'react-icons/fa';
import { SiDjango, SiPostgresql, SiTailwindcss, SiRedis } from 'react-icons/si';
import { Link } from 'react-router-dom';

export default function PythonFullStack() {
    const sections = [
        { id: "essentials", title: "1. Python & Fundamentals", icon: <FaPython className="text-blue-500" /> },
        { id: "frontend", title: "2. React & UI", icon: <FaReact className="text-cyan-400" /> },
        { id: "backend", title: "3. Django or Flask", icon: <SiDjango className="text-green-800" /> },
        { id: "database", title: "4. PostgreSQL & ORM", icon: <SiPostgresql className="text-blue-600" /> },
        { id: "git", title: "5. Version Control", icon: <FaGithub /> },
        { id: "deployment", title: "6. Docker & Cloud", icon: <FaCloudUploadAlt className="text-purple-500" /> },
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Header */}
            <header className='bg-slate-900 text-white py-16 px-6 md:px-20'>
                <Link to="/" className="flex items-center gap-2 text-blue-400 hover:text-white mb-8 transition-all w-fit">
                    <FaArrowLeft /> Back To home
                </Link>
                <div className='max-w-4xl'>
                    <h1 className='text-4xl md:text-6xl font-extrabold mb-4'>Python Full-Stack Development</h1>
                    <p className="text-xl text-slate-300 leading-relaxed">
                        The modern Python roadmap. Build scalable web applications using React, Python, Django/FastAPI, and PostgreSQL.
                    </p>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-6 pb-20">
                {/* Roadmap Image - Swapped for Python context */}
                <div className="-mt-12 bg-white rounded-xl shadow-xl overflow-hidden mb-12 border-4 border-blue-500/20">
                    
                    <img 
                        src="https://www.apponix.com/storage/blogposts/4vv09Qn22QTlREqBuIZIIcY4SaKehqgL0tnkpcGw.png" 
                        alt="Python Roadmap"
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
                                    <a key={section.id} href={`#${section.id}`} className="flex items-center gap-3 text-slate-600 hover:text-blue-600 transition-colors text-sm font-medium">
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
                            <h2 className="text-3xl font-bold text-slate-900">What is Python Full-Stack?</h2>
                            <p className="text-slate-600 text-lg">
                                It is a powerful combination of <strong>React</strong> for the interactive frontend and <strong>Python</strong> for the logical backend. 
                                This stack is favored for AI integration, data-heavy applications, and rapid enterprise development.
                            </p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                                <div className="p-4 bg-cyan-50 border-l-4 border-cyan-500 rounded-r">
                                    <h4 className="font-bold flex items-center gap-2 text-cyan-700"><FaReact /> Frontend</h4>
                                    <p className="text-sm">React with Tailwind CSS for high-performance, responsive user interfaces.</p>
                                </div>
                                <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r">
                                    <h4 className="font-bold flex items-center gap-2 text-blue-700"><FaPython /> Backend</h4>
                                    <p className="text-sm">Django or FastAPI for secure, scalable APIs and business logic.</p>
                                </div>
                            </div>
                        </section>

                        {/* Section 1: Essentials */}
                        <section id="essentials" className="scroll-mt-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <span className="bg-blue-100 p-2 rounded-lg"><FaPython className="text-blue-600"/></span>
                                1. Python Mastery
                            </h2>
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Core & Advanced Python</h3>
                                    <p className="text-slate-600 mb-4">Mastering Python's syntax and its Object-Oriented nature is the first step.</p>
                                    <ul className="grid grid-cols-2 gap-2 text-sm text-slate-500">
                                        <li>• List Comprehensions</li>
                                        <li>• Decorators & Generators</li>
                                        <li>• OOP (Classes/Inheritance)</li>
                                        <li>• Virtual Environments (venv)</li>
                                    </ul>
                                </div>
                                <div className="pt-6 border-t border-slate-100">
                                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Modern Logic</h3>
                                    <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg text-xs overflow-x-auto">
                                        {`def get_data(user_id: int):\n    # Python Type Hinting & Async\n    user = await User.objects.get(id=user_id)\n    return f"Hello, {user.name}"`}
                                    </pre>
                                </div>
                            </div>
                        </section>

                        {/* Section 3 & 4: Backend & Database */}
                        <section id="backend" className="scroll-mt-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <span className="bg-green-100 p-2 rounded-lg"><SiDjango className="text-green-700"/></span>
                                3 & 4. Backend & Database
                            </h2>
                            <div className="bg-slate-900 text-slate-300 p-8 rounded-2xl shadow-lg space-y-6">
                                <div>
                                    <h3 className="text-white font-bold mb-2">Django & REST Framework</h3>
                                    <p className="text-sm mb-4">Build powerful APIs using DRF, handle Authentication (JWT), and manage Background Tasks with Celery.</p>
                                </div>
                                <div className="pt-6 border-t border-slate-700">
                                    <h3 className="text-white font-bold mb-2">PostgreSQL & ORM</h3>
                                    <p className="text-sm">The gold standard for relational data. Use Django ORM or SQLAlchemy to manage complex queries and migrations.</p>
                                </div>
                            </div>
                        </section>

                        {/* Project Ideas */}
                        <section className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-blue-900">
                                <FaLightbulb className="text-yellow-500"/>
                                10 Portfolio Project Ideas
                            </h2>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-blue-800">
                                {[
                                    "AI-Powered SaaS Dashboard", "Task Management with Celery", "Real-time Crypto Tracker",
                                    "E-learning Platform", "Blog with Markdown Support", "Inventory Management System",
                                    "Social Media with Django Channels", "Job Portal with Resume Parser", "Personal Finance Tracker",
                                    "Weather App with Data Visualization"
                                ].map((project, i) => (
                                    <li key={i} className="flex items-center gap-2 bg-white/50 p-3 rounded-lg border border-blue-200">
                                        <span className="font-bold text-blue-400">0{i+1}</span> {project}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <footer className="pt-10 text-center border-t border-slate-200">
                            <h3 className="text-xl font-bold text-slate-800 mb-2">Ready to start building?</h3>
                            <p className="text-slate-500">Python makes the complex feel simple. Dive into the code!</p>
                        </footer>
                    </div>
                </div>
            </main>
        </div>
    );
}