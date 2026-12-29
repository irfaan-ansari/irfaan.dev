import { buttonVariants } from "@/components/ui/button"
import { useScrolled } from "@/hooks/use-scrolled"
import { DesktopNavigation } from "@/components/navigation/desktop-navigation"
import { MobileNavigation } from "@/components/navigation/mobile-navigation"
import { Link } from "@tanstack/react-router"
import { cn } from "@/lib/utils"
import { AppearanceControls } from "@/components/appearance-controls"
import { Logo } from "@/components/shared/logo"
import { Icon } from "@/components/shared/icon"

export function SiteHeader() {
  const scrolled = useScrolled()
  return (
    <header
      className={cn(
        "sticky top-0 z-40 mx-0.5 mb-10 flex items-center justify-between gap-2 border-b bg-background/90 py-3 pr-3 pl-4 backdrop-blur-xl transition-[margin,box-shadow] duration-300 ease-out motion-reduce:transition-none sm:mb-14 sm:px-5 lg:top-3 lg:mb-20 lg:gap-3 lg:rounded-xl lg:border lg:border-border/60 lg:px-4 lg:shadow-sm",
        scrolled ? "lg:mx-16 lg:shadow-md" : "lg:mx-5"
      )}
    >
      <div className="lg:flex-[1_1_0]">
        <Link
          to="/"
          aria-label="Irfaan home"
          className="flex shrink-0 items-center gap-1 text-base font-semibold tracking-tight"
        >
          <Logo className="-ml-1 size-7 lg:ml-0 lg:size-8" />
          <span>Irfaan</span>
        </Link>
      </div>
      <DesktopNavigation />
      <div className="flex items-center justify-end gap-3 lg:flex-[1_0_0]">
        <AppearanceControls />
        <Link
          to="/contact"
          className={buttonVariants({
            size: "sm",
            className: "hidden px-3 lg:inline-flex",
          })}
        >
          Let’s talk <Icon name="arrow" className="size-3.5" />
        </Link>
        <Link
          to="/contact"
          className="inline-flex min-h-11 items-center gap-1 text-sm font-medium tracking-tight hover:text-primary-text lg:hidden"
        >
          Let’s talk <Icon name="arrow" className="size-4" />
        </Link>
        <MobileNavigation />
      </div>
    </header>
  )
}
