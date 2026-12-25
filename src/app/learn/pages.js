export default function Learn() {
  return (
    <main className="min-h-screen bg-pink-50">
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center">
          <p className="text-pink-500 font-semibold">LEARN </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-3">
            Learn With Smile & apos; s Learning Classes{" "}
          </h1>
          <p className="max-w-3xl mx-auto mt-5 text-gray-600 text-lg leading-8">
            We believe that every student can learn better when concepts are
            explained clearly and learning becomes interesting.{" "}
          </p>{" "}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white p-7 rounded-2xl shadow-md">
            <h2 className="text-xl font-bold text-gray-800">
              {" "}
              📚Concept Based Learning{" "}
            </h2>{" "}
            <p className="mt-3 text-gray-600">
              We focus on understanding concepts instead of only memorizing
              answers.{" "}
            </p>{" "}
          </div>

          <div className="bg-white p-7 rounded-2xl shadow-md">
            <h2 className="text-xl font-bold text-gray-800">
              {" "}
              👩‍🏫Personal Guidance{" "}
            </h2>{" "}
            <p className="mt-3 text-gray-600">
              Students receive proper guidance and support during their learning
              journey.{" "}
            </p>{" "}
          </div>

          <div className="bg-white p-7 rounded-2xl shadow-md">
            <h2 className="text-xl font-bold text-gray-800">
              {" "}
              📝Regular Practice{" "}
            </h2>{" "}
            <p className="mt-3 text-gray-600">
              Regular practice and revision help students become more
              confident.{" "}
            </p>{" "}
          </div>
        </div>
      </section>
    </main>
  );
}
