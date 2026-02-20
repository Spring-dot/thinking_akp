export default function Academia() {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Academia</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Learning, research, and notes
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Learning</h2>
          <div className="space-y-3">
            <NoteCard
              title="Current Courses"
              content="Exploring new subjects and deepening understanding in areas of interest."
            />
            <NoteCard
              title="Online Learning"
              content="Resources, platforms, and courses that have been valuable."
            />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Research</h2>
          <div className="space-y-3">
            <NoteCard
              title="Research Interests"
              content="Areas of inquiry and questions I'm exploring."
            />
            <NoteCard
              title="Papers & Articles"
              content="Notable research papers and articles worth revisiting."
            />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Notes</h2>
          <div className="space-y-3">
            <NoteCard
              title="Study Notes"
              content="Organized notes from various subjects and topics."
            />
            <NoteCard
              title="Thoughts & Reflections"
              content="Personal reflections on learning and knowledge."
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function NoteCard({ title, content }: { title: string; content: string }) {
  return (
    <div className="p-5 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-gray-300 dark:hover:border-gray-700 transition-colors">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{content}</p>
    </div>
  );
}
