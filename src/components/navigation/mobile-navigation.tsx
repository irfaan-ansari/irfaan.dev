import { Link } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { AppearanceSettings } from "@/components/appearance-controls"
import { Icon } from "@/components/shared/icon"
import { AccentUnderline } from "@/components/shared/accent-underline"
import { Logo } from "@/components/shared/logo"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { NAVIGATION_ITEMS } from "@/content/navigation"
import { useActiveNavigation } from "@/hooks/use-active-navigation"
import { useMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"

export function MobileNavigation() {
  const [open, setOpen] = useState(false)
  const activeNavigation = useActiveNavigation()
  const isMobile = useMobile(1024)

  useEffect(() => {
    if (!isMobile) setOpen(false)
  }, [isMobile])

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" />}
        aria-label="Open navigation"
        className="size-11 rounded-full bg-muted lg:hidden"
      >
        <Icon name="menu" className="size-5" />
      </SheetTrigger>
      <SheetContent
        showCloseButton={false}
        className="gap-0 bg-background data-[side=right]:h-dvh data-[side=right]:w-full data-[side=right]:border-0 motion-reduce:transition-none data-[side=right]:sm:max-w-none"
      >
        <div className="mx-auto h-full w-full max-w-4xl px-4 sm:px-8">
          <div className="flex h-full flex-col border-x-2 border-dashed border-border-strong">
            <div className="shrink-0 border-b pt-[env(safe-area-inset-top)]">
              <div className="flex items-center justify-between py-3 pr-3 pl-4 sm:px-5">
                <SheetTitle className="flex items-center gap-1 text-base font-semibold tracking-tight">
                  <Logo className="-ml-1 size-7" /> Irfaan
                  <span className="sr-only"> navigation and appearance</span>
                </SheetTitle>
                <SheetClose
                  render={<Button size="icon" variant="ghost" />}
                  className="size-11 rounded-full bg-muted"
                  aria-label="Close navigation"
                >
                  <Icon name="close" className="size-5" />
                </SheetClose>
              </div>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <div className="mx-auto max-w-lg py-4">
                <nav
                  aria-label="Mobile navigation"
                  className="grid gap-1 px-4 sm:px-5"
                >
                  {NAVIGATION_ITEMS.map((item) => {
                    const active = activeNavigation === item.id
                    return (
                      <Link
                        key={item.id}
                        to={item.to}
                        hash={"hash" in item ? item.hash : undefined}
                        onClick={() => setOpen(false)}
                        activeOptions={{
                          exact: true,
                          includeHash: item.to === "/",
                        }}
                        className={cn(
                          "flex min-h-12 items-center justify-between text-xl font-semibold tracking-tight transition-colors hover:text-primary-text",
                          active && "text-primary-text"
                        )}
                      >
                        <span className="relative pb-1">
                          {item.label}
                          {active && (
                            <AccentUnderline animated className="h-2" />
                          )}
                        </span>
                        {!active && (
                          <Icon
                            name="right"
                            className="size-5 text-muted-foreground"
                          />
                        )}
                      </Link>
                    )
                  })}
                </nav>
                <section
                  aria-label="Appearance"
                  className="mt-4 border-t px-4 pt-5 sm:px-5"
                >
                  <h2 className="mb-4 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    Appearance
                  </h2>
                  <AppearanceSettings />
                </section>
              </div>
            </div>
            <div className="shrink-0 border-t px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-5">
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className={buttonVariants({
                  className: "mx-auto flex min-h-12 w-full max-w-md",
                })}
              >
                Let’s talk <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
