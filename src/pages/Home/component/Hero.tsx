import CreativeButton from '../../../component/CreativeButton';
import SubHeading from '../../../component/SubHeading';

const Hero = () => {
  const logos: { logo?: React.ReactNode; text: string }[] = [
    {
      logo: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12.001 2C6.50098 2 2.00098 6.5 2.00098 12C2.00098 17.5 6.50098 22 12.001 22C17.501 22 22.001 17.5 22.001 12C22.001 6.5 17.551 2 12.001 2ZM15.751 16.65C13.401 15.2 10.451 14.8992 6.95014 15.6992C6.60181 15.8008 6.30098 15.55 6.20098 15.25C6.10098 14.8992 6.35098 14.6 6.65098 14.5C10.451 13.6492 13.751 14 16.351 15.6C16.701 15.75 16.7501 16.1492 16.6018 16.45C16.4018 16.7492 16.0518 16.85 15.751 16.65ZM16.7501 13.95C14.051 12.3 9.95098 11.8 6.80098 12.8C6.40181 12.9 5.95098 12.7 5.85098 12.3C5.75098 11.9 5.95098 11.4492 6.35098 11.3492C10.001 10.25 14.501 10.8008 17.601 12.7C17.9018 12.8508 18.051 13.35 17.8018 13.7C17.551 14.05 17.101 14.2 16.7501 13.95ZM6.30098 9.75083C5.80098 9.9 5.30098 9.6 5.15098 9.15C5.00098 8.64917 5.30098 8.15 5.75098 7.99917C9.30098 6.94917 15.151 7.14917 18.8518 9.35C19.301 9.6 19.451 10.2 19.201 10.65C18.9518 11.0008 18.351 11.1492 17.9018 10.9C14.701 9 9.35098 8.8 6.30098 9.75083Z"></path>
        </svg>
      ),
      text: 'Spotify',
    },
    {
      logo: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M14.501 3C15.3294 3 16.001 3.67157 16.001 4.5V9.5C16.001 10.3284 15.3294 11 14.501 11C13.6725 11 13.001 10.3284 13.001 9.5V4.5C13.001 3.67157 13.6725 3 14.501 3ZM4.50098 13H6.00098V14.5C6.00098 15.3284 5.3294 16 4.50098 16C3.67255 16 3.00098 15.3284 3.00098 14.5C3.00098 13.6716 3.67255 13 4.50098 13ZM13.001 18H14.501C15.3294 18 16.001 18.6716 16.001 19.5C16.001 20.3284 15.3294 21 14.501 21C13.6725 21 13.001 20.3284 13.001 19.5V18ZM14.501 13H19.501C20.3294 13 21.001 13.6716 21.001 14.5C21.001 15.3284 20.3294 16 19.501 16H14.501C13.6725 16 13.001 15.3284 13.001 14.5C13.001 13.6716 13.6725 13 14.501 13ZM19.501 8C20.3294 8 21.001 8.67157 21.001 9.5C21.001 10.3284 20.3294 11 19.501 11H18.001V9.5C18.001 8.67157 18.6725 8 19.501 8ZM4.50098 8H9.50098C10.3294 8 11.001 8.67157 11.001 9.5C11.001 10.3284 10.3294 11 9.50098 11H4.50098C3.67255 11 3.00098 10.3284 3.00098 9.5C3.00098 8.67157 3.67255 8 4.50098 8ZM9.50098 3C10.3294 3 11.001 3.67157 11.001 4.5V6H9.50098C8.67255 6 8.00098 5.32843 8.00098 4.5C8.00098 3.67157 8.67255 3 9.50098 3ZM9.50098 13C10.3294 13 11.001 13.6716 11.001 14.5V19.5C11.001 20.3284 10.3294 21 9.50098 21C8.67255 21 8.00098 20.3284 8.00098 19.5V14.5C8.00098 13.6716 8.67255 13 9.50098 13Z"></path>
        </svg>
      ),
      text: 'Slack',
    },
    {
      logo: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M17.2847 10.6683L22.5 13.9909L17.248 17.3368L12 13.9934L6.75198 17.3368L1.5 13.9909L6.7152 10.6684L1.5 7.34587L6.75206 4L11.9999 7.34335L17.2481 4L22.5 7.34587L17.2847 10.6683ZM17.2112 10.6684L11.9999 7.3484L6.78869 10.6683L12 13.9883L17.2112 10.6684ZM6.78574 18.4456L12.0377 15.1L17.2898 18.4456L12.0377 21.7916L6.78574 18.4456Z"></path>
        </svg>
      ),
      text: 'Dropbox',
    },
    {
      text: 'Coinbase',
    },
    {
      text: 'Zoom',
    },
    {
      text: 'Coinbase',
    },
    {
      text: 'Zoom',
    },
  ];

  return (
    <section className="container mx-auto p-5">
      <div
        style={{
          backgroundImage:
            "url('https://ik.imagekit.io/harshdev/image-to-url/page10_hero1_bg.png_XQpLkkDSq.png')",
        }}
        className="flex h-165 flex-col items-center justify-center gap-y-4 rounded-lg bg-cover bg-no-repeat text-center"
      >
        <SubHeading text={'Harsh Uleedri'} iconSize={4} />

        {/* https://ik.imagekit.io/harshdev/image-to-url/page10_hero_bg.png_yM3_nNq6pm.png */}
        <h1 className="mb-12 max-w-3/6 text-6xl text-balance text-white">
          Make Your business Payment Fast and secure, with {''}
          <SubHeading iconSize={6} /> Harsh
        </h1>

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
      <div className="my-18">
        <h2 className="text-center text-5xl mb-12 font-bold text-neutral-900">
          Trusted By More than{' '}
          <span className="via-accent via-50 bg-linear-to-b from-sky-400 from-5% to-neutral-900 to-97% bg-clip-text font-bold text-transparent">
            10,000
          </span>{' '}
          User
        </h2>

        <div className="relative flex overflow-x-hidden">
          <div className="form-10% absolute top-0 left-0 z-10 h-full w-20 bg-gradient-to-r from-white lg:w-26 lg:from-30%"></div>
          <div className="animate-scroll flex w-max shrink-0 items-center gap-20 pl-20">
            {logos.map((item, idx) => (
              <div
                className="bg-neutral-100 flex items-center rounded-full px-12 py-2 text-lg font-semibold whitespace-nowrap"
                key={idx}
              >
                {item.logo && <span className="mr-2 size-6">{item.logo}</span>}
                <span>{item.text}</span>{' '}
              </div>
            ))}
          </div>
          <div className="animate-scroll flex w-max shrink-0 items-center gap-20 pl-20">
            {logos.map((item, idx) => (
              <div
                className="bg-neutral-100 flex items-center rounded-full px-12 py-2 text-lg font-semibold"
                key={idx}
              >
                {item.logo && <span className="mr-2 size-6">{item.logo}</span>}
                <span>{item.text}</span>{' '}
              </div>
            ))}
          </div>
          <div className="form-10% absolute top-0 right-0 z-10 h-full w-4 bg-gradient-to-l from-white lg:w-26 lg:from-30%"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
