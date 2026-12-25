export default function Services() {
    const services = [
        ["💻", "Web Development", "We create responsive, modern and user-friendly websites using the latest web technologies."],
        ["🤖", "AI & Machine Learning", "We develop intelligent solutions using Artificial Intelligence and Machine Learning technologies."],
        ["🎨", "UI / UX Design", "We design clean, attractive and easy-to-use interfaces for websites and applications."],
        ["📱", "Mobile App Development", "We build simple and powerful mobile applications for modern users."],
        ["📊", "Data Solutions", "We help organize, analyze and understand data to support better decisions."],
        ["🚀", "Digital Solutions", "We provide practical digital solutions designed according to real-world business needs."],
    ];

    return (
        <main className="min-h-screen bg-gray-50">
            <section className="max-w-6xl mx-auto px-6 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-800">Our Services</h1>
                    <p className="mt-3 text-gray-600">We provide simple and modern technology solutions.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map(([icon, title, description]) => (
                        <div key={title} className="bg-white p-7 rounded-xl shadow-sm hover:shadow-md transition">
                            <div className="text-4xl mb-4">{icon}</div>
                            <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
                            <p className="text-gray-600 mt-3 leading-6">{description}</p>
                            <button className="mt-5 text-blue-600 font-medium hover:text-blue-800">Learn More →</button>
                        </div>
                    ))}
                </div>
                <div className="mt-12 bg-blue-600 text-white p-8 rounded-xl text-center">
                    <h2 className="text-2xl font-semibold">Need a Digital Solution?</h2>
                    <p className="mt-3 text-blue-100">Let&apos;s work together and build something useful and amazing.</p>
                    <button className="mt-5 bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition">Contact Us</button>
                </div>
            </section>
        </main>
    );
}