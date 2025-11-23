import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Blog() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-800 text-white">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-grow max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold mb-6 text-center text-shadow-white">
          Blog
        </h1>
        <p className="text-center text-shadow-white">
          Coming Soon...
        </p>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
