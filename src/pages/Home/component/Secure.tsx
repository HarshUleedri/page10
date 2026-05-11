import React from 'react';
import SubHeading from '../../../component/SubHeading';

export default function Secure() {
  return (
    <section className="container mx-auto text-center">
      <SubHeading text="Harsh Payment Secure" iconSize={4} />
      <h2 className="mx-auto mt-8 mb-8 w-1/2 text-5xl font-bold text-balance">
        Keep Youe Money Secure
        <span className="via-accent via-50 bg-linear-to-b from-sky-400 from-5% to-neutral-900 to-97% bg-clip-text px-4 text-transparent">
          Always
        </span>
      </h2>
      <p className="text-primary/30 mx-auto mb-16 w-1/2 text-center text-base font-semibold">
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellat
        laborum adipisci magni, totam minima nobis sint eveniet vel illum quia?
      </p>

      <div className="border-secondary/50 mx-auto w-1/3 rounded-2xl border shadow-md shadow-sky-50 mb-4 p-2">
        <div className="border-secondary/50 rounded-2xl border p-4">
          <div className="bg-secondary/20 flex items-center gap-6 rounded-full p-2">
            <div className="bg-accent size-12 rounded-full"></div>
            <div>
              <p className="text-secondary text-sm font-medium">
                Lorem ipsum dolor{' '}
              </p>
              <p className="text-lg font-semibold">Monkey D Luffy</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-secondary/50 mx-auto w-1/3 rounded-2xl border shadow-sky-50 shadow-xl p-2">
        <div className="border-secondary/50 space-y-8  rounded-2xl border p-4">
          <p className="text-secondary mb-2 text-sm">Lorem, ipsum.</p>
          <p className="text-4xl font-bold">
            $3,050.00{' '}
            <span className="text-secondary text-lg font-medium italic">
              USD
            </span>
          </p>

          <div className="flex gap-6">
            <div className="bg-secondary/20 flex-1 space-y-4 rounded-2xl p-4">
              <div className="flex items-center gap-4 rounded-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-accent size-8 w-fit rounded border-none bg-linear-to-t from-sky-200 from-15% to-white p-1.5"
                >
                  <path d="M20 22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13Z"></path>
                </svg>
                <span className="text-xl font-medium">Income</span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-lg font-semibold">
                  $1,400.21
                  <span className="text-secondary text-sm italic">USD</span>
                </p>
                <span className="w-12 rounded-full bg-green-200 p-1 text-xs font-semibold text-green-500">
                  pay
                </span>
              </div>
            </div>
            <div className="bg-secondary/20 flex-1 space-y-4 rounded-2xl p-4">
              <div className="flex items-center gap-4 rounded-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-accent size-8 w-fit rounded border-none bg-linear-to-t from-sky-200 from-15% to-white p-1.5"
                >
                  <path d="M20 22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13Z"></path>
                </svg>
                <span className="text-xl font-medium">Income</span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-lg font-semibold">
                  $1,400.21
                  <span className="text-secondary text-sm italic">USD</span>
                </p>
                <span className="w-12 rounded-full bg-green-200 p-1 text-xs font-semibold text-green-500">
                  pay
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
