import { motion } from 'motion/react'
import { DottedGlowBackground } from '../components/ui/DottedGlowBackground'
import { LayoutTextFlip } from '../components/ui/LayoutTextFlip'
import FreshFlowLogo from '../components/ui/FreshFlowLogo'
import { HoverBorderGradient } from '../components/ui/HoverBorderGradient'
import { Link } from 'react-router'
import { MobileNav, MobileNavHeader, MobileNavMenu, MobileNavToggle, Navbar, NavbarButton, NavbarLogo, NavBody } from '../components/layout/Navbar'
import { useState } from 'react'
import { ModeToggle } from '../components/ui/ModeToggle'

function Home() {



  // useEffect(() => {
  //   const data = axiosAPI.post("user/login", { userName: "aniket", password: "12345" });
  //   console.log(data);

  // }, [])

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);


  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white dark:bg-black font-sans">

      <DottedGlowBackground
        className="absolute inset-0 pointer-events-none z-0"
        opacity={0.5}
        gap={15}
        radius={1.6}
        colorLightVar="--color-neutral-300"
        glowColorLightVar="--color-neutral-400"
        colorDarkVar="--color-neutral-800"
        glowColorDarkVar="--color-sky-800"
        backgroundOpacity={0}
        speedMin={0.1}
        speedMax={1.9}
        speedScale={0.1}
      />

      <div className="relative w-full mt-1">

        <Navbar>
          <NavBody>
            <NavbarLogo />
            <motion.div
              onMouseLeave={() => setHovered(null)}
              className="absolute inset-0 hidden flex-1 flex-row items-center justify-center space-x-2 text-sm font-medium text-zinc-600 transition duration-200 hover:text-zinc-800 lg:flex lg:space-x-2"
            >
              <a
                onMouseEnter={() => setHovered("home")}
                className="relative px-4 py-2 text-neutral-600 dark:text-neutral-300"
                href="#features"
              >
                {hovered === "home" && (
                  <motion.div
                    layoutId="hovered"
                    className="absolute inset-0 h-full w-full rounded-full bg-gray-100 dark:bg-neutral-800"
                  />
                )}
                <span className="relative z-20">Home</span>
              </a>
              <a
                onMouseEnter={() => setHovered("pricing")}
                className="relative px-4 py-2 text-neutral-600 dark:text-neutral-300"
                href="#pricing"
              >
                {hovered === "pricing" && (
                  <motion.div
                    layoutId="hovered"
                    className="absolute inset-0 h-full w-full rounded-full bg-gray-100 dark:bg-neutral-800"
                  />
                )}
                <span className="relative z-20">Pricing</span>
              </a>
              <Link
                to="/add-product"
                onMouseEnter={() => setHovered("addProduct")}
                className="relative px-4 py-2 text-neutral-600 dark:text-neutral-300"
              >
                {hovered === "addProduct" && (
                  <motion.div
                    layoutId="hovered"
                    className="absolute inset-0 h-full w-full rounded-full bg-gray-100 dark:bg-neutral-800"
                  />
                )}
                <span className="relative z-20">Add Product</span>
              </Link>
            </motion.div>
            <div className="flex items-center gap-4">
              <NavbarButton variant="secondary" as={Link} to="/login">Login</NavbarButton>
              <NavbarButton variant="secondary">        <ModeToggle /></NavbarButton>
            </div>
          </NavBody>

          <MobileNav>
            <MobileNavHeader>
              <NavbarLogo />
              <MobileNavToggle
                isOpen={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              />
            </MobileNavHeader>

            <MobileNavMenu
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            >
              <a
                href="#features"
                onClick={() => setIsMobileMenuOpen(false)}
                className="relative text-neutral-600 dark:text-neutral-300"
              >
                <span className="block">Home</span>
              </a>
              <a
                href="#pricing"
                onClick={() => setIsMobileMenuOpen(false)}
                className="relative text-neutral-600 dark:text-neutral-300"
              >
                <span className="block">Pricing</span>
              </a>
              <Link
                to="/add-product"
                onClick={() => setIsMobileMenuOpen(false)}
                className="relative text-neutral-600 dark:text-neutral-300"
              >
                <span className="block">Add Product</span>
              </Link>
              <div className="flex w-full flex-col gap-4">
                <Link to="/login" className="w-full block">
                  <NavbarButton
                    onClick={() => setIsMobileMenuOpen(false)}
                    variant="secondary"
                    className="w-full"
                  >
                    Login
                  </NavbarButton>
                </Link>
                <NavbarButton
                  onClick={() => setIsMobileMenuOpen(false)}
                  variant="secondary"
                  className="w-full"
                >
                  Book a call
                </NavbarButton>
              </div>
            </MobileNavMenu>
          </MobileNav>
        </Navbar>

      </div>

      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-3xl px-4">





        <div className="w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center">
          <FreshFlowLogo />
        </div>

        <motion.div className="flex flex-col items-center justify-center -mt-4 sm:-mt-6 text-black dark:text-white text-2xl sm:text-3xl font-bold">
          <LayoutTextFlip text="" words={["FreshFlow"]} />
        </motion.div>

        <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 tracking-wide uppercase">
          Smart Perishables & Loss Tracker
        </p>

        <div className="w-full max-w-md mt-10">
          <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden shadow-[0_0_10px_rgba(34,197,94,0.1)]">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "65%" }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="h-full bg-green-500 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.8)]"
            />
          </div>
          {/* Status Text */}
          <p className="mt-3 text-center text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
            Analyzing Batch Expiry Risks...
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 sm:gap-6 mt-6 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
          <span className="flex items-center gap-1.5">
            <CheckIcon /> Database: Stable
          </span>
          <span className="flex items-center gap-1.5">
            <CheckIcon /> Records: Synced
          </span>
          <span className="flex items-center gap-1.5">
            <CheckIcon /> Intelligence: Ready
          </span>
        </div>

        <div className="mt-10">
          <HoverBorderGradient
            containerClassName="rounded-full"
            as="button"
            className="relative bg-black dark:bg-black text-white px-8 py-3 text-sm sm:text-base font-semibold transition-all duration-300 hover:shadow-[0_0_25px_rgba(34,197,94,0.4)] hover:bg-gradient-to-r hover:from-green-600 hover:to-emerald-500"
          >
            <span>Start Tracking</span>
          </HoverBorderGradient>
        </div>

      </div>

      <div className="absolute bottom-6 text-[10px] sm:text-xs font-semibold text-neutral-400 dark:text-neutral-600 tracking-[0.2em] z-10">
        SECURE • ENCRYPTED • REAL-TIME
      </div>


    </div>

  )
}

const CheckIcon = () => (
  <svg className="w-4 h-4 text-green-500 drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
)

export default Home