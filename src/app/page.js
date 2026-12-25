export default function Home() {
  return (
    <main className="min-h-screen bg-pink-50">
      <section className="bg-gradient-to-r from-pink-100 via-pink-50 to-rose-100">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-pink-500 font-semibold text-lg mb-3">Welcome to</p>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
                Smile&apos;s Learning <span className="text-pink-500">Classes</span>
              </h1>
              <p className="mt-5 text-gray-600 text-lg leading-8">
                A place where students learn, grow and build a strong foundation for their bright future.
              </p>
              <p className="mt-4 text-gray-600 leading-7">
                Quality education, personal attention and proper guidance for every student.
              </p>

              <div className="mt-8 flex gap-4 flex-wrap">
                <a
                  href="/contact"
                  className="bg-gradient-to-r from-pink-300 to-rose-400 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-xl hover:scale-105 transition"
                >
                  Join Our Classes →
                </a>
                <a
                  href="/about"
                  className="border border-pink-300 text-pink-500 px-6 py-3 rounded-xl font-semibold hover:bg-pink-100 transition"
                >
                  Learn More
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md mx-auto w-full">
              <div className="flex justify-center mb-5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-pink-300 to-rose-400 flex items-center justify-center shadow-lg">
                  <span className="text-white text-2xl font-bold">S</span>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 text-center">Student Login</h2>
              <p className="text-gray-500 text-sm text-center mt-2">
                Login to access your learning account
              </p>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                <input
                  type="text"
                  placeholder="Enter your username"
                  className="w-full px-4 py-3 border border-pink-200 rounded-xl outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-300"
                />
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 border border-pink-200 rounded-xl outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-300"
                />
              </div>

              <a
                href="/login"
                className="block w-full mt-6 text-center bg-gradient-to-r from-pink-300 to-rose-400 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition"
              >
                Login
              </a>

              <p className="text-center text-sm text-gray-500 mt-5">
                Are you not registered?
                <a href="/contact" className="text-pink-500 font-semibold ml-1 hover:text-rose-500">
                  Register Now
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-pink-500 font-semibold">OUR COURSES</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">Classes We Offer</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            We provide structured learning programs for school students with proper guidance and individual attention.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <CourseCard
            title="Class 5th to 10th"
            subtitle="All Subjects"
            icon="📚"
            description="Complete academic support for students from Class 5th to Class 10th. We focus on concepts, regular practice, homework support and exam preparation."
            items={['Mathematics', 'Science', 'English', 'Hindi', 'Social Science']}
          />
          <CourseCard
            title="Class 11th & 12th"
            subtitle="Multiple Streams"
            icon="🎓"
            description="Specialized subject-wise coaching with focused preparation for school examinations, board examinations and future academic goals."
            items={['PCM', 'BCM', 'Commerce', 'Arts', 'Agriculture']}
          />
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-pink-500 font-semibold">WHY CHOOSE US</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">Learn Better. Grow Better.</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Our aim is to make learning simple, understandable and enjoyable for every student.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Feature icon="👩‍🏫" title="Experienced Teaching">
              Clear explanations and proper guidance to help students understand every concept.
            </Feature>
            <Feature icon="📝" title="Regular Practice">
              Regular assignments, practice sessions and revision to improve academic performance.
            </Feature>
            <Feature icon="🌟" title="Personal Attention">
              A supportive learning environment where every student&apos;s questions and progress matter.
            </Feature>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-pink-300 to-rose-400">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Start Your Learning Journey Today</h2>
          <p className="text-white/90 mt-4 text-lg">
            Join Smile&apos;s Learning Classes and take the next step towards your academic goals.
          </p>
          <a
            href="/contact"
            className="inline-block mt-7 bg-white text-pink-500 px-7 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition"
          >
            Enroll Now →
          </a>
        </div>
      </section>
    </main>
  );
}

function CourseCard({ title, subtitle, icon, description, items }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition border border-pink-100">
      <div className="w-14 h-14 rounded-xl bg-pink-100 flex items-center justify-center mb-5">
        <span className="text-2xl">{icon}</span>
      </div>
      <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
      <p className="text-pink-500 font-medium mt-2">{subtitle}</p>
      <p className="text-gray-600 mt-4 leading-7">{description}</p>
      <div className="flex flex-wrap gap-2 mt-5">
        {items.map((item) => (
          <span key={item} className="bg-pink-50 text-pink-600 px-3 py-1 rounded-full text-sm">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function Feature({ icon, title, children }) {
  return (
    <div className="text-center p-7 rounded-2xl bg-pink-50 hover:shadow-md transition">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-gray-800">{title}</h3>
      <p className="text-gray-600 mt-3">{children}</p>
    </div>
  );
}