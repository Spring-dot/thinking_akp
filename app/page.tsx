import Link from 'next/link';

export default function Home() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h1 className="text-5xl font-bold tracking-tight">Home</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Welcome to my digital space. Explore projects, thoughts, and ideas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        <LinkCard
          href="/projects"
          title="Projects"
          description="GitHub repositories and system thinking explorations"
        />
        <LinkCard
          href="/writing"
          title="Writing"
          description="Blogs on Finance, Books, Art, and AI"
        />
        <LinkCard
          href="/visuals"
          title="Visuals"
          description="Instagram and Pinterest moodboards"
        />
        <LinkCard
          href="/academia"
          title="Academia"
          description="Learning, research, and notes"
        />
        <LinkCard
          href="/now"
          title="Now"
          description="What I'm currently thinking and doing"
        />
        <LinkCard
          href="/about"
          title="About"
          description="Short, honest, human"
        />
      </div>
    </div>
  );
}

function LinkCard({ href, title, description }: { href: string; title: string; description: string }) {
  return (
    <Link
      href={href}
      className="block p-6 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-gray-300 dark:hover:border-gray-700 transition-colors group"
    >
      <h2 className="text-2xl font-semibold mb-2 group-hover:text-gray-600 dark:group-hover:text-gray-400 transition-colors">
        {title}
      </h2>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </Link>
  );
}
