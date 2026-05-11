import SubHeading from '../../../component/SubHeading';

function Rewards() {
  return (
    <section className="container mx-auto my-44 text-center">
      <SubHeading text="Harsh Payment Fasters" iconSize={4} />
      <h2 className="mx-auto my-8 w-1/2 text-5xl font-bold text-balance">
        Rewards that are Endlessly
        <span className="via-accent via-50 bg-linear-to-b from-sky-400 from-5% to-neutral-900 to-97% bg-clip-text px-4 text-transparent">
          Rewarding
        </span>
        For Every Transaction
      </h2>
      <p className="text-primary/30 mx-auto w-1/2 text-center text-base font-semibold mb-16">
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellat
        laborum adipisci magni, totam minima nobis sint eveniet vel illum quia?
      </p>

      <div className="border-secondary/30 h-96 w-1/2 rounded-xl border p-4 shadow-lg mx-auto">
        <div className="border-secondary/30 from-accent/12 size-full space-y-8 rounded-xl border bg-linear-to-tl from-5% to-white to-70% p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="gradient-bg-secondary w-fit rounded-full p-4 text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-8"
                >
                  <path d="M9 13V16H15V13H22V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V13H9ZM11 11H13V14H11V11ZM7 5V2C7 1.44772 7.44772 1 8 1H16C16.5523 1 17 1.44772 17 2V5H21C21.5523 5 22 5.44772 22 6V11H15V9H9V11H2V6C2 5.44772 2.44772 5 3 5H7ZM9 3V5H15V3H9Z"></path>
                </svg>
              </div>
              <div>
                <p>Invoice From Paypal</p>
                <p>Lorem ipsum, dolor </p>
              </div>
            </div>
            <div>
              <p>$350,00</p>
              <p>Due Jan 4 2019</p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-6">
            <div className="border-secondary/50 flex w-1/2 gap-4 rounded-md border bg-white p-1 inset-shadow-2xs">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="gradient-bg-primary text-accent size-8 w-fit rounded p-1.5"
              >
                <path d="M20 22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13Z"></path>
              </svg>
              <span>Card</span>
            </div>
            <div className="border-secondary/50 flex w-1/2 gap-4 rounded-md border bg-white p-1 inset-shadow-2xs">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="gradient-bg-primary text-accent size-8 w-fit rounded p-1.5"
              >
                <path d="M20 22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13Z"></path>
              </svg>
              <span>Card</span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-6">
            <div className="border-secondary/50 flex flex-1 gap-4 rounded-md border bg-white p-1 inset-shadow-2xs">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="gradient-bg-primary text-accent size-8 w-fit rounded p-1.5"
              >
                <path d="M20 22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13Z"></path>
              </svg>
              <span>Card</span>
            </div>
            <div className="flex gap-4">
              <div className="border-secondary/50 flex w-1/2 gap-4 rounded-md border bg-white p-1 inset-shadow-2xs">
                <span className="px-4">MM/YY</span>
              </div>
              <div className="border-secondary/50 flex w-1/2 gap-4 rounded-md border bg-white p-1 inset-shadow-2xs">
                <span className="px-4">MM/YY</span>
              </div>
            </div>
          </div>
          <div className="border-secondary/50 gradient-bg-secondary  flex items-center gap-4 rounded-md border p-1.5 inset-shadow-2xs">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="bg-linear-to-t from-sky-200 from-15% to-white border-none text-accent size-8 w-fit rounded p-1.5"
            >
              <path d="M20 22H4V20C4 17.2386 6.23858 15 9 15H15C17.7614 15 20 17.2386 20 20V22ZM12 13C8.68629 13 6 10.3137 6 7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7C18 10.3137 15.3137 13 12 13Z"></path>
            </svg>
            <span className="text-lg font-medium text-white">Pay Invoice</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Rewards;
