import React from 'react';
import { FaArrowLeft, FaShieldAlt, FaTerminal, FaNetworkWired, FaLock, FaGithub, FaBug, FaLightbulb, FaUserShield } from 'react-icons/fa';
import { SiKalilinux, SiWireshark, SiPython } from 'react-icons/si';
import { Link } from 'react-router-dom';

export default function CybersecurityRoadmap() {
    const sections = [
        { id: "foundations", title: "1. Networking & OS", icon: <FaNetworkWired className="text-blue-500" /> },
        { id: "linux", title: "2. Linux & Scripting", icon: <FaTerminal className="text-slate-700" /> },
        { id: "security-ops", title: "3. Security Operations", icon: <FaShieldAlt className="text-green-500" /> },
        { id: "pentesting", title: "4. Ethical Hacking", icon: <FaBug className="text-red-500" /> },
        { id: "cloud-sec", title: "5. Cloud Security", icon: <FaLock className="text-purple-500" /> },
        { id: "grc", title: "6. GRC & Compliance", icon: <FaUserShield className="text-orange-500" /> },
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Header */}
            <header className='bg-slate-900 text-white py-16 px-6 md:px-20'>
                <Link to="/" className="flex items-center gap-2 text-red-400 hover:text-white mb-8 transition-all w-fit">
                    <FaArrowLeft /> Back To Home
                </Link>
                <div className='max-w-4xl'>
                    <h1 className='text-4xl md:text-6xl font-extrabold mb-4'>Cybersecurity Professional</h1>
                    <p className="text-xl text-slate-300 leading-relaxed">
                        Defend the digital frontier. A comprehensive guide from networking fundamentals to advanced offensive and defensive security.
                    </p>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-6 pb-20">
                {/* Roadmap Image Placeholder */}
                <div className="-mt-12 bg-white rounded-xl shadow-xl overflow-hidden mb-12 border-b-4 border-red-500">
                    <img 
                        src="https://www.slidekit.com/wp-content/uploads/2025/05/Cyber-Security-Roadmap-PowerPoint-Template.jpg" 
                        alt="Cybersecurity Roadmap"
                        className="w-full h-auto"
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sticky Sidebar */}
                    <aside className="lg:col-span-1">
                        <div className="sticky top-8 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                            <h3 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-widest">Learning Path</h3>
                            <nav className="space-y-3">
                                {sections.map((section) => (
                                    <a key={section.id} href={`#${section.id}`} className="flex items-center gap-3 text-slate-600 hover:text-red-600 transition-colors text-sm font-medium">
                                        {section.icon} {section.title}
                                    </a>
                                ))}
                            </nav>
                        </div>
                    </aside>

                    {/* Content Area */}
                    <div className="lg:col-span-3 space-y-16">
                        <section className="prose prose-slate max-w-none">
                            <h2 className="text-3xl font-bold text-slate-900">Why Cybersecurity?</h2>
                            <p className="text-slate-600 text-lg">
                                In an era of constant digital threats, security is no longer an afterthought. This roadmap covers the <strong>CIA Triad</strong> (Confidentiality, Integrity, Availability) and the technical skills needed to protect infrastructure.
                            </p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                                <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r">
                                    <h4 className="font-bold flex items-center gap-2 text-red-700"><FaBug /> Red Team</h4>
                                    <p className="text-sm">Offensive security, penetration testing, and ethical hacking.</p>
                                </div>
                                <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r">
                                    <h4 className="font-bold flex items-center gap-2 text-blue-700"><FaShieldAlt /> Blue Team</h4>
                                    <p className="text-sm">Defensive security, SOC analysis, and incident response.</p>
                                </div>
                            </div>
                        </section>

                        {/* Section 1: Foundations */}
                        <section id="foundations" className="scroll-mt-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <span className="bg-blue-100 p-2 rounded-lg"><FaNetworkWired className="text-blue-600"/></span>
                                1. Networking & OS Foundations
                            </h2>
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Core Networking</h3>
                                    <p className="text-slate-600 mb-4">You can't protect what you don't understand. Master how data moves.</p>
                                    <ul className="grid grid-cols-2 gap-2 text-sm text-slate-500">
                                        <li>• OSI Model & TCP/IP</li>
                                        <li>• DNS, HTTP, HTTPS, SSH</li>
                                        <li>• Subnetting & VLANs</li>
                                        <li>• Wireshark Packet Analysis</li>
                                    </ul>
                                </div>
                                <div className="pt-6 border-t border-slate-100">
                                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Python for Security</h3>
                                    <p className="text-slate-600 mb-4">Automate boring tasks and build custom security tools.</p>
                                    <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg text-xs overflow-x-auto">
                                        {`# Simple Port Scanner\nimport socket\nsock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\nresult = sock.connect_ex(('127.0.0.1', 80))`}
                                    </pre>
                                </div>
                            </div>
                        </section>

                        {/* Labs/Project Ideas */}
                        <section className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white">
                                <FaLightbulb className="text-yellow-400"/>
                                Hands-on Security Labs
                            </h2>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-300">
                                {[
                                    "Build a Homelab with Proxmox", "Set up a pfSense Firewall", "Identify Vulnerabilities (OWASP Top 10)",
                                    "Analyze Malware in a Sandbox", "Network Traffic Monitoring (Snort)", "Password Cracking (Hashcat)",
                                    "Capture The Flag (TryHackMe/HTB)", "Incident Response Playbook", "AWS S3 Bucket Hardening",
                                    "SQL Injection Prevention Lab"
                                ].map((project, i) => (
                                    <li key={i} className="flex items-center gap-2 bg-slate-800 p-3 rounded-lg border border-slate-700">
                                        <span className="font-bold text-red-500">{i+1}</span> {project}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <footer className="pt-10 text-center border-t border-slate-200">
                            <h3 className="text-xl font-bold text-slate-800 mb-2">The Quiet Professional</h3>
                            <p className="text-slate-500">Cybersecurity is a constant game of cat and mouse. Stay curious and stay ethical.</p>
                        </footer>
                    </div>
                </div>
            </main>
        </div>
    );
}