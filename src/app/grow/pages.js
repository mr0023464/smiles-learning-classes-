export default function Grow() {
  return (
    <main className="min-h-screen bg-pink-50">
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center">
          <p className="text-pink-500 font-semibold"> GROW </p>{" "}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-3">
            Grow With Confidence{" "}
          </h1>{" "}
          <p className="max-w-3xl mx-auto mt-5 text-gray-600 text-lg leading-8">
            Education is not only about marks.We help students develop
            confidence, discipline, communication and problem - solving
            skills.{" "}
          </p>{" "}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white p-7 rounded-2xl shadow-md">
            <h2 className="text-xl font-bold text-gray-800">
              {" "}
              🌱Build Confidence{" "}
            </h2>{" "}
            <p className="mt-3 text-gray-600">
              We encourage students to ask questions, participate and express
              their ideas.{" "}
            </p>{" "}
          </div>
          <div className="bg-white p-7 rounded-2xl shadow-md">
            <h2 className="text-xl font-bold text-gray-800">
              {" "}
              💡Develop Skills{" "}
            </h2>{" "}
            <p className="mt-3 text-gray-600">
              Students develop better thinking, learning and problem - solving
              abilities.{" "}
            </p>{" "}
          </div>
          <div className="bg-white p-7 rounded-2xl shadow-md">
            <h2 className="text-xl font-bold text-gray-800">
              {" "}
              ⭐Positive Environment{" "}
            </h2>{" "}
            <p className="mt-3 text-gray-600">
              A friendly learning environment helps students enjoy their studies
              and improve continuously.{" "}
            </p>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
    </main>
  );
}
