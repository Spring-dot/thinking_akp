export default function About() {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">About</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 italic">
          Short, honest, human
        </p>
      </div>

      <div className="prose dark:prose-invert max-w-none">
        <div className="space-y-6 text-gray-700 dark:text-gray-300">
          <p className="text-lg leading-relaxed">
            This is a space for thoughts, projects, and ideas. A place where 
            curiosity meets creation, and where learning never stops.
          </p>

          <p>
            I'm interested in the connections between technology, art, finance, 
            and human experience. This website is a reflection of those interests 
            and a way to share what I'm exploring.
          </p>

          <p>
            You'll find projects I'm working on, writing about various topics, 
            visual explorations, academic interests, and what I'm currently 
            thinking about.
          </p>

          <p>
            Thanks for stopping by. Feel free to explore and connect.
          </p>
        </div>
      </div>
    </div>
  );
}
