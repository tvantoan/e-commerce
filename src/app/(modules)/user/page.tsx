"use client";
import Link from "next/link";
import Image from "next/image";
import "./user.css";
import SecondHeader from "@/app/(modules)/user/_components/SecondHeader";
import Header from "@/app/(modules)/user/_components/Header";
import General from "@/app/(modules)/user/_components/General";
import Order from "@/app/(modules)/user/_components/Order";
import Account from "@/app/(modules)/user/_components/Account";
import TopBar from "@/app/(modules)/user/_components/TopBar";
import { useState } from "react";
import LeftSideBar from "@/app/(modules)/user/_components/LeftSideBar";
export default function User() {
  const [activeTab, setActiveTab] = useState("general");

  return (
    <div className="tablet:pb-0 w-full bg-neutral-200 pb-[70px]">
      <Header />
      <div className="max-w-max-width-screen py-1x-small tablet:pt-[84px] tablet:pb-3x-large tablet:px-3x-large relative mx-auto min-h-screen w-full px-0">
        <div className="tablet:hidden pointer-events-none fixed top-0 left-0 z-[0] h-[259px] w-full overflow-hidden select-none">
          <div className="mobile-large:w-[130%] bg-gradient-peach-header absolute top-0 left-1/2 h-[200%] w-[160%] translate-x-[-50%] translate-y-[-50%] rounded-full"></div>
        </div>
        <div className="relative w-full">
          <SecondHeader />
          <TopBar />
          <div className="relative flex items-stretch">
            <LeftSideBar activeTab={activeTab} setActiveTab={setActiveTab} />
            <General />
            <Order />
            <Account />
          </div>
        </div>
      </div>
      <div className="bg-pure-white tablet:hidden py-small fixed right-0 bottom-0 left-0 z-[999] w-full rounded-t-[20px]">
        <div className="px-1x-large grid w-full grid-cols-4">
          <Link
            className='gap-2x-small text-primary-500 after:bg-primary-500 relative flex flex-col items-center justify-center after:absolute after:top-[-8px] after:left-1/2 after:h-[3px] after:w-[30px] after:translate-x-[-50%] after:rounded-b-full after:content-[""]'
            href="/"
          >
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth={2}
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
              height={24}
              width={24}
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M19 8.71l-5.333 -4.148a2.666 2.666 0 0 0 -3.274 0l-5.334 4.148a2.665 2.665 0 0 0 -1.029 2.105v7.2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-7.2c0 -.823 -.38 -1.6 -1.03 -2.105"></path>
              <path d="M16 15c-2.21 1.333 -5.792 1.333 -8 0"></path>
            </svg>
            <span className="text-1x-small">Tổng quan</span>
          </Link>
          <button className="gap-2x-small relative flex flex-col items-center justify-center text-neutral-500">
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth={2}
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
              height={24}
              width={24}
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M15 21h-9a3 3 0 0 1 -3 -3v-1h10v2a2 2 0 0 0 4 0v-14a2 2 0 1 1 2 2h-2m2 -4h-11a3 3 0 0 0 -3 3v11"></path>
              <path d="M9 7l4 0"></path>
              <path d="M9 11l4 0"></path>
            </svg>
            <span className="text-1x-small">Lịch sử</span>
          </button>
          <Link
            className="gap-2x-small relative flex flex-col items-center justify-center text-neutral-500"
            href="/promotion"
          >
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth={2}
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
              height={24}
              width={24}
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M9 14l6 -6"></path>
              <circle cx="9.5" cy="8.5" r=".5" fill="currentColor"></circle>
              <circle cx="14.5" cy="13.5" r=".5" fill="currentColor"></circle>
              <path d="M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16l-3 -2l-2 2l-2 -2l-2 2l-2 -2l-3 2"></path>
            </svg>
            <span className="text-1x-small">Ưu đãi</span>
          </Link>
          <Link
            className="gap-2x-small relative flex flex-col items-center justify-center text-neutral-500"
            href="/account"
          >
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth={2}
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
              height={24}
              width={24}
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"></path>
              <path d="M12 10m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"></path>
              <path d="M6.168 18.849a4 4 0 0 1 3.832 -2.849h4a4 4 0 0 1 3.834 2.855"></path>
            </svg>
            <span className="text-1x-small">Tài khoản</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
