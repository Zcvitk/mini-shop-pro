export default function Footer() {
  return (
    <footer className="border-t border-[#E5E1DC] mt-24">
      <div className="max-w-6xl mx-auto px-4 py-10 text-center">
        <p className="uppercase tracking-[0.3em] text-sm text-[#1A1A1A]">
          Mini Shop
        </p>

        <p className="mt-4 text-sm text-stone-500">
          © {new Date().getFullYear()} Mini Shop. Built by Željko Cvitković.
        </p>

        <div className="flex justify-center gap-6 mt-4">
          <a
            href="https://github.com/Zcvitk"
            target="_blank"
            rel="noopener noreferrer"
            className="
              text-xs
              uppercase
              tracking-[0.2em]
              text-stone-500
              hover:text-[#8D7B68]
              transition
            "
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/%C5%BEeljko-c-693832182"
            target="_blank"
            rel="noopener noreferrer"
            className="
              text-xs
              uppercase
              tracking-[0.2em]
              text-stone-500
              hover:text-[#8D7B68]
              transition
            "
          >
            LinkedIn
          </a>
        </div>

        <p className="mt-6 text-xs text-stone-400">
          Portfolio ecommerce project built with Next.js, Supabase and Tailwind
          CSS.
        </p>
      </div>
    </footer>
  );
}
