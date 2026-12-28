import Link from "next/link";
import QuickLoginCard from "../components/QuickLoginCard";
import { RESULT_HIGHLIGHTS, TESTIMONIALS } from "../lib/coachingData";

export default function Home() {
  return (
    <div className="min-h-screen bg-pink-50">
      {/* Hero */}
      <section className="bg-gradient-to-r from-pink-100 via-pink-50 to-rose-100">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-white text-pink-600 text-xs font-semibold shadow-sm mb-4">
                Admissions Open 2026–27 • Gwalior, MP
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
                Smile&apos;s Learning <span className="text-pink-500">Classes</span>
              </h1>
              <p className="mt-5 text-gray-600 text-lg leading-8">
                A caring classroom where Class 5th to 12th students build strong
                concepts, steady confidence, and bright board results.
              </p>
              <p className="mt-3 text-gray-600 leading-7">
                Quality education, small batch sizes, weekly tests, and personal
                guidance for every student.
              </p>

              <div className="mt-8 flex gap-3.5 flex-wrap">
                <Link
                  href="/contact"
                  className="bg-gradient-to-r from-pink-400 to-rose-400 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-xl hover:scale-[1.02] transition"
                >
                  Book a Free Demo →
                </Link>
                <Link
                  href="/services"
                  className="border border-pink-300 bg-white/70 text-pink-600 px-6 py-3 rounded-xl font-semibold hover:bg-pink-100 transition"
                >
                  Explore Courses
                </Link>
              </div>
            </div>

            <QuickLoginCard />
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="max-w-7xl mx-auto px-6 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl shadow-md border border-pink-100 p-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {RESULT_HIGHLIGHTS.map((item) => (
            <div key={item.label}>
              <p className="text-2xl md:text-3xl font-bold text-pink-500">
                {item.value}
              </p>
              <p className="text-sm font-semibold text-gray-800 mt-1">
                {item.label}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Courses Overview */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-pink-500 font-semibold text-sm tracking-wide">
            OUR COURSES
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            Classes We Offer
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Structured learning programs for school students with regular
            practice, revision sheets, and individual attention.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <CourseCard
            title="Class 5th to 10th"
            subtitle="All Subjects"
            icon="📚"
            description="Complete academic support for students from Class 5th to Class 10th. We focus on concepts, regular practice, homework support, and board exam preparation."
            items={["Mathematics", "Science", "English", "Hindi", "Social Science"]}
          />
          <CourseCard
            title="Class 11th & 12th"
            subtitle="Multiple Streams"
            icon="🎓"
            description="Specialized subject-wise coaching with focused preparation for school examinations, board examinations, and future academic goals."
            items={["PCM", "BCM", "Commerce", "Arts", "Agriculture"]}
          />
        </div>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-pink-600 font-semibold hover:text-rose-600 transition"
          >
            View all batch timings &amp; subjects →
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-pink-500 font-semibold text-sm tracking-wide">
              WHY CHOOSE US
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
              Learn Better. Grow Better.
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Our aim is to make learning simple, understandable, and enjoyable
              for every student.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Feature icon="👩‍🏫" title="Experienced Teaching">
              Clear explanations and step-by-step guidance so students truly
              understand every concept.
            </Feature>
            <Feature icon="📝" title="Regular Practice & Tests">
              Weekly assignments, chapter tests, and revision sessions to boost
              accuracy and exam confidence.
            </Feature>
            <Feature icon="📊" title="Tracked Progress">
              Attendance monitoring, test analytics, and parent updates so no
              student falls behind.
            </Feature>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-pink-500 font-semibold text-sm tracking-wide">
            PARENT &amp; STUDENT LOVE
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            Trusted by Families in Gwalior
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.name}
              className="bg-white p-7 rounded-2xl border border-pink-100 shadow-sm hover:shadow-md transition"
            >
              <div className="text-pink-400 text-xl mb-3">★★★★★</div>
              <p className="text-gray-600 leading-7 text-sm">&ldquo;{item.text}&rdquo;</p>
              <div className="mt-5 pt-4 border-t border-pink-50">
                <p className="font-bold text-gray-800 text-sm">{item.name}</p>
                <p className="text-xs text-pink-500 mt-0.5">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-gradient-to-r from-pink-400 to-rose-400">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Start Your Learning Journey Today
          </h2>
          <p className="text-white/90 mt-4 text-lg">
            Join Smile&apos;s Learning Classes and take the next step towards
            your academic goals.
          </p>
          <div className="mt-7 flex justify-center gap-4 flex-wrap">
            <Link
              href="/contact"
              className="bg-white text-pink-600 px-7 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-[1.02] transition"
            >
              Enroll Now →
            </Link>
            <Link
              href="/analytics"
              className="border border-white/60 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/10 transition"
            >
              Preview Analytics Dashboard
            </Link>
          </div>
        </div>
      </section>
    </div>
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
          <span
            key={item}
            className="bg-pink-50 text-pink-600 px-3 py-1 rounded-full text-sm font-medium"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function Feature({ icon, title, children }) {
  return (
    <div className="text-center p-7 rounded-2xl bg-pink-50 hover:shadow-md transition border border-pink-100/70">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-gray-800">{title}</h3>
      <p className="text-gray-600 mt-3 text-sm leading-6">{children}</p>
    </div>
  );
}
