import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-800 text-white">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-grow max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold mb-6 text-center text-shadow-white">
          Contact
        </h1>
        <div className="text-center text-shadow-white space-y-2">
          <p>Email: jeanardalabe@gmail.com</p>
          <p>Phone: +63 9565770800</p>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
