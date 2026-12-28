import Link from "next/link";
import {
  RESULT_HIGHLIGHTS,
  TESTIMONIALS,
  TOPPERS,
} from "../../lib/coachingData";

// Static Tailwind class map (replaces unsafe dynamic bg-${color}-600 classes)
const TONE_STYLES = {
  rose: {
    banner: "bg-gradient-to-r from-rose-400 to-pink-400",
    badge: "bg-rose-100 text-rose-700",
  },
  pink: {
    banner: "bg-gradient-to-r from-pink-400 to-fuchsia-400",
    badge: "bg-pink-100 text-pink-700",
  },
  fuchsia: {
    banner: "bg-gradient-to-r from-fuchsia-400 to-rose-400",
    badge: "bg-fuchsia-100 text-fuchsia-700",
  },
};

export default function ResultsPage() {
  return (
    <div className="min-h-screen bg-pink-50">
      <section className="bg-gradient-to-r from-pink-100 via-pink-50 to-rose-100 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-pink-500 font-semibold text-sm tracking-wide">
            ACADEMIC EXCELLENCE
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-3">
            Our Results &amp; Star Toppers
          </h1>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            Celebrating consistent hard work, concept clarity, and outstanding
            board exam achievements by our students.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        {/* Highlight Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {RESULT_HIGHLIGHTS.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-6 text-center shadow-sm border border-pink-100"
            >
              <p className="text-3xl font-bold text-pink-500">{stat.value}</p>
              <p className="font-semibold text-gray-800 text-sm mt-1">
                {stat.label}
              </p>
              <p className="text-xs text-gray-500 mt-1">{stat.detail}</p>
            </div>
          ))}
        </div>

        {/* Topper Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOPPERS.map((student) => {
            const style = TONE_STYLES[student.tone] || TONE_STYLES.pink;
            return (
              <div
                key={`${student.name}-${student.year}`}
                className="bg-white rounded-2xl shadow-sm overflow-hidden border border-pink-100 hover:shadow-lg transition"
              >
                <div
                  className={`${style.banner} px-6 py-7 text-white flex items-center justify-between`}
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-white/85">
                      Batch {student.year}
                    </p>
                    <p className="text-3xl font-bold mt-1">{student.score}</p>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-3xl">
                    🏆
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">
                        {student.name}
                      </h2>
                      <p className="text-sm text-gray-500 mt-0.5">
                        {student.classLabel}
                      </p>
                    </div>
                    <span
                      className={`${style.badge} text-xs font-semibold px-3 py-1 rounded-full shrink-0`}
                    >
                      {student.badge}
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm mt-4 leading-6 italic">
                    &ldquo;{student.quote}&rdquo;
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-gray-400 mt-5">
          Note: Sample topper showcase — replace with your actual student names, photos, and marksheets.
        </p>

        {/* Parent Reviews */}
        <div className="mt-16">
          <div className="text-center mb-10">
            <p className="text-pink-500 font-semibold text-sm tracking-wide">
              TESTIMONIALS
            </p>
            <h2 className="text-3xl font-bold text-gray-800 mt-2">
              What Parents &amp; Students Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="bg-white rounded-2xl p-7 border border-pink-100 shadow-sm"
              >
                <div className="text-pink-400 mb-3">★★★★★</div>
                <p className="text-gray-600 text-sm leading-7">
                  &ldquo;{item.text}&rdquo;
                </p>
                <div className="mt-5 pt-4 border-t border-pink-50">
                  <p className="font-bold text-gray-800 text-sm">{item.name}</p>
                  <p className="text-xs text-pink-500 mt-0.5">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 bg-gradient-to-r from-pink-400 to-rose-400 text-white p-10 rounded-2xl text-center shadow-md">
          <h2 className="text-2xl md:text-3xl font-bold">
            Be Our Next Success Story
          </h2>
          <p className="mt-3 text-white/95 max-w-2xl mx-auto">
            Join the upcoming academic batch and experience structured learning,
            weekly testing, and caring mentorship.
          </p>
          <Link
            href="/contact"
            className="inline-block mt-6 bg-white text-pink-600 px-7 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition"
          >
            Enquire About Admission →
          </Link>
        </div>
      </section>
    </div>
  );
}
