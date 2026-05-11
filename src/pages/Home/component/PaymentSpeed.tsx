import React from 'react';
import SubHeading from '../../../component/SubHeading';

export default function PaymentSpeed() {
  return (
    <section className="container my-32 flex items-center px-20">
      <div className="lg:w-1/2">
        <SubHeading text="Harsh Payment Speed" iconSize={4} />
        <h2 className="mt-8 mb-8 text-5xl leading-16 font-bold text-balance">
          Collect All Payments Within Minutes
          <span className="via-accent via-50 bg-linear-to-b from-sky-400 from-5% to-neutral-900 to-97% bg-clip-text px-4 text-transparent">
            Always
          </span>
        </h2>
        <p className="text-primary/30 mb-16 w-4/5 text-base font-semibold">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellat
          laborum adipisci magni, totam minima nobis sint eveniet vel illum
          quia?
        </p>

        <div className="border-secondary/30 bg-secondary/8 mb-16 flex w-fit items-center gap-6 rounded-lg border p-2">
          <div className="border-secondary/30 flex w-fit items-center gap-2 rounded-lg border bg-white p-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="gradient-bg-primary text-accent size-8 w-fit rounded p-1.5"
            >
              <path d="M20 22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13Z"></path>
            </svg>
            <span className="text-sm font-medium">Optimize payments</span>
          </div>
          <div className="border-secondary/30 flex w-fit items-center gap-2 rounded-lg border bg-white p-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="gradient-bg-secondary size-8 w-fit rounded p-1.5 text-white"
            >
              <path d="M20 22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13Z"></path>
            </svg>
            <span className="text-sm font-medium">Grow your revenue</span>
          </div>
          <div className="border-secondary/30 flex w-fit items-center gap-2 rounded-lg border bg-white p-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="gradient-bg-primary text-accent size-8 w-fit rounded p-1.5"
            >
              <path d="M20 22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13Z"></path>
            </svg>
            <span className="text-sm font-medium">work on the go</span>
          </div>
          <div className="border-secondary/30 flex w-fit items-center gap-2 rounded-lg border bg-white p-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="gradient-bg-primary text-accent size-8 w-fit rounded p-1.5"
            >
              <path d="M20 22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13Z"></path>
            </svg>
            <span className="text-sm font-medium">Put security first</span>
          </div>
        </div>
      </div>
      <div className="pl-20 space-y-4 lg:w-1/2">
        <div className="border-secondary/50 w-3/4 rounded-2xl border p-2 shadow-xl shadow-sky-50">
          <div className="border-secondary/50 space-y-8 rounded-2xl border p-4">
            <div className="flex items-center gap-6">
              <div className="gradient-bg-secondary w-fit rounded-full p-4 text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-5"
                >
                  <path d="M9 13V16H15V13H22V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V13H9ZM11 11H13V14H11V11ZM7 5V2C7 1.44772 7.44772 1 8 1H16C16.5523 1 17 1.44772 17 2V5H21C21.5523 5 22 5.44772 22 6V11H15V9H9V11H2V6C2 5.44772 2.44772 5 3 5H7ZM9 3V5H15V3H9Z"></path>
                </svg>
              </div>
              <div>
                <p className="text-secondary text-sm">Lorem, ipsum dolor.</p>
                <p className="text-lg font-semibold">PayPal Payment </p>
              </div>
            </div>
            <div>
              <p className="text-secondary mb-2 text-sm">Lorem, ipsum.</p>
              <p className="mb-2 text-4xl font-bold">
                $3,050.00{' '}
                <span className="text-secondary text-lg font-medium italic">
                  USD
                </span>
              </p>
              <span className="rounded-full bg-green-200 px-4 py-1 text-xs font-semibold text-green-500">
                pay
              </span>
            </div>
          </div>
        </div>
        <div className="border-secondary/50 mb-4 w-3/4 rounded-2xl border p-2 shadow-md shadow-sky-50">
          <div className="border-secondary/50 rounded-2xl border p-4">
            <div className="bg-secondary/20 flex items-center gap-6 rounded-full p-2">
              <div className="bg-accent size-12 rounded-full"></div>
              <div>
                <p className="text-lg font-semibold">Payment Successfully</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
