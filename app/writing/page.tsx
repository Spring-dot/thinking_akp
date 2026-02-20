export default function Writing() {
  const categories = [
    {
      name: "Finance",
      posts: [
        { title: "Understanding Market Cycles", date: "2024", excerpt: "Exploring the patterns and psychology behind market movements..." },
        { title: "Personal Finance Basics", date: "2024", excerpt: "A practical guide to managing money and building wealth..." },
      ],
    },
    {
      name: "Books",
      posts: [
        { title: "Recent Reads", date: "2024", excerpt: "Thoughts on books I've been reading lately..." },
        { title: "Fiction vs Non-Fiction", date: "2024", excerpt: "The value of both genres in expanding perspective..." },
      ],
    },
    {
      name: "Art",
      posts: [
        { title: "Digital Art Exploration", date: "2024", excerpt: "Experiments with digital mediums and creative expression..." },
        { title: "Art and Emotion", date: "2024", excerpt: "How art connects us to deeper feelings and experiences..." },
      ],
    },
    {
      name: "AI",
      posts: [
        { title: "The Future of AI", date: "2024", excerpt: "Thoughts on where artificial intelligence is heading..." },
        { title: "AI Tools for Creativity", date: "2024", excerpt: "Exploring how AI can augment human creativity..." },
      ],
    },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Writing</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Blogs on Finance, Books, Art, and AI
        </p>
      </div>

      <div className="space-y-12">
        {categories.map((category) => (
          <section key={category.name} className="space-y-4">
            <h2 className="text-2xl font-semibold border-b border-gray-200 dark:border-gray-800 pb-2">
              {category.name}
            </h2>
            <div className="space-y-4">
              {category.posts.map((post, index) => (
                <article
                  key={index}
                  className="p-5 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-gray-300 dark:hover:border-gray-700 transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-semibold">{post.title}</h3>
                    <span className="text-sm text-gray-500 dark:text-gray-500 whitespace-nowrap ml-4">
                      {post.date}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">{post.excerpt}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
