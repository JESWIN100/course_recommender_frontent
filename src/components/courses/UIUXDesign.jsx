import React from 'react';
import { FaArrowLeft, FaPenNib, FaUsers, FaEye, FaDraftingCompass, FaLayerGroup, FaMagic, FaLightbulb } from 'react-icons/fa';
import { SiFigma, SiAdobexd, SiSketch, SiFramer } from 'react-icons/si';
import { Link } from 'react-router-dom';
import image from '../../assets/image-couse/ui-ux.png'
export default function UiUxRoadmap() {
    const sections = [
        { id: "research", title: "1. UX Research & Strategy", icon: <FaUsers className="text-rose-500" /> },
        { id: "wireframe", title: "2. Wireframing & IA", icon: <FaDraftingCompass className="text-indigo-500" /> },
        { id: "visual", title: "3. UI Design Theory", icon: <FaEye className="text-amber-500" /> },
        { id: "tools", title: "4. Mastering Figma", icon: <SiFigma className="text-purple-500" /> },
        { id: "prototype", title: "5. Prototyping & Testing", icon: <FaMagic className="text-pink-500" /> },
        { id: "portfolio", title: "6. Case Studies", icon: <FaLayerGroup className="text-blue-500" /> },
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Header */}
            <header className='bg-slate-900 text-white py-16 px-6 md:px-20'>
                <Link to="/" className="flex items-center gap-2 text-rose-400 hover:text-white mb-8 transition-all w-fit">
                    <FaArrowLeft /> Back To home
                </Link>
                <div className='max-w-4xl'>
                    <h1 className='text-4xl md:text-6xl font-extrabold mb-4'>UI/UX Design</h1>
                    <p className="text-xl text-slate-300 leading-relaxed">
                        Design for the human experience. Master the art of creating intuitive, beautiful, and user-centered digital products.
                    </p>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-6 pb-20">
                {/* Roadmap Image */}
                <div className="-mt-12 bg-white rounded-xl shadow-xl overflow-hidden mb-12 border-4 border-rose-500/20">
                    <div className="h-auto">
                    

 <img src={image}/>
</div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sticky Sidebar Navigation */}
                    <aside className="lg:col-span-1">
                        <div className="sticky top-8 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                            <h3 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-widest">Design Phases</h3>
                            <nav className="space-y-3">
                                {sections.map((section) => (
                                    <a key={section.id} href={`#${section.id}`} className="flex items-center gap-3 text-slate-600 hover:text-rose-600 transition-colors text-sm font-medium">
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
                            <h2 className="text-3xl font-bold text-slate-900">UI vs UX: What's the difference?</h2>
                            <p className="text-slate-600 text-lg">
                                <strong>User Experience (UX)</strong> focuses on the logical journey and how a user feels, while <strong>User Interface (UI)</strong> focuses on the visual touchpoints and aesthetic appeal.
                            </p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                                <div className="p-4 bg-rose-50 border-l-4 border-rose-500 rounded-r">
                                    <h4 className="font-bold flex items-center gap-2 text-rose-700"><FaUsers /> UX Design</h4>
                                    <p className="text-sm">User Personas, Empathy Maps, User Flows, and Usability Testing.</p>
                                </div>
                                <div className="p-4 bg-indigo-50 border-l-4 border-indigo-500 rounded-r">
                                    <h4 className="font-bold flex items-center gap-2 text-indigo-700"><FaPenNib /> UI Design</h4>
                                    <p className="text-sm">Typography, Color Theory, Layouts, and Design Systems.</p>
                                </div>
                            </div>
                        </section>

                        {/* Section 1: UX Research */}
                        <section id="research" className="scroll-mt-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <span className="bg-rose-100 p-2 rounded-lg"><FaUsers className="text-rose-600"/></span>
                                1. UX Research & Strategy
                            </h2>
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Understanding the User</h3>
                                    <p className="text-slate-600 mb-4">Great design starts with empathy. You must solve real problems for real people.</p>
                                    <ul className="grid grid-cols-2 gap-2 text-sm text-slate-500">
                                        <li>• Competitor Analysis</li>
                                        <li>• User Interviews</li>
                                        <li>• Card Sorting</li>
                                        <li>• Problem Statements</li>
                                    </ul>
                                </div>
                                
                            </div>
                        </section>

                        {/* Section 4: Tools */}
                        <section id="tools" className="scroll-mt-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <span className="bg-purple-100 p-2 rounded-lg"><SiFigma className="text-purple-600"/></span>
                                4. Mastering Design Tools
                            </h2>
                            <div className="bg-slate-900 text-slate-300 p-8 rounded-2xl shadow-lg space-y-6">
                                <div>
                                    <h3 className="text-white font-bold mb-2">Figma & Collaboration</h3>
                                    <p className="text-sm mb-4">The industry standard. Master Auto-layout, Components, and Design Systems.</p>
                                    <div className="flex flex-wrap gap-2">
                                        {['Auto-Layout', 'Variants', 'Prototypes', 'Tokens'].map(tool => (
                                            <span key={tool} className="bg-slate-800 px-3 py-1 rounded-full text-xs border border-slate-700">{tool}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Project Ideas */}
                        <section className="bg-rose-50 p-8 rounded-3xl border border-rose-100">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-rose-900">
                                <FaLightbulb className="text-yellow-500"/>
                                10 Portfolio Design Challenges
                            </h2>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-rose-800">
                                {[
                                    "Eco-friendly Grocery App", "Smart Home Control Hub", "Mental Health Tracker",
                                    "NFT Marketplace Redesign", "Travel Itinerary Planner", "Fintech Dashboard",
                                    "E-learning Mobile App", "Pet Adoption Portal", "AI Writing Assistant Interface",
                                    "Minimalist Portfolio Website"
                                ].map((project, i) => (
                                    <li key={i} className="flex items-center gap-2 bg-white/50 p-3 rounded-lg border border-rose-200">
                                        <span className="font-bold text-rose-400">0{i+1}</span> {project}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <footer className="pt-10 text-center border-t border-slate-200">
                            <h3 className="text-xl font-bold text-slate-800 mb-2">Design is never finished</h3>
                            <p className="text-slate-500">It’s just an iterative process of making things better.</p>
                        </footer>
                    </div>
                </div>
            </main>
        </div>
    );
}