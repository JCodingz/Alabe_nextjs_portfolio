// app/components/Hero.jsx
import Image from "next/image";

export default function Hero() {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between px-8 py-24 max-w-6xl mx-auto">
      {/* Text */}
      <div className="md:w-1/2 space-y-6">
        <h2 className="text-5xl font-bold text-shadow-white">Jeanard Scheme Alabe</h2>
        <p className="text-lg text-gray-300">
          I build scalable web applications and meaningful digital experiences.
        </p>
        <a
          href="#projects"
          className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-md shadow hover:bg-blue-700 transition"
        >
          View Projects
        </a>
      </div>

      {/* Profile Image */}
      <div className="md:w-1/2 flex justify-center mb-10 md:mb-0">
        <Image
          src="/profile.webp"
          width={300}
          height={300}
          alt="Jeanard Alabe"
          className="rounded-full border-4 border-blue-600"
        />
      </div>
    </section>
  );
}
