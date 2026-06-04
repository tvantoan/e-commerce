import { useState } from "react";

export default function FQAItem({
  question,
  answer,
}: {
  question: string;
  answer: React.JSX.Element;
}) {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <div
      className="cursor-pointer rounded-lg bg-gray-100 px-4 py-2 transition hover:bg-gray-300/50"
      onClick={() => setOpen((prev) => !prev)}
    >
      <div className="flex w-full items-center justify-between rounded-lg py-2.5 text-left text-base font-semibold">
        {question}
        <svg
          stroke="currentColor"
          fill="currentColor"
          strokeWidth={0}
          viewBox="0 0 512 512"
          className="size-4 transition-transform duration-300"
          height="1em"
          width="1em"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={48}
            d="m112 184 144 144 144-144"
          ></path>
        </svg>
      </div>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${open ? "max-h-[42px] opacity-100" : "max-h-[0px] opacity-0"}`}
      >
        <div className="text-xs text-neutral-700">
          <div className="BlockFaqs_faqsAnswer__z8byi text-justify">
            {answer}
          </div>
        </div>
      </div>
    </div>
  );
}
