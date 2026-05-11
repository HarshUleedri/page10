const Header = () => {
  return (
    <header className="fixed top-5 left-1/2 mx-auto flex w-full max-w-7xl -translate-x-1/2 items-center justify-between rounded-full border border-neutral-100/20 bg-white/30 p-2 px-4 shadow-[inset_0px_0xp_12px_gba(255,255,255,0.7)] backdrop-blur-2xl">
      <div className="flex items-center gap-2">
        <div className="to-accent w-fit rounded-full border border-sky-100 bg-radial-[at_25%_25%] from-sky-600 p-1 shadow-[inset_0_2px_6px_rgba(255,255,255,0.7)]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-6 text-white"
          >
            <path d="M12 2L16.2426 6.24264L14.8284 7.65685L12 4.82843L9.17157 7.65685L7.75736 6.24264L12 2ZM2 12L6.24264 7.75736L7.65685 9.17157L4.82843 12L7.65685 14.8284L6.24264 16.2426L2 12ZM22 12L17.7574 16.2426L16.3431 14.8284L19.1716 12L16.3431 9.17157L17.7574 7.75736L22 12ZM12 14C10.8954 14 10 13.1046 10 12C10 10.8954 10.8954 10 12 10C13.1046 10 14 10.8954 14 12C14 13.1046 13.1046 14 12 14ZM12 22L7.75736 17.7574L9.17157 16.3431L12 19.1716L14.8284 16.3431L16.2426 17.7574L12 22Z"></path>
          </svg>
        </div>
        <span className="via-accent via-50 bg-linear-to-b from-sky-400 from-5% to-neutral-900 to-97% bg-clip-text text-2xl font-bold text-transparent">
          Harsh
        </span>
        {/* <span className="text-xl font-bold text-accent">Harsh</span> */}
      </div>
      <div className="flex items-center gap-2 rounded-full bg-neutral-900 p-1 text-neutral-100 inset-shadow-white">
        <div className="rounded-full border border-neutral-400 p-2 shadow-[inset_0px_0px_7px_rgba(255,255,255,0.7)]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-4"
          >
            <path d="M3 4H21V6H3V4ZM3 11H15V13H3V11ZM3 18H21V20H3V18Z"></path>
          </svg>
        </div>
        <span className="pr-4 text-sm">Menu</span>
      </div>
    </header>
  );
};

export default Header;
