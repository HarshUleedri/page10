import SubHeading from '../../../component/SubHeading';

const EasyToUse = () => {
  const items: {
    icons: React.ReactNode;
    title: string;
    description: string;
    link: string;
  }[] = [
    {
      icons: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="size-8"
        >
          <path d="M9 13V16H15V13H22V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V13H9ZM11 11H13V14H11V11ZM7 5V2C7 1.44772 7.44772 1 8 1H16C16.5523 1 17 1.44772 17 2V5H21C21.5523 5 22 5.44772 22 6V11H15V9H9V11H2V6C2 5.44772 2.44772 5 3 5H7ZM9 3V5H15V3H9Z"></path>
        </svg>
      ),
      title: 'Start-Ups',
      description:
        ' Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita ab cupiditate vel eaque eligendi mollitia?',
      link: '#',
    },
    {
      icons: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="size-8"
        >
          <path d="M9 13V16H15V13H22V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V13H9ZM11 11H13V14H11V11ZM7 5V2C7 1.44772 7.44772 1 8 1H16C16.5523 1 17 1.44772 17 2V5H21C21.5523 5 22 5.44772 22 6V11H15V9H9V11H2V6C2 5.44772 2.44772 5 3 5H7ZM9 3V5H15V3H9Z"></path>
        </svg>
      ),
      title: 'Start-Ups',
      description:
        ' Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita ab cupiditate vel eaque eligendi mollitia?',
      link: '#',
    },
    {
      icons: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="size-8"
        >
          <path d="M9 13V16H15V13H22V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V13H9ZM11 11H13V14H11V11ZM7 5V2C7 1.44772 7.44772 1 8 1H16C16.5523 1 17 1.44772 17 2V5H21C21.5523 5 22 5.44772 22 6V11H15V9H9V11H2V6C2 5.44772 2.44772 5 3 5H7ZM9 3V5H15V3H9Z"></path>
        </svg>
      ),
      title: 'Start-Ups',
      description:
        ' Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita ab cupiditate vel eaque eligendi mollitia?',
      link: '#',
    },
  ];

  return (
    <section className="mx-auto container">
      <div className="text-center">
        <SubHeading text="Harsh Easy To Use" iconSize={4} />
        <h2 className="mx-auto mt-8 mb-8 w-1/2 text-5xl font-bold text-balance">
          Get The Most Powerful and
          <span className="via-accent via-50 bg-linear-to-b from-sky-400 from-5% to-neutral-900 to-97% bg-clip-text px-4 text-transparent">
            Easy to Use
          </span>
          Payment Software
        </h2>

        <div className="border-secondary/30 mx-auto flex w-fit items-center gap-4 rounded-lg border p-2 mb-16">
          <div className="border-secondary/30 flex w-fit items-center gap-2 rounded-lg border p-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="gradient-bg-primary text-accent size-8 w-fit rounded p-1.5"
            >
              <path d="M20 22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13Z"></path>
            </svg>
            <span className="text-sm font-medium">Start-ups</span>
          </div>
          <div className="border-secondary/30 flex w-fit items-center gap-2 rounded-lg border p-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="gradient-bg-secondary size-8 w-fit rounded p-1.5 text-white"
            >
              <path d="M20 22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13Z"></path>
            </svg>
            <span className="text-sm font-medium">Start-ups</span>
          </div>
          <div className="border-secondary/30 flex w-fit items-center gap-2 rounded-lg border p-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="gradient-bg-primary text-accent size-8 w-fit rounded p-1.5"
            >
              <path d="M20 22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13Z"></path>
            </svg>
            <span className="text-sm font-medium">Start-ups</span>
          </div>
        </div>

        <div className="flex mx-20">
          {items.map((item, idx) => (
            <div
              key={idx}
              className={`border-secondary bg-white flex ${idx === 0 && '-mr-20'} ${idx === 2 && '-ml-20'} ${idx === 1 && 'z-10 scale-115 shadow-2xl' } flex-col gap-2 rounded-2xl border p-2`}
            >
              <div
                className={`${idx === 1 ? 'gradient-bg-secondary text-white' : 'gradient-bg-primary'} space-y-4 rounded-2xl p-4 text-start`}
              >
                <div className="gradient-bg-secondary w-fit rounded-full p-4 text-white">
                  {item.icons}
                </div>
                <h2 className="font-bold">{item.title}</h2>
                <p
                  className={` ${idx === 1 ? 'text-white' : 'text-primary/50'} text-base`}
                >
                  {item.description}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <div className="border-secondary flex items-center gap-2 rounded-md border p-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="gradient-bg-primary text-accent size-7 w-fit rounded p-1.5"
                  >
                    <path d="M20 22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13Z"></path>
                  </svg>
                  <p className="text-primary/30 text-sm">
                    <span className="text-primary mr-1 font-bold">24K+ </span>
                    Lorem ipsum dolor sit.
                  </p>
                </div>
                <div className="border-secondary flex items-center gap-2 rounded-md border p-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="gradient-bg-primary text-accent size-7 w-fit rounded p-1.5"
                  >
                    <path d="M20 22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13Z"></path>
                  </svg>
                  <p className="text-primary text-sm">learn More</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EasyToUse;
