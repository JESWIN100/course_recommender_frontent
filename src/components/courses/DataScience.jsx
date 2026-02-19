import React from 'react';
import { FaArrowLeft, FaPython, FaChartBar, FaBrain, FaCalculator, FaDatabase, FaLightbulb } from 'react-icons/fa';
import { SiPandas, SiNumpy, SiScikitlearn, SiPytorch, SiTensorflow, SiJupyter } from 'react-icons/si';
import { Link } from 'react-router-dom';

export default function DataScienceRoadmap() {
    const sections = [
        { id: "foundations", title: "1. Python & Math", icon: <FaCalculator className="text-blue-500" /> },
        { id: "wrangling", title: "2. Data Wrangling", icon: <SiPandas className="text-purple-600" /> },
        { id: "visualization", title: "3. Visualization (EDA)", icon: <FaChartBar className="text-orange-500" /> },
        { id: "ml", title: "4. Machine Learning", icon: <SiScikitlearn className="text-orange-400" /> },
        { id: "deep-learning", title: "5. Deep Learning & AI", icon: <FaBrain className="text-pink-500" /> },
        { id: "projects", title: "6. Project Ideas", icon: <FaLightbulb className="text-yellow-500" /> },
    ];

    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            {/* Header Section */}
            <header className='bg-indigo-950 text-white py-16 px-6 md:px-20'>
                <Link to="/" className="flex items-center gap-2 text-indigo-300 hover:text-white mb-8 transition-all w-fit">
                    <FaArrowLeft /> Back To home
                </Link>
                <div className='max-w-4xl'>
                    <h1 className='text-4xl md:text-6xl font-extrabold mb-4'>Data Science Roadmap</h1>
                    <p className="text-xl text-indigo-200 leading-relaxed">
                        Transform raw data into actionable insights. Master Python, Statistics, Machine Learning, and Neural Networks.
                    </p>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 pb-20">
                {/* Roadmap Infographic Placeholder */}
                <div className="-mt-12 bg-white rounded-xl shadow-xl overflow-hidden mb-12 border border-slate-200">
                    <img 
                        src="https://www.samwestby.com/2023/roadmap.png" 
                        alt="Data Science Roadmap"
                        className="w-full h-auto object-cover"
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                    {/* Sticky TOC */}
                    <aside className="lg:col-span-1">
                        <div className="sticky top-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                            <h3 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Learning Path</h3>
                            <nav className="space-y-4">
                                {sections.map((section) => (
                                    <a key={section.id} href={`#${section.id}`} className="flex items-center gap-3 text-slate-600 hover:text-indigo-600 transition-colors text-sm font-semibold">
                                        {section.icon} {section.title}
                                    </a>
                                ))}
                            </nav>
                        </div>
                    </aside>

                    {/* Content Section */}
                    <div className="lg:col-span-3 space-y-16">
                        
                        {/* 1. Foundations */}
                        <section id="foundations" className="scroll-mt-8">
                            <h2 className="text-3xl font-bold text-slate-900 mb-6">1. Mastering the Foundations</h2>
                            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                                <div className="flex items-center gap-4 mb-4">
                                    <FaPython className="text-4xl text-blue-500" />
                                    <h3 className="text-xl font-bold">Python for Data Science</h3>
                                </div>
                                <p className="text-slate-600 mb-6">Focus on List Comprehensions, Lambda functions, and OOP. Parallelly, brush up on <strong>Linear Algebra</strong> and <strong>Inferential Statistics</strong>.</p>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-sm font-mono">Variables & Loops</div>
                                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-sm font-mono">Probability Theory</div>
                                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-sm font-mono">Hypothesis Testing</div>
                                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-sm font-mono">Matrix Calculus</div>
                                </div>
                            </div>
                        </section>

                        {/* 2. Data Wrangling */}
                        <section id="wrangling" className="scroll-mt-8">
                            <h2 className="text-3xl font-bold text-slate-900 mb-6">2. Data Wrangling & Analysis</h2>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                                <div className="p-6 bg-purple-50 rounded-2xl border border-purple-100">
                                    <SiPandas className="text-3xl text-purple-700 mb-3" />
                                    <h4 className="font-bold mb-2">Pandas</h4>
                                    <p className="text-sm text-purple-900/70">Master DataFrames, GroupBy operations, and handling missing values.</p>
                                </div>
                                <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
                                    <SiNumpy className="text-3xl text-blue-700 mb-3" />
                                    <h4 className="font-bold mb-2">NumPy</h4>
                                    <p className="text-sm text-blue-900/70">Efficient numerical computation and multi-dimensional array processing.</p>
                                </div>
                            </div>
                        </section>

                        {/* 4. Machine Learning */}
                        <section id="ml" className="scroll-mt-8">
                            <h2 className="text-3xl font-bold text-slate-900 mb-6">4. Machine Learning</h2>
                            <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl overflow-hidden relative">
                                <div className="relative z-10">
                                    <h3 className="text-2xl font-bold mb-4">The Scikit-Learn Era</h3>
                                    <p className="text-slate-400 mb-6">Learn to implement Supervised and Unsupervised algorithms to predict outcomes.</p>
                                    <ul className="space-y-3">
                                        <li className="flex items-center gap-3"><span className="text-green-400 font-bold">✔</span> Linear & Logistic Regression</li>
                                        <li className="flex items-center gap-3"><span className="text-green-400 font-bold">✔</span> Random Forests & XGBoost</li>
                                        <li className="flex items-center gap-3"><span className="text-green-400 font-bold">✔</span> K-Means Clustering</li>
                                        <li className="flex items-center gap-3"><span className="text-green-400 font-bold">✔</span> Dimensionality Reduction (PCA)</li>
                                    </ul>
                                </div>
                                <SiScikitlearn className="absolute -bottom-10 -right-10 text-slate-800 text-[200px] rotate-12" />
                            </div>
                        </section>

                        {/* Projects Section */}
                        <section id="projects" className="scroll-mt-8 bg-indigo-50 p-8 rounded-3xl border border-indigo-100">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-indigo-900">
                                <FaLightbulb className="text-yellow-500"/>
                                Top 10 Data Science Projects
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    "Stock Price Forecasting", "Customer Churn Prediction", "Spam Email Classifier",
                                    "Uber Trip Data Analysis", "Netflix Recommendation Engine", "Heart Disease Diagnosis",
                                    "Sentiment Analysis on Twitter", "Air Quality Index Predictor", "Retail Sales Forecasting",
                                    "Human Activity Recognition"
                                ].map((project, i) => (
                                    <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-xl border border-indigo-200/50 shadow-sm">
                                        <span className="bg-indigo-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold">{i+1}</span>
                                        <span className="text-slate-700 font-medium">{project}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <footer className="text-center py-10 border-t border-slate-200">
                            <p className="text-slate-500 font-medium italic">"In God we trust. All others must bring data." – W. Edwards Deming</p>
                        </footer>
                    </div>
                </div>
            </main>
        </div>
    );
}