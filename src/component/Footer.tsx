import { Link } from 'react-router';
import CreativeButton from './CreativeButton';

const Footer = () => {
  const links: { title: string; list: { title: string; link: string }[] }[] = [
    {
      title: 'Home',
      list: [
        {
          title: 'About',
          link: '#',
        },
        {
          title: 'Benefits',
          link: '#',
        },
        {
          title: 'Contact Us',
          link: '#',
        },
        {
          title: 'Testimonials',
          link: '#',
        },
      ],
    },
    {
      title: 'Company',
      list: [
        {
          title: 'Career',
          link: '#',
        },
        {
          title: 'Blog',
          link: '#',
        },
        {
          title: 'Support Center',
          link: '#',
        },
      ],
    },
  ];
  return (
    <footer className="container mb-4 px-8">
      <div className="flex items-start justify-between px-4 py-12">
        <div className="w-1/3">
          <div className="flex items-center  mb-12 gap-2">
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
          <p className="text-secondary w-4/5 text-base text-balance">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum cum
            nisi nemo pariatur. Amet est sequi voluptates magnam tempora quis?
          </p>
        </div>
        <div className="w-1/2">
          <div className="flex justify-between">
            {links.map((item, idx) => (
              <div key={idx} className="space-y-2">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <div className="flex flex-col gap-4">
                  {item.list.map((val, key) => (
                    <Link
                      className="text-secondary text-base font-semibold"
                      to={val.link}
                      key={key}
                    >
                      {val.title}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <div>
              <h3 className="mb-2 text-lg font-semibold">Social Media</h3>
              <div className="flex gap-4">
                <CreativeButton
                  onClick={() => console.log('button clicked')}
                  render={() => (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-5"
                    >
                      <path d="M13.0281 2.00073C14.1535 2.00259 14.7238 2.00855 15.2166 2.02322L15.4107 2.02956C15.6349 2.03753 15.8561 2.04753 16.1228 2.06003C17.1869 2.1092 17.9128 2.27753 18.5503 2.52503C19.2094 2.7792 19.7661 3.12253 20.3219 3.67837C20.8769 4.2342 21.2203 4.79253 21.4753 5.45003C21.7219 6.0867 21.8903 6.81337 21.9403 7.87753C21.9522 8.1442 21.9618 8.3654 21.9697 8.58964L21.976 8.78373C21.9906 9.27647 21.9973 9.84686 21.9994 10.9723L22.0002 11.7179C22.0003 11.809 22.0003 11.903 22.0003 12L22.0002 12.2821L21.9996 13.0278C21.9977 14.1532 21.9918 14.7236 21.9771 15.2163L21.9707 15.4104C21.9628 15.6347 21.9528 15.8559 21.9403 16.1225C21.8911 17.1867 21.7219 17.9125 21.4753 18.55C21.2211 19.2092 20.8769 19.7659 20.3219 20.3217C19.7661 20.8767 19.2069 21.22 18.5503 21.475C17.9128 21.7217 17.1869 21.89 16.1228 21.94C15.8561 21.9519 15.6349 21.9616 15.4107 21.9694L15.2166 21.9757C14.7238 21.9904 14.1535 21.997 13.0281 21.9992L12.2824 22C12.1913 22 12.0973 22 12.0003 22L11.7182 22L10.9725 21.9993C9.8471 21.9975 9.27672 21.9915 8.78397 21.9768L8.58989 21.9705C8.36564 21.9625 8.14444 21.9525 7.87778 21.94C6.81361 21.8909 6.08861 21.7217 5.45028 21.475C4.79194 21.2209 4.23444 20.8767 3.67861 20.3217C3.12278 19.7659 2.78028 19.2067 2.52528 18.55C2.27778 17.9125 2.11028 17.1867 2.06028 16.1225C2.0484 15.8559 2.03871 15.6347 2.03086 15.4104L2.02457 15.2163C2.00994 14.7236 2.00327 14.1532 2.00111 13.0278L2.00098 10.9723C2.00284 9.84686 2.00879 9.27647 2.02346 8.78373L2.02981 8.58964C2.03778 8.3654 2.04778 8.1442 2.06028 7.87753C2.10944 6.81253 2.27778 6.08753 2.52528 5.45003C2.77944 4.7917 3.12278 4.2342 3.67861 3.67837C4.23444 3.12253 4.79278 2.78003 5.45028 2.52503C6.08778 2.27753 6.81278 2.11003 7.87778 2.06003C8.14444 2.04816 8.36564 2.03847 8.58989 2.03062L8.78397 2.02433C9.27672 2.00969 9.8471 2.00302 10.9725 2.00086L13.0281 2.00073ZM12.0003 7.00003C9.23738 7.00003 7.00028 9.23956 7.00028 12C7.00028 14.7629 9.23981 17 12.0003 17C14.7632 17 17.0003 14.7605 17.0003 12C17.0003 9.23713 14.7607 7.00003 12.0003 7.00003ZM12.0003 9.00003C13.6572 9.00003 15.0003 10.3427 15.0003 12C15.0003 13.6569 13.6576 15 12.0003 15C10.3434 15 9.00028 13.6574 9.00028 12C9.00028 10.3431 10.3429 9.00003 12.0003 9.00003ZM17.2503 5.50003C16.561 5.50003 16.0003 6.05994 16.0003 6.74918C16.0003 7.43843 16.5602 7.9992 17.2503 7.9992C17.9395 7.9992 18.5003 7.4393 18.5003 6.74918C18.5003 6.05994 17.9386 5.49917 17.2503 5.50003Z"></path>
                    </svg>
                  )}
                />
                <CreativeButton
                  onClick={() => console.log('button clicked')}
                  render={() => (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-5"
                    >
                      <path d="M15.4024 21V14.0344H17.7347L18.0838 11.3265H15.4024V9.59765C15.4024 8.81364 15.62 8.27934 16.7443 8.27934L18.1783 8.27867V5.85676C17.9302 5.82382 17.0791 5.75006 16.0888 5.75006C14.0213 5.75006 12.606 7.01198 12.606 9.32952V11.3265H10.2677V14.0344H12.606V21H4C3.44772 21 3 20.5523 3 20V4C3 3.44772 3.44772 3 4 3H20C20.5523 3 21 3.44772 21 4V20C21 20.5523 20.5523 21 20 21H15.4024Z"></path>
                    </svg>
                  )}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-secondary rounded-2xl border p-1">
        <div className="border-secondary flex items-center justify-between rounded-2xl border p-4">
          <p className="text-secondary text-base font-semibold">Harsh</p>
          <p className="text-secondary text-base font-semibold">
            @ALL Right Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
