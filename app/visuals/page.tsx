export default function Visuals() {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Visuals</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Instagram and Pinterest moodboards
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Instagram</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
              >
                <span className="text-gray-400 dark:text-gray-600 text-sm">Image {i}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            <a href="#" className="hover:underline">Follow on Instagram</a>
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Pinterest Moodboards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <MoodboardCard
              title="Minimalist Aesthetics"
              description="Clean lines, neutral tones, and thoughtful spaces"
            />
            <MoodboardCard
              title="Nature & Architecture"
              description="Where built environments meet natural landscapes"
            />
            <MoodboardCard
              title="Color Palettes"
              description="Curated color combinations that inspire"
            />
            <MoodboardCard
              title="Typography & Design"
              description="Beautiful letterforms and layout inspiration"
            />
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            <a href="#" className="hover:underline">View on Pinterest</a>
          </p>
        </section>
      </div>
    </div>
  );
}

function MoodboardCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden hover:border-gray-300 dark:hover:border-gray-700 transition-colors">
      <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center">
        <span className="text-gray-400 dark:text-gray-600 text-sm">Moodboard Preview</span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold mb-1">{title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
      </div>
    </div>
  );
}
