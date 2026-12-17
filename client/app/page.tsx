
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
        <h1 className="text-3xl font-bold text-blue-600 mb-4">
          Tailwind CSS Works!
        </h1>

        <p className="text-gray-600 mb-6">
          PSR Chemical
        </p>

        <button className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 transition duration-300">
          Test Button
        </button>

        <div className="mt-6 rounded-lg bg-green-100 p-4 text-green-800">
          <p className="font-bold">Work</p>
        </div>
      </div>
    </main>
  );
}
