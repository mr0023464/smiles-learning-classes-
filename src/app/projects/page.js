const projects = [
    { icon: "🤖", color: "blue", title: "AI Resume Screening System", description: "An AI-based system that analyzes resumes and helps recruiters find suitable candidates efficiently.", tags: ["Python", "Flask", "AI / ML"] },
    { icon: "📚", color: "purple", title: "Library Management System", description: "A simple system for managing books, students, issue records and library information.", tags: ["C++", "OOP"] },
    { icon: "📧", color: "green", title: "Email Spam Detection", description: "A machine learning project that identifies whether an email is spam or a legitimate message.", tags: ["Python", "Machine Learning"] },
    { icon: "👨‍🎓", color: "orange", title: "Student Management System", description: "A system for storing and managing student records, marks and basic academic information.", tags: ["C"] },
    { icon: "📊", color: "pink", title: "Data Analysis Project", description: "A project focused on analyzing data and finding useful patterns and insights.", tags: ["Python", "Pandas"] },
    { icon: "🌐", color: "cyan", title: "Personal Portfolio", description: "A modern personal portfolio website to showcase skills, projects and professional information.", tags: ["Next.js", "Tailwind CSS"] },
];

export default function Projects() {
    return (
        <main className="min-h-screen bg-gray-50">

        <section className="max-w-6xl mx-auto px-6 py-16">

        <div className="text-center mb-12">

        <h1 className="text-4xl font-bold text-gray-800">Our Projects</h1>

        <p className="mt-3 text-gray-600">Explore some of our latest projects and work.</p>

        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
                <div key={project.title} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition">
                    <div className={`h-40 bg-${project.color}-600 flex items-center justify-center`}>
                        <span className="text-6xl">{project.icon}</span>
                    </div>
                    <div className="p-6">
                        <h2 className="text-xl font-semibold text-gray-800">{project.title}</h2>
                        <p className="text-gray-600 mt-3 leading-6">{project.description}</p>
                        <div className="flex flex-wrap gap-2 mt-4">
                            {project.tags.map((tag) => (
                                <span key={tag} className={`bg-${project.color}-100 text-${project.color}-600 px-3 py-1 rounded-full text-sm`}>{tag}</span>
                            ))}
                        </div>
                        <button className="mt-5 text-blue-600 font-medium hover:text-blue-800">View Project →</button>
                    </div>
                </div>
            ))}
        </div>

        <div className="mt-12 bg-blue-600 text-white p-8 rounded-xl text-center">
            <h2 className="text-2xl font-semibold">Have a Project in Mind?</h2>
            <p className="mt-3 text-blue-100">Let&apos;s work together and turn your idea into reality.</p>
            <a href="/contact" className="inline-block mt-5 bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition">Contact Us</a>
        </div>
        </section>
        </main>
    );
}

