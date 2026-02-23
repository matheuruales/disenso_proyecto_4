import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[linear-gradient(110deg,#5b2068_0%,#8d4a87_34%,#bd79a7_66%,#d9a6c3_100%)] p-4 sm:p-5 lg:p-6">
      <section className="w-full max-w-[430px] overflow-hidden rounded-[34px] bg-white  shadow-[0_18px_70px_rgba(58,17,62,0.22)] sm:max-w-[640px] lg:max-w-[1500px]">
        <div className="grid gap-0 lg:min-h-[700px] lg:gap-3 lg:h-[calc(100vh-72px)] lg:max-h-[930px] lg:grid-cols-[0.94fr_1.06fr]">
          <div className="relative aspect-[1.23/1] overflow-hidden rounded-[28px] sm:aspect-[1.28/1] lg:h-auto lg:aspect-auto lg:rounded-[30px]">
            <Image
              src="/astronauta.jpg"
              alt="Astronauta"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover object-[center_50%] sm:object-[center_48%] lg:object-[center_52%]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,44,0.18)_0%,rgba(41,22,73,0.04)_45%,rgba(65,18,75,0.18)_100%)]" />

            <div className="absolute inset-0 flex flex-col px-5 py-5 text-white sm:px-8 sm:py-8 lg:px-11 lg:py-10">
              <div className="text-[17px] font-semibold tracking-[-0.02em] sm:text-xl lg:text-2xl">
                Astro
              </div>

              <h1 className="mt-auto max-w-[19ch] text-[1.55rem] font-semibold leading-[1.02] tracking-[-0.03em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.12)] sm:text-[2.15rem] lg:mt-24 lg:max-w-[18ch] lg:text-[3.35rem]">
                Exploring new frontiers, one
                <br />
                step at a Time.
              </h1>

              <div className="mt-1.5 text-[10px] font-medium tracking-[-0.01em] text-white/95 sm:text-xs lg:mt-auto lg:text-sm">
                Beyond Earth&apos;s grasp
              </div>
            </div>
          </div>

          <div className="relative flex items-start justify-start rounded-none bg-transparent px-4 py-4 sm:px-6 sm:py-5 lg:items-center lg:justify-center lg:rounded-[30px] lg:bg-white lg:px-10 lg:py-8 xl:px-14">
            <p className="absolute right-5 top-5 hidden text-[11px] font-medium tracking-[-0.01em] text-[#2b2134]/80 sm:right-8 sm:top-7 sm:text-[13px] lg:block">
              Already a member?{" "}
              <a href="#" className="font-semibold text-[#1d1233]">
                Sign in
              </a>{" "}
              ↑
            </p>

            <div className="w-full max-w-none pt-2 sm:pt-3 lg:max-w-[560px] lg:pt-10">
              <h2 className="text-[1.9rem] font-semibold tracking-[-0.03em] text-[#140c27] sm:text-[2.3rem] lg:text-[3.45rem]">
                Create Account
              </h2>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3 lg:mt-6 lg:gap-4">
                <button
                  type="button"
                  className="flex h-9 items-center justify-center gap-1.5 rounded-full bg-[linear-gradient(180deg,#6d35cf_0%,#5d2fba_100%)] px-2.5 text-[10px] font-semibold text-white shadow-[0_4px_10px_rgba(91,51,179,0.28)] sm:h-10 sm:gap-2 sm:px-3 sm:text-[12px] lg:h-12 lg:px-4 lg:text-[14px]"
                >
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-white/10 text-[8px] font-bold sm:h-5 sm:w-5 sm:text-[10px] lg:text-[11px]">
                    G
                  </span>
                  Sign up with Google
                </button>

                <button
                  type="button"
                  className="flex h-9 items-center justify-center gap-1.5 rounded-full bg-[#ebe6f5] px-2.5 text-[10px] font-semibold text-[#1d1233] shadow-[0_4px_10px_rgba(30,15,65,0.08)] sm:h-10 sm:gap-2 sm:px-3 sm:text-[12px] lg:h-12 lg:px-4 lg:text-[14px]"
                >
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-white text-[8px] font-bold text-[#1d1233] shadow-sm sm:h-5 sm:w-5 sm:text-[10px] lg:text-[11px]">
                    f
                  </span>
                  with Facebook
                </button>
              </div>

              <div className="mt-4 flex items-center gap-2.5 lg:mt-6 lg:gap-3">
                <span className="h-[2px] w-6 rounded-full bg-[#d4cfdb] lg:w-8" />
                <p className="text-[11px] font-medium text-[#4f445f]/90 sm:text-xs lg:text-sm">
                  Or sign up using your email address
                </p>
              </div>

              <form className="mt-4 space-y-3.5 sm:mt-5 sm:space-y-4 lg:mt-7 lg:space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-[12px] font-semibold tracking-[-0.01em] text-[#1b112f] sm:text-sm lg:mb-2 lg:text-[15px]"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    className="h-10 w-full rounded-full border border-transparent bg-[#f2eff7] px-3.5 text-sm text-[#1b112f] outline-none transition focus:border-[#b69dde] focus:bg-white lg:h-11 lg:rounded-2xl lg:px-4"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-[12px] font-semibold tracking-[-0.01em] text-[#1b112f] sm:text-sm lg:mb-2 lg:text-[15px]"
                  >
                    Email or Phone no.
                  </label>
                  <input
                    id="email"
                    type="text"
                    className="h-10 w-full rounded-full border border-transparent bg-[#f2eff7] px-3.5 text-sm text-[#1b112f] outline-none transition focus:border-[#b69dde] focus:bg-white lg:h-11 lg:rounded-2xl lg:px-4"
                  />
                </div>

                <div>
                  <label
                    htmlFor="username"
                    className="mb-1.5 block text-[12px] font-semibold tracking-[-0.01em] text-[#1b112f] sm:text-sm lg:mb-2 lg:text-[15px]"
                  >
                    Username
                  </label>
                  <input
                    id="username"
                    type="text"
                    className="h-10 w-full rounded-full border border-transparent bg-[#f2eff7] px-3.5 text-sm text-[#1b112f] outline-none transition focus:border-[#b69dde] focus:bg-white lg:h-11 lg:rounded-2xl lg:px-4"
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="mb-1.5 block text-[12px] font-semibold tracking-[-0.01em] text-[#1b112f] sm:text-sm lg:mb-2 lg:text-[15px]"
                  >
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    className="h-10 w-full rounded-full border border-transparent bg-[#f2eff7] px-3.5 text-sm text-[#1b112f] outline-none transition focus:border-[#b69dde] focus:bg-white lg:h-11 lg:rounded-2xl lg:px-4"
                  />
                </div>

                <label className="mt-1 flex items-center gap-2 text-[10px] font-medium text-[#3f3450]/85 sm:gap-2.5 sm:text-[12px] lg:mt-2 lg:text-[13px]">
                  <input
                    type="checkbox"
                    className="h-3.5 w-3.5 rounded-[4px] border-[#d7d1e1] text-[#2c0f68] focus:ring-[#8f72cf] sm:h-4 sm:w-4"
                  />
                  <span>I agree to all terms and Privacy Policy</span>
                </label>

                <button
                  type="button"
                  className="mt-1 h-11 w-full rounded-full bg-[#220055] text-base font-semibold tracking-[-0.02em] text-white shadow-[0_8px_16px_rgba(34,0,85,0.2)] transition hover:bg-[#1c0049] sm:h-12 sm:text-lg lg:mt-2"
                >
                  Sign up
                </button>
              </form>

              <p className="mt-3 text-center text-[11px] font-medium text-[#4c415b] sm:text-[12px] lg:mt-4 lg:text-[13px]">
                Aleady have an account?{" "}
                <a href="#" className="font-semibold text-[#120a22]">
                  Log in
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
