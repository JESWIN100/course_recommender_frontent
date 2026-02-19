import React from 'react';
import { FaArrowLeft, FaMobileAlt, FaCode, FaGithub, FaCloudUploadAlt, FaLightbulb, FaRocket, FaPalette } from 'react-icons/fa';
import { SiFlutter, SiDart, SiFirebase, SiGoogleplay, SiAppstore } from 'react-icons/si';
import { Link } from 'react-router-dom';
import image from '../../assets/image-couse/flutter.jpeg'
export default function FlutterRoadmap() {
    const sections = [
        { id: "dart", title: "1. Dart Fundamentals", icon: <SiDart className="text-blue-400" /> },
        { id: "widgets", title: "2. UI & Widgets", icon: <SiFlutter className="text-cyan-500" /> },
        { id: "state", title: "3. State Management", icon: <FaRocket className="text-purple-500" /> },
        { id: "backend", title: "4. Firebase & APIs", icon: <SiFirebase className="text-orange-500" /> },
        { id: "git", title: "5. Version Control", icon: <FaGithub /> },
        { id: "store", title: "6. App Store & Play Store", icon: <SiGoogleplay className="text-green-500" /> },
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Header */}
            <header className='bg-slate-900 text-white py-16 px-6 md:px-20'>
                <Link to="/" className="flex items-center gap-2 text-cyan-400 hover:text-white mb-8 transition-all w-fit">
                    <FaArrowLeft /> Back To home
                </Link>
                <div className='max-w-4xl'>
                    <h1 className='text-4xl md:text-6xl font-extrabold mb-4'>Flutter Development</h1>
                    <p className="text-xl text-slate-300 leading-relaxed">
                        Master cross-platform mobile development. Build beautiful, natively compiled applications for mobile, web, and desktop from a single codebase.
                    </p>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-6 pb-20">
                {/* Roadmap Image */}
                <div className="-mt-12 bg-white rounded-xl shadow-xl overflow-hidden mb-12 border-4 border-cyan-500/20">
                   <div className='max-h-90'>
                     <img src={image}/>
                   </div>
                    
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sticky Sidebar Navigation */}
                    <aside className="lg:col-span-1">
                        <div className="sticky top-8 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                            <h3 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-widest">Table of Contents</h3>
                            <nav className="space-y-3">
                                {sections.map((section) => (
                                    <a key={section.id} href={`#${section.id}`} className="flex items-center gap-3 text-slate-600 hover:text-cyan-600 transition-colors text-sm font-medium">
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
                            <h2 className="text-3xl font-bold text-slate-900">Why Choose Flutter?</h2>
                            <p className="text-slate-600 text-lg">
                                Flutter, developed by Google, allows you to create high-performance apps with a <strong>"Fast Development"</strong> cycle through Hot Reload and a rich set of <strong>fully-customizable widgets</strong>.
                            </p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                                <div className="p-4 bg-cyan-50 border-l-4 border-cyan-500 rounded-r">
                                    <h4 className="font-bold flex items-center gap-2 text-cyan-700"><FaPalette /> UI First</h4>
                                    <p className="text-sm">Declarative UI where everything is a widget. Pixel-perfect control over every frame.</p>
                                </div>
                                <div className="p-4 bg-orange-50 border-l-4 border-orange-500 rounded-r">
                                    <h4 className="font-bold flex items-center gap-2 text-orange-700"><SiFirebase /> Serverless</h4>
                                    <p className="text-sm">Seamless integration with Firebase for Authentication, Database, and Analytics.</p>
                                </div>
                            </div>
                        </section>

                        {/* Section 1: Dart */}
                        <section id="dart" className="scroll-mt-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <span className="bg-blue-100 p-2 rounded-lg"><SiDart className="text-blue-600"/></span>
                                1. Dart Fundamentals
                            </h2>
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-800 mb-2">The Engine Behind Flutter</h3>
                                    <p className="text-slate-600 mb-4">Mastering Dart is essential for logic and data handling. Focus on Sound Null Safety.</p>
                                    <ul className="grid grid-cols-2 gap-2 text-sm text-slate-500">
                                        <li>• Null Safety (?)</li>
                                        <li>• Async/Await & Futures</li>
                                        <li>• Streams & Sinks</li>
                                        <li>• Mixins & Extensions</li>
                                    </ul>
                                </div>
                                <div className="pt-6 border-t border-slate-100">
                                    <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg text-xs overflow-x-auto">
                                        {`void main() {\n  final user = User(name: 'Dev');\n  print('Hello \${user.name}');\n}\n// Dart is strongly typed!`}
                                    </pre>
                                </div>
                            </div>
                        </section>

                        {/* Section 3: State Management */}
                        <section id="state" className="scroll-mt-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <span className="bg-purple-100 p-2 rounded-lg"><FaRocket className="text-purple-600"/></span>
                                3. State Management
                            </h2>
                            <div className="bg-slate-900 text-slate-300 p-8 rounded-2xl shadow-lg space-y-6">
                                <div>
                                    <h3 className="text-white font-bold mb-2">The "Brain" of the App</h3>
                                    <p className="text-sm mb-4">Choose a pattern to manage data flow across your application screens efficiently.</p>
                                    <div className="flex flex-wrap gap-2">
                                        {['Provider', 'Riverpod', 'Bloc / Cubit', 'GetX'].map(tech => (
                                            <span key={tech} className="bg-slate-800 px-3 py-1 rounded-full text-xs border border-slate-700">{tech}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Project Ideas */}
                        <section className="bg-cyan-50 p-8 rounded-3xl border border-cyan-100">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-cyan-900">
                                <FaLightbulb className="text-yellow-500"/>
                                Flutter Portfolio Projects
                            </h2>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-cyan-800">
                                {[
                                    "Food Delivery App UI", "Real-time Crypto Tracker", "Fitness Tracker with Charts",
                                    "E-commerce with Stripe", "Music Player with Local DB", "Quiz App (Firebase)",
                                    "Movie Discovery (TMDB API)", "Travel Booking App", "Personal Expense Manager",
                                    "Chat App with Cloud Firestore"
                                ].map((project, i) => (
                                    <li key={i} className="flex items-center gap-2 bg-white/50 p-3 rounded-lg border border-cyan-200">
                                        <span className="font-bold text-cyan-400">0{i+1}</span> {project}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <footer className="pt-10 text-center border-t border-slate-200">
                            <h3 className="text-xl font-bold text-slate-800 mb-2">Build Once, Run Anywhere</h3>
                            <p className="text-slate-500">The mobile world is at your fingertips. Keep Fluttering!</p>
                        </footer>
                    </div>
                </div>
            </main>
        </div>
    );
}