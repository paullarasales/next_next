import Image from "next/image";

export default function Home() {
  return (
    // The outer div now uses an online background image.
    <div className="min-h-screen bg-pink-100 text-gray-800 font-sans bg-[url('https://example.com/path/to/stickers.png')] bg-repeat">
      {/* Header / Hero Section */}
      <header className="bg-pink-200 py-10">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl sm:text-6xl font-bold text-pink-700">
            Meet My Girlfriend 💘
          </h1>
          <p className="mt-4 text-lg sm:text-2xl text-pink-600">
            She’s cute, kind, and totally out of my league. But she’s mine 😎
          </p>
          <div className="mt-6 flex justify-center">
            <Image
              src="/anna/anna-4.jpg" // your girlfriend photo remains the same
              alt="My Gorgeous Girlfriend"
              width={300}
              height={300}
              className="rounded-full shadow-xl border-4 border-pink-400"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto p-4 sm:p-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Gallery Section */}
          <section className="flex-1">
            <h2 className="text-3xl font-semibold mb-6 text-center text-pink-700">
              Just Look at Her 💅
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 sm:grid-cols-3">
              {["anna-1.jpg", "anna-2.jpg", "anna-3.jpg", "anna-5.jpg"].map(
                (src, idx) => (
                  <Image
                    key={idx}
                    src={`/anna/${src}`} // images remain from public/anna
                    alt={`Her ${idx + 1}`}
                    width={200}
                    height={200}
                    className="rounded-xl object-cover shadow-md border border-pink-200"
                  />
                )
              )}
            </div>
          </section>

          {/* Testimonials & Final Message */}
          <section className="flex-1 space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <h2 className="text-xl sm:text-2xl text-pink-500 font-semibold">
                To My Baby 💖
              </h2>
              <p className="mt-4 text-base sm:text-lg">
                Happy Girlfriend’s Day! No words can truly express how much you
                mean to me. Just know that I’m the luckiest guy in the world to
                have you.
              </p>
              <a
                href="https://m.me/yourusername" // replace with your Messenger/IG link
                className="mt-6 inline-block bg-pink-500 text-white font-medium px-6 py-3 rounded-full shadow-md hover:bg-pink-600 transition"
              >
                Message Me Now, Gorgeous 😘
              </a>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-pink-200 py-4">
        <div className="container mx-auto text-center text-sm text-pink-700">
          © {new Date().getFullYear()} Paul. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
