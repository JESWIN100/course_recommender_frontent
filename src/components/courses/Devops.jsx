import React from 'react';
import { FaArrowLeft, FaGithub, FaLightbulb, FaTerminal, FaDocker, FaInfinity, FaServer } from 'react-icons/fa';
import { SiKubernetes, SiTerraform, SiLinux } from 'react-icons/si';
import { Link } from 'react-router-dom';

export default function Devops() {
    const sections = [
        { id: "linux", title: "1. Linux & Scripting", icon: <SiLinux className="text-orange-500" /> },
        { id: "git", title: "2. Git & Version Control", icon: <FaGithub /> },
        { id: "docker", title: "3. Containerization (Docker)", icon: <FaDocker className="text-blue-500" /> },
        { id: "cicd", title: "4. CI/CD Pipelines", icon: <FaInfinity className="text-blue-400" /> },
        { id: "iac", title: "5. Infrastructure as Code", icon: <SiTerraform className="text-purple-600" /> },
        { id: "cloud", title: "6. Cloud & Orchestration", icon: <SiKubernetes className="text-blue-600" /> },
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Header */}
            <header className='bg-slate-900 text-white py-16 px-6 md:px-20'>
                <Link to="/" className="flex items-center gap-2 text-blue-400 hover:text-white mb-8 transition-all w-fit">
                    <FaArrowLeft /> Back To home
                </Link>
                <div className='max-w-4xl'>
                    <h1 className='text-4xl md:text-6xl font-extrabold mb-4'>DevOps Engineering</h1>
                    <p className="text-xl text-slate-300 leading-relaxed">
                        The bridge between Dev and Ops. Master automation, scalability, and cloud infrastructure management.
                    </p>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-6 pb-20">
                {/* Roadmap Image */}
                <div className="-mt-12 bg-white rounded-xl shadow-xl overflow-hidden mb-12">
                    
                    <img
                    src='https://www.ryadel.com/wp-content/uploads/2019/06/devops-lifecycle-with-toolchains-tool.jpg'
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sticky Sidebar Navigation */}
                    <aside className="lg:col-span-1">
                        <div className="sticky top-8 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                            <h3 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-widest">Table of Contents</h3>
                            <nav className="space-y-3">
                                {sections.map((section) => (
                                    <a key={section.id} href={`#${section.id}`} className="flex items-center gap-3 text-slate-600 hover:text-blue-500 transition-colors text-sm font-medium">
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
                            <h2 className="text-3xl font-bold text-slate-900">What is DevOps?</h2>
                            <p className="text-slate-600 text-lg">
                                DevOps is a set of practices that combines software development (Dev) and IT operations (Ops). 
                                It aims to shorten the systems development life cycle and provide continuous delivery with high software quality.
                            </p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                                <div className="p-4 bg-orange-50 border-l-4 border-orange-500 rounded-r">
                                    <h4 className="font-bold flex items-center gap-2"><FaTerminal /> Automation</h4>
                                    <p className="text-sm">Bash/Python scripting to automate repetitive server tasks.</p>
                                </div>
                                <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r">
                                    <h4 className="font-bold flex items-center gap-2">
                                        {/* <SiAmazonaws />  */}
                                        Cloud Infrastructure</h4>
                                    <p className="text-sm">Managing resources on AWS, Azure, or Google Cloud.</p>
                                </div>
                            </div>
                        </section>

                        {/* Section 1: Linux & Scripting */}
                        <section id="linux" className="scroll-mt-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <span className="bg-orange-100 p-2 rounded-lg"><SiLinux className="text-orange-600"/></span>
                                1. Linux & Scripting
                            </h2>
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-800 mb-2">OS Fundamentals</h3>
                                    <p className="text-slate-600 mb-4">You cannot manage servers without knowing Linux. Focus on CLI, SSH, and Permissions.</p>
                                    <ul className="grid grid-cols-2 gap-2 text-sm text-slate-500">
                                        <li>• Bash Scripting</li>
                                        <li>• File Systems</li>
                                        <li>• Networking (IPs/DNS)</li>
                                        <li>• Process Management</li>
                                    </ul>
                                </div>
                                <div className="pt-6 border-t border-slate-100">
                                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Automation Snippet</h3>
                                    <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg text-xs overflow-x-auto">
                                        {`# Simple backup script\ntar -czf backup.tar.gz /var/www/html\nscp backup.tar.gz user@remote:/backups/\ncrontab -e # Schedule it!`}
                                    </pre>
                                </div>
                            </div>
                        </section>

                        {/* Section 3 & 4: Docker & CI/CD */}
                        <section id="docker" className="scroll-mt-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <span className="bg-blue-100 p-2 rounded-lg"><FaDocker className="text-blue-600"/></span>
                                3 & 4. Containers & CI/CD
                            </h2>
                            <div className="bg-slate-900 text-slate-300 p-8 rounded-2xl shadow-lg space-y-6">
                                <div>
                                    <h3 className="text-white font-bold mb-2">Docker & Microservices</h3>
                                    <p className="text-sm mb-4">Package applications into lightweight containers that run anywhere consistently.</p>
                                </div>
                                <div className="pt-6 border-t border-slate-700">
                                    <h3 className="text-white font-bold mb-2">GitHub Actions / Jenkins</h3>
                                    <p className="text-sm">Automate the "Test, Build, Deploy" process so code goes to production safely on every push.</p>
                                </div>
                            </div>
                        </section>

                        {/* Project Ideas */}
                        <section className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-blue-900">
                                <FaLightbulb className="text-yellow-500"/>
                                DevOps Portfolio Projects
                            </h2>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-blue-800">
                                {[
                                    "Multi-tier App Dockerization", "CI/CD Pipeline for React App", "Static Site on AWS S3/CloudFront",
                                    "Kubernetes Cluster Setup (K8s)", "Terraform AWS Infrastructure", "Prometheus/Grafana Monitoring",
                                    "Serverless API with Lambda", "Zero-Downtime Deployment", "Auto-scaling Web Cluster",
                                    "Centralized Logging with ELK"
                                ].map((project, i) => (
                                    <li key={i} className="flex items-center gap-2 bg-white/50 p-3 rounded-lg border border-blue-200">
                                        <span className="font-bold text-blue-400">0{i+1}</span> {project}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <footer className="pt-10 text-center border-t border-slate-200">
                            <h3 className="text-xl font-bold text-slate-800 mb-2">Automate Everything</h3>
                            <p className="text-slate-500">If you have to do it twice, write a script for it.</p>
                        </footer>
                    </div>
                </div>
            </main>
        </div>
    );
}