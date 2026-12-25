export default function Succeed() {
    return (
        <main className="min-h-screen bg-pink-50">
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="text-center">
                    <p className="text-pink-500 font-semibold">SUCCEED</p>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-3">
                        Succeed With Smile&apos;s Learning Classes
                    </h1>
                    <p className="max-w-3xl mx-auto mt-5 text-gray-600 text-lg leading-8">
                        Our goal is to help students achieve their academic goals through consistent learning, practice and proper guidance.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                    <div className="bg-white p-7 rounded-2xl shadow-md">
                        <h2 className="text-xl font-bold text-gray-800">🎯 Academic Goals</h2>
                        <p className="mt-3 text-gray-600">
                            We help students stay focused on their school and academic goals.
                        </p>
                    </div>

                    <div className="bg-white p-7 rounded-2xl shadow-md">
                        <h2 className="text-xl font-bold text-gray-800">📖 Exam Preparation</h2>
                        <p className="mt-3 text-gray-600">
                            Regular revision, practice and preparation help students face examinations with confidence.
                        </p>
                    </div>

                    <div className="bg-white p-7 rounded-2xl shadow-md">
                        <h2 className="text-xl font-bold text-gray-800">🏆 Future Ready</h2>
                        <p className="mt-3 text-gray-600">
                            Strong academic foundations help students prepare for their future educational journey.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}