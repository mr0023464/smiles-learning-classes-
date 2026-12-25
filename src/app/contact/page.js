export default function Contact() {
    return (
        <main className="min-h-screen bg-gray-50">
            <section className="max-w-6xl mx-auto px-6 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-800">Contact Us</h1>
                    <p className="mt-3 text-gray-600">
                        Have a question? We would love to hear from you.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-xl shadow-sm">
                        <h2 className="text-2xl font-semibold text-gray-800">Get in Touch</h2>
                        <p className="text-gray-600 mt-3 leading-7">
                            Feel free to contact us for any questions, suggestions or information about our services.
                        </p>

                        <div className="mt-8 space-y-6">
                            <div>
                                <h3 className="font-semibold text-gray-800">📍 Address</h3>
                                <p className="text-gray-600 mt-1">Gwalior, Madhya Pradesh, India</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-800">📧 Email</h3>
                                <p className="text-gray-600 mt-1">contact@mywebsite.com</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-800">📞 Phone</h3>
                                <p className="text-gray-600 mt-1">+91 98765 43210</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-800">🕒 Working Hours</h3>
                                <p className="text-gray-600 mt-1">Monday - Friday, 9:00 AM - 6:00 PM</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-sm">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Send Us a Message</h2>
                        <form className="space-y-5">
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Your Name</label>
                                <input type="text" placeholder="Enter your name" className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Email Address</label>
                                <input type="email" placeholder="Enter your email" className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500" />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">Message</label>
                                <textarea rows="5" placeholder="Write your message..." className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 resize-none"></textarea>
                            </div>
                            <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </section>

        </main>
    );
}