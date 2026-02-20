export default function Now() {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Now</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          What I'm currently thinking and doing
        </p>
      </div>

      <div className="prose dark:prose-invert max-w-none">
        <div className="space-y-6">
          <section className="space-y-3">
            <h2 className="text-2xl font-semibold">Currently</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>Working on new projects and ideas</li>
              <li>Reading and learning about interesting topics</li>
              <li>Exploring creative outlets</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold">Thinking About</h2>
            <p className="text-gray-700 dark:text-gray-300">
              The intersection of technology, creativity, and human experience. 
              How systems thinking can help us navigate complexity. The role of 
              art and design in shaping our understanding of the world.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold">Learning</h2>
            <p className="text-gray-700 dark:text-gray-300">
              Diving deeper into areas that spark curiosity. Exploring new 
              perspectives and challenging existing assumptions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold">Last Updated</h2>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              {new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
