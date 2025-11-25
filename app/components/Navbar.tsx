import Image from "next/image";
export default function Navbar() {
  return (
    <nav className="sticky top-0 z-99 bg-white/80 backdrop-blur">
      <div className="container mx-auto px-8 md:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          

          <div>
            <Image src="/adjay.svg" alt="Logo" width={100} height={36} />
          </div>

       
          <div className="hidden md:flex items-center gap-8 text-lg font-normal">
            <a href="#home" className="hover:text-zinc-900 text-zinc-600 transition">Home</a>
            <a href="#about" className="hover:text-zinc-900 text-zinc-600 transition">About</a>
            <a href="#projects" className="hover:text-zinc-900 text-zinc-600 transition">Projects</a>
            <a href="#contact" className="hover:text-zinc-900 text-zinc-600 transition">Contact</a>
          </div>

      
          <a
            href="#contact"
          >

         <Image src="/Connect.svg" width={110} height={48} alt="connect" />
          </a>

        </div>
      </div>
    </nav>
  );
}
