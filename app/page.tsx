const posts = [
  {
    title: "New Drama Becomes No.1 This Week",
    category: "Drama",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728",
    description: "A new series is gaining attention worldwide.",
  },
  {
    title: "Popular Idol Group Announces Comeback",
    category: "Music",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81",
    description: "Fans are excited for the comeback.",
  },
  {
    title: "Actor Shares Behind-The-Scenes",
    category: "Celeb",
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f",
    description: "New photos from filming released.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      
      {/* Header */}
      <header className="bg-white border-b sticky top-0">
        <div className="max-w-6xl mx-auto px-4 py-5 flex justify-between">
          <h1 className="text-3xl font-black text-pink-500">NEYOTO</h1>
          <nav className="hidden md:flex gap-6 font-semibold">
            <a href="#">Latest</a>
            <a href="#">Drama</a>
            <a href="#">Music</a>
            <a href="#">Celeb</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white rounded-xl overflow-hidden shadow">
          <img src={posts[0].image} className="w-full h-80 object-cover" />
          <div className="p-5">
            <p className="text-pink-500 font-bold">{posts[0].category}</p>
            <h2 className="text-2xl font-black">{posts[0].title}</h2>
            <p className="text-gray-600">{posts[0].description}</p>
          </div>
        </div>

        <div className="grid gap-6">
          {posts.slice(1).map((p) => (
            <div key={p.title} className="bg-white rounded-xl shadow">
              <img src={p.image} className="w-full h-32 object-cover" />
              <div className="p-4">
                <p className="text-pink-500 text-sm">{p.category}</p>
                <h3 className="font-bold">{p.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}