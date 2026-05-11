import CreativeButton from '../../../component/CreativeButton';

export default function Cta() {
  return (
    <section className="container px-8">
      <div
        style={{
          backgroundImage:
            "url('https://ik.imagekit.io/harshdev/image-to-url/page10_cta_bg.png_lWIoTNQKb.png')",
        }}
        className="flex flex-col gap-8 h-96 items-center justify-center rounded-2xl bg-cover bg-no-repeat"
      >
        <h2 className="w-1/2 text-center text-5xl leading-16 font-semibold text-balance text-white text-shadow-lg">
          Start Aceepting Payments in Just 4 Minutes
        </h2>
        <div className="relative">
          <input
            placeholder="Your Email address"
            className="w-96 rounded-full border border-neutral-200/40 bg-white/30 px-6 py-2 text-neutral-200 ring-0 outline-0 backdrop-blur-2xl placeholder:text-white"
          />
          <div className="absolute top-1/2 right-2 -translate-y-1/2">
            <CreativeButton
              text="Get Started"
              render={() => (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-mouse-pointer2-icon lucide-mouse-pointer-2 size-4"
                >
                  <path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z" />
                </svg>
              )}
              onClick={() => console.log('button clicked')}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
