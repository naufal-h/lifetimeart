import React from "react";

const Hero = () => {
  return (
    <div
      className="min-w-[90rem] px-20 min-h-screen w-full flex flex-col items-center self-stretch"
      style={{ background: "#101014" }}
    >
      <main className="min-w-[90rem] flex flex-row items-center justify-center gap-20 px-20 py-8">
        <section className="flex flex-col gap-14 max-w-[34.205rem]">
          <div className="flex flex-col items-start gap-6 self-stretch">
            <div className="flex flex-col items-start gap-1 self-stretch">
              <div className="flex items-center gap-[0.375rem] rounded-3xl bg-[#28282C] px-3 py-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="19"
                  height="19"
                  viewBox="0 0 19 19"
                  fill="none"
                >
                  <rect
                    opacity="0.5"
                    x="0.5"
                    y="0.779999"
                    width="17.94"
                    height="17.94"
                    rx="8.97"
                    fill="white"
                  />
                  <rect
                    opacity="0.01"
                    x="0.75"
                    y="1.03"
                    width="17.44"
                    height="17.44"
                    rx="8.72"
                    fill="white"
                  />
                  <rect
                    opacity="0.0928491"
                    x="4.31006"
                    y="4.59"
                    width="10.31"
                    height="10.31"
                    rx="5.155"
                    fill="white"
                  />
                  <rect
                    x="5.46997"
                    y="5.75"
                    width="8"
                    height="8"
                    rx="4"
                    fill="white"
                  />
                </svg>
                <p className="flex w-[6.97263rem] h-[0.875rem] flex-col justify-center text-[#D0D1DB] font-manrope text-[0.875rem] font-normal leading-[0.875rem]">
                  Available for work
                </p>
              </div>
              <h1 className="text-white font-manrope text-[3.5rem] font-medium leading-[4.2rem] tracking-[-0.0625rem] self-stretch">
                Your trusted partner for quality home improvement
              </h1>
            </div>
            <p className="w-[30.125rem] h-24 text-[#D0D1DB] font-manrope text-[1.25rem] font-normal leading-[2.125rem] tracking-[-0.01875rem]">
              LifetimeArt delivers expert home improvements, creating beautiful
              and functional spaces with quality craftsmanship.
            </p>
          </div>
          <div className="flex max-w-fit items-center gap-6 rounded-[2rem] bg-[rgba(255,255,255,0.10)] px-4 py-[0.625rem] backdrop-blur-[5px]">
            <div className=" shrink-0 text-white font-manrope text-base not-italic font-medium leading-[1.3rem]">
              Work with us
            </div>
            <svg
              width="41"
              height="41"
              viewBox="0 0 41 41"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="0.72998"
                y="0.719971"
                width="40"
                height="40"
                rx="20"
                fill="white"
              />
              <path
                d="M16.6073 24.8448L24.8569 16.5952M24.8569 16.5952H16.6073M24.8569 16.5952V24.8448"
                stroke="#101014"
                strokeWidth="1.66667"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </section>
        <section className="relative">
          <img
            src="/banner-image.png"
            alt="Banner"
            className="rounded-xl w-[652px] h-[835px] object-cover"
          />

          <div
            className="absolute top-0 left-0 w-full h-[167px] rounded-t-xl"
            style={{
              background:
                "linear-gradient(180deg, rgba(16,16,20,0.8) 0%, rgba(16,16,20,0) 100%)",
            }}
          />
        </section>
      </main>
    </div>
  );
};

export default Hero;
