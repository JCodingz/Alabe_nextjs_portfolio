// app/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 text-center">
      <p>© 2025 Jeanard Alabe. All rights reserved.</p>
      <div className="mt-4 flex justify-center space-x-6">
        <a
          href="https://github.com/JCodingz"
          target="_blank"
          className="hover:text-blue-400 transition"
        >
          GitHub
        </a>
        <a
          href="https://www.facebook.com/jeanard.alabe.7"
          target="_blank"
          className="hover:text-blue-400 transition"
        >
          Facebook
        </a>
      </div>
    </footer>
  );
}
