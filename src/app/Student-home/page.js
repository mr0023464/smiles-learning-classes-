import Link from 'next/link';

export default function StudentHome() {
  const cards = [
    ['📚', 'My Courses', 'Explore your enrolled courses.', 'View Courses →'],
    ['📝', 'Study Material', 'Access notes, assignments and learning resources.', 'Open Material →'],
    ['📅', 'Class Schedule', 'Check your upcoming classes and schedule.', 'View Schedule →'],
    ['📊', 'My Progress', 'Track your learning and academic progress.', 'Check Progress →'],
  ];

  return (
    <main className="min-h-screen bg-pink-50">
      <section className="bg-gradient-to-r from-pink-300 to-rose-400 text-white">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <p className="text-white/90 font-medium">Welcome Back 👋</p>
          <h1 className="text-3xl md:text-5xl font-bold mt-3">
            Welcome to Smile&apos;s Learning Classes
          </h1>
          <p className="text-white/90 text-lg mt-4 max-w-2xl">
            You are successfully logged in. Start learning, practice regularly and keep moving towards your goals.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-300 to-rose-400 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">S</span>
            </div>
            <div>
              <p className="text-sm text-gray-500">Student</p>
              <h2 className="text-xl font-bold text-gray-800">Welcome, Student!</h2>
              <p className="text-sm text-pink-500">Smile&apos;s Learning Classes</p>
            </div>
          </div>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl border border-pink-200 text-pink-500 font-semibold hover:bg-pink-50 transition"
          >
            Logout
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {cards.map(([icon, title, description, action]) => (
            <div
              key={title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-pink-100 hover:shadow-lg transition"
            >
              <div className="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center text-2xl">
                {icon}
              </div>
              <h3 className="text-lg font-bold text-gray-800 mt-5">{title}</h3>
              <p className="text-gray-500 text-sm mt-2">{description}</p>
              <button className="mt-4 text-pink-500 font-semibold">{action}</button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-md p-7">
            <p className="text-pink-500 font-semibold">KEEP LEARNING</p>
            <h2 className="text-2xl font-bold text-gray-800 mt-1">Continue Your Learning</h2>

            <div className="mt-7 bg-pink-50 rounded-xl p-5">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-gray-800">Mathematics</h3>
                  <p className="text-sm text-gray-500 mt-1">Continue your studies</p>
                </div>
                <span className="text-pink-500 font-bold">60%</span>
              </div>

              <div className="w-full bg-pink-100 rounded-full h-2 mt-4">
                <div className="bg-gradient-to-r from-pink-300 to-rose-400 h-2 rounded-full w-[60%]" />
              </div>

              <button className="mt-4 bg-gradient-to-r from-pink-300 to-rose-400 text-white px-5 py-2 rounded-lg font-semibold">
                Continue Learning →
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-pink-300 to-rose-400 rounded-2xl shadow-md p-7 text-white">
            <div className="text-3xl">📢</div>
            <h2 className="text-2xl font-bold mt-4">Important Notice</h2>
            <p className="text-white/90 mt-4 leading-7">
              Keep checking your dashboard for new classes, assignments, study material and important updates.
            </p>
            <button className="mt-6 bg-white text-pink-500 px-5 py-2.5 rounded-xl font-semibold">
              View Notices
            </button>
          </div>
        </div>

        <div className="mt-10 bg-white rounded-2xl shadow-md p-8 text-center">
          <div className="text-4xl">🌸</div>
          <h2 className="text-2xl font-bold text-gray-800 mt-4">Learn • Grow • Succeed</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-3 leading-7">
            At Smile&apos;s Learning Classes, we believe that consistent learning, regular practice and confidence can help every student move forward.
          </p>
        </div>
      </section>
    </main>
  );
}
