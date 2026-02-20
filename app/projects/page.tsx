export default function Projects() {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Projects</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          GitHub repositories and system thinking explorations
        </p>
      </div>

      <div className="space-y-6">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">GitHub</h2>
          <div className="space-y-3">
            <ProjectCard
              title="Project Name"
              description="Brief description of the project and what it does."
              tags={["TypeScript", "React", "Next.js"]}
              githubUrl="#"
            />
            <ProjectCard
              title="Another Project"
              description="Another interesting project with different technologies."
              tags={["Python", "Machine Learning"]}
              githubUrl="#"
            />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">System Thinking</h2>
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-gray-700 dark:text-gray-300">
              Thoughts and explorations on systems thinking, complexity, and interconnectedness.
            </p>
            <div className="mt-4 space-y-3">
              <ArticleCard
                title="Understanding Complex Systems"
                date="2024"
                excerpt="Exploring how systems thinking can help us understand the world around us..."
              />
              <ArticleCard
                title="Feedback Loops in Nature"
                date="2024"
                excerpt="How feedback mechanisms create stability and change in natural systems..."
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function ProjectCard({ title, description, tags, githubUrl }: { 
  title: string; 
  description: string; 
  tags: string[]; 
  githubUrl: string;
}) {
  return (
    <div className="p-5 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-gray-300 dark:hover:border-gray-700 transition-colors">
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-xl font-semibold">{title}</h3>
        <a
          href={githubUrl}
          className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        </a>
      </div>
      <p className="text-gray-600 dark:text-gray-400 mb-3">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function ArticleCard({ title, date, excerpt }: { title: string; date: string; excerpt: string }) {
  return (
    <div className="p-4 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-gray-300 dark:hover:border-gray-700 transition-colors">
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-lg font-semibold">{title}</h3>
        <span className="text-sm text-gray-500 dark:text-gray-500">{date}</span>
      </div>
      <p className="text-gray-600 dark:text-gray-400 text-sm">{excerpt}</p>
    </div>
  );
}
