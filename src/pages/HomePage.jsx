import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import { FaArrowRight, FaBrain, FaChevronRight, FaClipboardList, FaGraduationCap, FaLightbulb, FaRocket, FaSearch, FaUserGraduate } from "react-icons/fa";

export default function HomePage() {
  const { user } = useSelector(s => s.auth);
  const dash = user ? (user.role === "admin" ? "/admin" : "/student") : "/login";

 const popularCourses = [
  { 
    name: "MERN Stack Development", 
    path: "/course/mern",
    category: "Software Engineering", 
    level: "Beginner",
    image: "https://www.guvi.in/blog/wp-content/uploads/2024/05/1-1.webp",
  },
  { 
    name: "Data Science Professional Certificate", 
    path: "/course/data-science",
    category: "Data Science", 
    level: "Intermediate",
    image: "https://cdn.prod.website-files.com/63ccf2f0ea97be12ead278ed/644a18b637053fa3709c5ba2_what-is-data-science.jpg"
  },
  { 
    name: "UI/UX Design Specialization", 
    path: "/course/ui-ux",
    category: "Design", 
    level: "Beginner",
    image: "https://imgproxy.domestika.org/unsafe/rs:fill/plain/src://course-images/000/055/620/55620-original.jpg?1743166108"
  },
  { 
    name: "Cyber Security Operations", 
    path: "/course/cyber-security",
    category: "IT Security", 
    level: "Advanced",
    image: "https://www.ansecurity.com/wp-content/uploads/2025/06/%D0%9E%D0%B1%D0%BB%D0%BE%D0%B6%D0%BA%D0%B0-2560%D1%851600.jpg-1.webp"
  },
  { 
    name: "Python Full Stack", 
    path: "/course/python",
    category: "Computer Science", 
    level: "Beginner",
    image: "https://www.webasha.com/uploads/course/images/65191ee47aed71696145124.Full_Stack_Python_Developer.jpg"
  },
  { 
    name: "DevOps Engineering", 
    path: "/course/devops",
    category: "Cloud Computing", 
    level: "Intermediate",
    image: "https://miro.medium.com/v2/resize:fit:1400/1*85S_qYuuTNKJDkqI-dwWGg.jpeg"
  },
  { 
    name: "Machine Learning with AI", 
    path: "/course/machine-learning",
    category: "Artificial Intelligence", 
    level: "Advanced",
    image: "https://assets.qlik.com/image/upload/f_auto/q_auto/v1702364735/qlik/glossary/augmented-analytics/seo-hero-machine-learning-vs-ai_kls4c0.jpg"
  },
  { 
    name: "Flutter", 
    path: "/course/flutter",
    category: "Mobile Applications", 
    level: "Intermediate",
    image: "https://essencesoftwares.com/wp-content/uploads/2021/06/flutter-logo-sharing.png"
  },
];


const newsItems = [
    {
      id: 1,
      category: "Free Certificate",
      title: "Google AI Essentials 2026",
      details: "Learn to use Gemini and AI tools to automate daily tasks. 100% free through Google Skills portal.",
      tag: "Trending",
      linkText: "Enroll Free"
    },
    {
      id: 2,
      category: "Scholarship",
      title: "Google Career Certificates - India",
      details: "Google is offering 100,000 scholarships for Data Analytics, Cybersecurity, and UX Design in 2026.",
      tag: "Apply Now",
      linkText: "Check Eligibility"
    },
    {
      id: 3,
      category: "Tech News",
      title: "MERN Stack in 2026",
      details: "New updates to React 19 and Node.js 24 are making full-stack development 40% faster.",
      tag: "New Update",
      linkText: "Read More"
    }
  ];



  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Navbar - Coursera Style */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-4 border-b border-gray-200 sticky top-0 bg-white z-50">
        <div className="flex items-center gap-8">
          <h1 className="text-2xl font-bold text-[#0056D2] tracking-tight">
            Smartpath
          </h1>
        
          <div className="hidden md:flex relative items-center">
            <input 
              type="text" 
              placeholder="What do you want to learn?" 
              className="border border-gray-400 rounded-sm py-2 px-4 w-80 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
            />
            <div className="bg-[#0056D2] p-2.5 rounded-r-sm absolute right-0 cursor-pointer">
              <FaSearch className="text-white text-xs" />
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <Link to="/login" className="text-gray-700 hover:text-blue-700 text-sm font-medium">Log In</Link>
          <Link to="/register" className="bg-[#0056D2] text-white px-5 py-2.5 rounded-md font-bold text-sm hover:bg-blue-700 transition-colors">
            Join for Free
          </Link>
        </div>
      </nav>

      {/* Hero Section - Split Layout */}
      <header className="flex flex-col md:flex-row items-center px-6 md:px-20 py-16 gap-12 max-w-7xl mx-auto">
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-5xl md:text-6xl font-bold leading-tight">
            Learn Without <br /> <span className="text-[#0056D2]">Limits</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Not sure where to start? Our AI-driven system analyzes your skills and goals to recommend the perfect career path.
          </p>
          
        </div>
        <div className="md:w-1/2">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
            alt="Students Learning" 
            className="rounded-lg shadow-xl "
          />
        </div>
      </header>


      <section className="py-24 bg-white px-6 md:px-20 max-w-7xl mx-auto">
  <div className="text-center mb-16">
    <h3 className="text-4xl font-bold mb-4">How CourseRecommender Works</h3>
    <div className="w-16 h-1.5 bg-[#0056D2] mx-auto mb-6"></div>
    <p className="text-gray-600 max-w-2xl mx-auto text-lg">
      Our intelligent system analyzes your interests and skills to recommend the most suitable career course.
    </p>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    {[
      {
        icon: <FaUserGraduate />,
        title: "Student Registration",
        desc: "Create an account and securely log in using JWT authentication."
      },
      {
        icon: <FaClipboardList />,
        title: "Smart Questionnaire",
        desc: "Answer 10–15 structured questions about your interests, skills, and career goals."
      },
      {
        icon: <FaLightbulb />,
        title: "AI-Based Recommendation",
        desc: "Our rule-based engine evaluates your responses and suggests the best-fit course instantly."
      }
    ].map((item, i) => (
      <div
        key={i}
        className="group p-10 rounded-2xl bg-white border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300"
      >
        <div className="w-14 h-14 bg-blue-50 text-[#0056D2] rounded-lg flex items-center justify-center text-2xl mb-6 group-hover:bg-[#0056D2] group-hover:text-white transition-colors">
          {item.icon}
        </div>
        <h4 className="text-xl font-bold mb-3">{item.title}</h4>
        <p className="text-gray-600 leading-relaxed">{item.desc}</p>
      </div>
    ))}
  </div>
</section>

 

      {/* Course Grid - Clean Cards */}
      <section className="py-20 px-6 md:px-20 max-w-7xl mx-auto">
        <div className="mb-10">
          <h3 className="text-3xl font-bold mb-2">Explore Popular Tech Paths</h3>
          <div className="w-20 h-1 bg-[#0056D2]"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {popularCourses.map((course, i) => (
            
            <div 
              key={i} 
              className="group border border-gray-200 rounded-sm overflow-hidden hover:shadow-lg transition-shadow cursor-pointer flex flex-col"
            >
              <Link to={course.path}>
              
              <div className="h-40 bg-slate-200 relative overflow-hidden">
                 <img
                  src={course.image}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                 />
                 
              </div>
              <div className="p-4 flex-grow border-t-4 border-transparent group-hover:border-[#0056D2] transition-all">
                <p className="text-xs font-bold text-gray-500 uppercase">{course.category}</p>
                <h4 className="text-md font-bold mt-2 group-hover:text-[#0056D2]">{course.name}</h4>
                <p className="text-sm text-gray-600 mt-4">{course.level}</p>
              </div>
              </Link>
            </div>
          ))}
        </div>
      </section>


<section className="bg-[#0f172a] py-20 px-6">
  <div className="max-w-7xl  mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
    
    <div>
      <p className="text-5xl font-extrabold mb-2 text-blue-400">10+</p>
      <p className="text-slate-300 font-medium">Career-Focused Courses</p>
    </div>

    <div>
      <p className="text-5xl font-extrabold mb-2 text-blue-400">15</p>
      <p className="text-slate-300 font-medium">Smart Evaluation Questions</p>
    </div>

    
   <div className="hover:scale-105 transition duration-300">
      <p className="text-5xl font-extrabold mb-2 text-blue-400">18+</p>
      <p className="text-slate-300 font-medium">Google & Industry Certificates</p>
    </div>
    
    <div className="hover:scale-105 transition duration-300">
      <p className="text-5xl font-extrabold mb-2 text-blue-400">24/7</p>
      <p className="text-slate-300 font-medium">Dedicated Support</p>
    </div>

  </div>
</section>

      {/* Careers / Openings Section */}
     <section className="py-20 bg-slate-50 px-6 md:px-20">
  <div className="max-w-7xl mx-auto">
    {/* Header Section */}
    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
      <div>
        <h3 className="text-3xl font-bold mb-2">Explore Careers at Smartpath</h3>
        <p className="text-gray-600">Join our mission to redefine education through AI.</p>
        <div className="w-20 h-1 bg-[#0056D2] mt-4"></div>
      </div>
      <Link to="/student-caeers" className="text-[#0056D2] font-bold flex items-center gap-2 hover:underline group">
        View all openings 
        <FaChevronRight className="text-xs transition-transform group-hover:translate-x-1" />
      </Link>
    </div>

    {/* Jobs Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
      {/* Job Card Component (Repeatable) */}
      {[
        { title: "Senior MERN Stack Developer", cat: "Engineering", type: "Remote • Full-time • $80k - $120k", color: "blue", path: "mern-dev" },
        { title: "UI/UX Product Designer", cat: "Product", type: "Hybrid • Full-time • Competitive", color: "purple", path: "uiux-designer" },
        { title: "Curriculum Specialist (AI)", cat: "Education", type: "Remote • Contract • Hourly", color: "green", path: "ai-curriculum" },
        { title: "Admin & Operations Lead", cat: "Administration", type: "On-site (NY) • Full-time", color: "orange", path: "admin-lead" },
      ].map((job, index) => (
        <div key={index} className="bg-slate-50 rounded-xl p-8 border border-gray-200 hover:border-blue-400 hover:bg-white  hover:shadow-lg transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div>
            <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2 py-1 rounded bg-${job.color}-50 text-${job.color}-600`}>
              {job.cat}
            </span>
            <h4 className="text-xl font-bold mt-3">{job.title}</h4>
            <p className="text-gray-500 text-sm mt-1">{job.type}</p>
          </div>
          <Link 
            to={`/apply/${job.path}`} 
            className="w-full rounded-2xl sm:w-auto text-center border-2 border-[#0056D2] text-[#0056D2] px-8 py-2  font-bold text-sm hover:bg-[#0056D2] hover:text-white transition-all"
          >
           <FaArrowRight />
          </Link>
        </div>
      ))}
    </div>
  </div>
</section>



   <section>
<div className="bg-slate-50 py-12 border-y border-gray-100 overflow-auto">
  <div className="max-w-7xl mx-auto px-6 text-center">
    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-8">
      Trusted by talent from leading tech stacks
    </p>

    <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 ">

      <div className="w-24 h-12 flex items-center justify-center opacity-50 grayscale hover:opacity-100 grayscale-0">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1280px-React-icon.svg.png"
          alt="React"
          className="h-10 object-contain"
        />
      </div>

     

      <div className="w-24 h-12 flex items-center justify-center opacity-50 grayscale hover:opacity-100 grayscale-0">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg"
          alt="Node"
          className="h-10 object-contain"
        />
      </div>

      <div className="w-24 h-12 flex items-center justify-center opacity-50 grayscale hover:opacity-100 grayscale-0">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg"
          alt="Python"
          className="h-10 object-contain"
        />
      </div>

      <div className="w-24 h-12 flex items-center justify-center opacity-50 grayscale hover:opacity-100 grayscale-0">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg"
          alt="AWS"
          className="h-10 object-contain"
        />
      </div>

      <div className="w-24 h-12 flex items-center justify-center opacity-50 grayscale hover:opacity-100 grayscale-0">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROSVsyTE3Rq2DeKnZ9DvrUCTjEv6k0NTDNvw&s"
          alt="Angular"
          className="h-10 object-contain"
        />
      </div>


       <div className="w-24 h-12 flex items-center justify-center opacity-50 grayscale hover:opacity-100 grayscale-0">
        <img
          src="https://yt3.googleusercontent.com/ytc/AIdro_nqx_sCd8ZIeIcodS0sfeMKJ8rVTslmQHUe_udwGNH2Pg=s900-c-k-c0x00ffffff-no-rj"
          alt="Flutter"
          className="h-10 object-contain"
        />
      </div>

      <div className="w-24 h-12 flex items-center justify-center opacity-50 grayscale hover:opacity-100 grayscale-0">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwUCHmAVhDiPzwTGht57otxyUyVcrTiYlnmA&s"
          alt="Flutter"
          className="h-10 object-contain"
        />
      </div>

       <div className="w-24 h-12 flex items-center justify-center opacity-50 grayscale hover:opacity-100 grayscale-0">
        <img
          src="  https://avatars.githubusercontent.com/u/18133?s=200&v=4"
          alt="Flutter"
          className="h-10 object-contain"
        />
      </div>

      <div className="w-24 h-12 flex items-center justify-center opacity-50 grayscale hover:opacity-100 grayscale-0">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmXxHYVf5u49OWEj4fHeZdCVe-SYPsKm5exA&s"
          alt="Flutter"
          className="h-10 object-contain"
        />
      </div>

<div className="w-24 h-12 flex items-center justify-center opacity-50 grayscale hover:opacity-100 grayscale-0">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSqFwGNDUq26UO_RvtLR_wVS4GFHOeXA2r0w&s"
          alt="Flutter"
          className="h-10 object-contain"
        />
      </div>
  
<div className="w-24 h-12 flex items-center justify-center opacity-50 grayscale hover:opacity-100 grayscale-0">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3EyF3YbqHvJnUoDS7SOq3IRJ1K-vLZ4xw2w&s"
          alt="Flutter"
          className="h-10 object-contain"
        />
      </div>

      <div className="w-24 h-12 flex items-center justify-center opacity-50 grayscale hover:opacity-100 grayscale-0">
        <img
          src=" https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Jira_Logo.svg/1280px-Jira_Logo.svg.png"
          alt="Flutter"
          className="h-10 object-contain"
        />
      </div>

 
    </div>
  </div>
</div>

    </section>


<section className="bg-slate-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
       


        <div className="mb-10">
          <h3 className="text-3xl font-bold mb-2"> Tech <span className="text-blue-600">News</span> & Alerts</h3>
          <p className="text-slate-500 font-medium mt-1">Free certifications and industry updates for 2026.</p>
          <div className="w-20 h-1 bg-[#0056D2]"></div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsItems.map((item) => (
            <div key={item.id} className="bg-white border-b-4 border-blue-600 rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden flex flex-col">
              
              <div className="p-6 flex-grow">
                {/* Category & Badge */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded uppercase tracking-wider">
                    {item.category}
                  </span>
                  <span className="flex items-center text-[10px] font-bold text-red-600 animate-pulse">
                    <span className="w-2 h-2 bg-red-600 rounded-full mr-1"></span>
                    {item.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 mt-3 text-sm leading-relaxed">
                  {item.details}
                </p>
              </div>

              {/* Action Button */}
              <div className="px-6 pb-6 mt-auto">
                <button className="w-full bg-slate-900 text-white text-sm font-bold py-3 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
                  {item.linkText}
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>



      {/* Footer - Professional Gray */}
      <footer className="bg-[#1f1f1f] text-white py-16 px-6 md:px-20 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h4 className="font-bold text-lg mb-4">Smart Course Recommender</h4>
            <p className="text-gray-400 text-sm">Empowering students to find their true potential through data-driven career guidance.</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Community</h4>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>Learners</li>
              <li>Partners</li>
              <li>Developers</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <p className="text-gray-400 text-sm">admin@pro.cybersquare.org</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-sm text-gray-500">
          © 2026 Smart Course Recommender. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
