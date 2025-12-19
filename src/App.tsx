
function App() {
  return (
    <div>
      <header className="relative sticky top-0 z-50 py-2 backdrop-blur">
        <div className="flex justify-between items-center container">
          <a
            title="brand-logo"
            className="relative mr-6 flex items-center space-x-2 pl-3"
            href="/"
          >
            <h1 className="text-3xl font-bold">
              VisionStock
            </h1>
          </a>
          <div className="hidden lg:block">
            <div className="flex items-center ">
              <nav className="mr-10">
                <nav
                  aria-label="Main"
                  data-orientation="horizontal"
                  dir="ltr"
                  className="relative z-10 flex max-w-max flex-1 items-center justify-center"
                >
                  <div style={{ position: "relative" }}>
                    <ul
                      data-orientation="horizontal"
                      className="group flex flex-1 list-none items-center justify-center space-x-1"
                      dir="ltr"
                    >
                      <li>
                        <button
                          id="radix-«r7»-trigger-radix-«r8»"
                          data-state="closed"
                          aria-expanded="false"
                          aria-controls="radix-«r7»-content-radix-«r8»"
                          className="group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-primary/10 hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-primary/10 data-[state=open]:bg-primary/10 group"
                          data-radix-collection-item=""
                        >
                          Solutions{" "}
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={24}
                            height={24}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-chevron-down relative top-[1px] ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180"
                            aria-hidden="true"
                          >
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </button>
                      </li>
                      <li>
                        <a
                          className="group inline-flex h-10 w-max items-center justify-center rounded-md  px-4 py-2 text-sm font-medium transition-colors hover:bg-primary/10 hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-primary/10 data-[state=open]:bg-primary/10"
                          href="#"
                          data-radix-collection-item=""
                        >
                          Blog
                        </a>
                      </li>
                      <li>
                        <a
                          className="group inline-flex h-10 w-max items-center justify-center rounded-md  px-4 py-2 text-sm font-medium transition-colors hover:bg-primary/10 hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-primary/10 data-[state=open]:bg-primary/10"
                          href="#"
                          data-radix-collection-item=""
                        >
                          Contact Us
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="absolute left-0 top-full flex justify-center" />
                </nav>
              </nav>
            </div>
          </div>
          <div className="mt-2 cursor-pointer block lg:hidden">
            <button
              type="button"
              aria-haspopup="dialog"
              aria-expanded="false"
              aria-controls="radix-«rb»"
              data-state="closed"
            >
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth={0}
                viewBox="0 0 512 512"
                className="text-2xl"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M64 384h384v-42.67H64zm0-106.67h384v-42.66H64zM64 128v42.67h384V128z" />
              </svg>
            </button>
          </div>
        </div>
        <hr className="absolute w-full bottom-0 transition-opacity duration-300 ease-in-out opacity-0" />
      </header>
      <div className="min-h-screen">
        <div className="bg-primary/10 border-b mb-2">
          <div className="container mx-auto px-4 py-3">
            {/* <div className="flex items-center justify-center gap-2 text-sm">
              <a
                className="flex sm:hidden items-center gap-2 text-primary hover:underline font-medium"
                href="#"
              >
                <span>🎉 VisionStock AI raises $1.2M</span>
                <span className="text-xs">→</span>
              </a>
              <div className="hidden sm:flex items-center justify-center gap-2">
                <span className="font-semibold">🎉 Breaking News:</span>
                <span>
                  VisionStock AI raises $1.2M from Abstraction Capital, Flyover Capital,
                  Redbud VC, and KCRise Fund
                </span>
                <a
                  className="text-primary hover:underline font-medium"
                  href="#"
                >
                  Read more →
                </a>
              </div>
            </div> */}
          </div>
        </div>
        <main className="container mx-auto px-4 py-8">
          <div
            className="text-center mb-12 relative"
            style={{ opacity: 1, transform: "none" }}
          >
            <div className="absolute inset-0 -mx-4 -my-8 overflow-hidden rounded-2xl">
              <img
                alt="Drone scanning feed stockpile inventory"
                decoding="async"
                data-nimg="fill"
                className="object-cover transition-opacity duration-1000 opacity-100"
                sizes="100vw"
                // srcSet="https://VisionStockai.com/_next/image?url=%2Ffarm_volume_static.jpg&w=640&q=75 640w, /_next/image?url=%2Ffarm_volume_static.jpg&w=750&q=75 750w, /_next/image?url=%2Ffarm_volume_static.jpg&w=828&q=75 828w, /_next/image?url=%2Ffarm_volume_static.jpg&w=1080&q=75 1080w, /_next/image?url=%2Ffarm_volume_static.jpg&w=1200&q=75 1200w, /_next/image?url=%2Ffarm_volume_static.jpg&w=1920&q=75 1920w, /_next/image?url=%2Ffarm_volume_static.jpg&w=2048&q=75 2048w, /_next/image?url=%2Ffarm_volume_static.jpg&w=3840&q=75 3840w"
                src="https://dscribeai.com/_next/image?url=%2Ffarm_volume_static.jpg&w=3840&q=75"
                style={{
                  position: "absolute",
                  height: "100%",
                  width: "100%",
                  inset: 0,
                  color: "transparent"
                }}
              />
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[0.5px]" />
            </div>
            <div className="relative z-10 pt-20 pb-12">
              <div
                className="flex items-center justify-center mb-12"
                style={{ opacity: 1, transform: "none" }}
              >
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                  href="https://www.ycombinator.com/companies/VisionStock-ai"
                >
                  <span className="text-sm text-white/80">Backed By</span>
                  <img
                    alt="Y Combinator Logo"
                    loading="lazy"
                    width={30}
                    height={30}
                    decoding="async"
                    data-nimg={1}
                    className="object-contain"
                    // srcSet="https://VisionStockai.com/_next/image?url=%2Fyc.png&w=32&q=75 1x, /_next/image?url=%2Fyc.png&w=64&q=75 2x"
                    src="https://dscribeai.com/_next/image?url=%2Fyc.png&w=64&q=75"
                    style={{ color: "transparent" }}
                  />
                  <span className="text-sm text-white/80">Combinator</span>
                </a>
              </div>
              <h1
                className="text-4xl md:text-6xl font-bold mt-18 text-white"
                style={{ opacity: 1, transform: "none" }}
              >
                Track Bulk Inventory with 3D Vision AI
              </h1>
              <div
                className="text-xl text-white/90 mb-8 max-w-3xl mx-auto mt-12"
                style={{ opacity: 1, transform: "none" }}
              >
                <p className="font-bold text-white">
                  Real visibility. Precise measurement. Confident decisions.
                </p>
                <p className="mt-4">
                  VisionStock AI uses 3D vision to precisely track your bulk inventory and
                  operations - so you can operate with clarity and confidence.
                </p>
              </div>
            </div>
          </div>
        </main>
        <div
          className="bg-neutral-100 py-8"
          style={{ opacity: 1 }}
        >
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2
                className="text-3xl font-bold text-center mb-12"
                style={{ opacity: 1, transform: "none" }}
              >
                <span className="text-primary">Your industry is moving fast.</span>{" "}
                See how they're using VisionStock AI.
              </h2>
              <div className="grid md:grid-cols-3 gap-6" style={{ opacity: 1 }}>
                <div style={{ opacity: 1, transform: "none" }}>
                  <a href="#">
                    <div className="rounded-lg border text-card-foreground bg-white border-none shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer h-full">
                      <div className="p-6">
                        <div className="flex flex-col items-start gap-4">
                          <div className="relative w-full h-40 mb-2 rounded-lg overflow-hidden">
                            <video
                              src="https://dscribeai.com/farm_volume.mp4"
                              className="w-full h-full object-cover"
                              autoPlay
                              loop
                              playsInline
                              muted
                            />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold mb-2">
                              Feed Stockpiles
                            </h3>
                            <p className="text-muted-foreground">
                              Get accurate measurements of your stockpile inventory,
                              real-time tracking of deliveries and consumption, and
                              reliable usage forecasts to plan and optimize logistics.
                            </p>
                          </div>
                          <div className="text-primary flex items-center gap-2 mt-2 text-sm font-medium">
                            Learn more
                            <svg
                              width={16}
                              height={16}
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M6.5 3.5L11 8L6.5 12.5"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
                <div style={{ opacity: 1, transform: "none" }}>
                  <a href="#">
                    <div className="rounded-lg border text-card-foreground bg-white  border-none shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer h-full">
                      <div className="p-6">
                        <div className="flex flex-col items-start gap-4">
                          <div className="relative w-full h-40 mb-2 rounded-lg overflow-hidden">
                            <video
                              src="https://dscribeai.com/drone_scene_2_optimized.mp4"
                              className="w-full h-full object-cover"
                              autoPlay
                              loop
                              playsInline
                              muted
                            />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold mb-2">
                              Mining &amp; Quarries
                            </h3>
                            <p className="text-muted-foreground">
                              Use drone-based 3D scanning to automate highly accurate
                              stockpile volume measurements, so you can precisely
                              track the capital value of your inventory.
                            </p>
                          </div>
                          <div className="text-primary flex items-center gap-2 mt-2 text-sm font-medium">
                            Learn more
                            <svg
                              width={16}
                              height={16}
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M6.5 3.5L11 8L6.5 12.5"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
                <div style={{ opacity: 1, transform: "none" }}>
                  <a href="/#">
                    <div className="rounded-lg border text-card-foreground bg-white  border-none shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer h-full bg-gradient-to-br from-primary/5 to-primary/10">
                      <div className="p-6">
                        <div className="flex flex-col items-start gap-4">
                          <div className="relative w-full h-40 mb-2 rounded-lg overflow-hidden bg-gradient-to-br from-primary/5 via-purple-500/5 to-primary/10">
                            <div className="absolute inset-0">
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="relative mt-8">
                                  <div className="absolute bottom-0 -left-2 w-20 h-7 bg-gradient-to-br from-purple-400/20 to-primary/25 rounded blur-lg transform skew-x-12" />
                                  <div className="absolute bottom-0 right-0 w-18 h-6 bg-gradient-to-bl from-primary/20 to-purple-500/25 rounded blur-lg transform -skew-x-6" />
                                  <div className="absolute bottom-6 -left-1 w-18 h-6 bg-gradient-to-br from-purple-500/25 to-primary/30 rounded blur-md transform skew-x-6" />
                                  <div className="absolute bottom-7 right-1 w-16 h-5 bg-gradient-to-bl from-primary/25 to-purple-400/30 rounded blur-md transform -skew-x-12" />
                                  <div className="absolute bottom-12 left-0 w-16 h-5 bg-gradient-to-br from-primary/30 to-purple-600/35 rounded blur-sm transform skew-x-3" />
                                  <div className="absolute bottom-13 right-2 w-14 h-5 bg-gradient-to-bl from-purple-500/30 to-primary/35 rounded blur-sm transform -skew-x-6" />
                                  <div className="absolute -bottom-2 -inset-x-4 h-4 bg-gradient-to-t from-purple-900/10 to-transparent blur-xl" />
                                </div>
                              </div>
                              <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent animate-scan-vertical" />
                              <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-scan-vertical blur-2xl" />
                            </div>
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold mb-2">
                              Custom Solutions
                            </h3>
                            <p className="text-muted-foreground">
                              Don't see your industry? Let's discuss how we can tailor
                              our technology to your specific needs and create a
                              custom monitoring solution.
                            </p>
                          </div>
                          <div className="text-primary flex items-center gap-2 mt-2 text-sm font-medium">
                            Schedule a Demo
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width={24}
                              height={24}
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="lucide lucide-arrow-right h-4 w-4"
                            >
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default App