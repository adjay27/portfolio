export default function Projects() {
  return (
    <div>
      <h2 className="text-3xl md:text-4xl font-bold mb-10">Projects</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="p-6 border rounded-xl hover:shadow-lg transition-all"
          >
            <h3 className="text-xl font-semibold mb-2">Project {i}</h3>
            <p className="text-zinc-600 leading-relaxed">
              A short description of project {i}. Hover to see shadow effect!
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
