import { PRIMARY_COLORS, THEME_OPTIONS } from "@/lib/theme"
import { useTheme } from "@/hooks/use-theme"
import { Logo } from "@/components/shared/logo"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogHeader,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/shared/icon"

export function AppearanceControls() {
  return (
    <Dialog>
      <DialogTrigger
        render={<Button variant="ghost" size="icon" />}
        aria-label="Appearance settings"
        title="Appearance settings"
        className="relative hidden size-11 rounded-lg border-0 bg-transparent text-muted-foreground shadow-none lg:inline-flex lg:size-9"
      >
        <Icon name="sliders" className="size-5 lg:size-4" />
        <span
          aria-hidden="true"
          className="absolute right-2 bottom-2 size-1.5 rounded-full bg-primary lg:right-1 lg:bottom-1"
        />
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-xl bg-background px-4 py-0 shadow-lg motion-reduce:animate-none"
      >
        <div className="min-w-0">
          <DialogHeader className="flex-row items-center justify-between gap-3 border-b px-5 py-4">
            <div className="grid gap-1">
              <DialogTitle className="text-lg font-semibold tracking-tight">
                Appearance
              </DialogTitle>
              <DialogDescription className="text-xs">
                Changes are saved on this device.
              </DialogDescription>
            </div>
            <DialogClose
              render={<Button variant="ghost" size="icon" />}
              aria-label="Close appearance settings"
              className="rounded-full bg-muted"
            >
              <Icon name="close" className="size-5" />
            </DialogClose>
          </DialogHeader>
          <div className="p-5">
            <AppearanceSettings />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function AppearanceSettings() {
  const { theme, primaryColor, setPrimaryColor, setTheme } = useTheme()
  return (
    <div className="grid min-w-0 gap-5">
      <fieldset className="min-w-0">
        <legend className="mb-3 font-medium">Theme</legend>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {THEME_OPTIONS.map(({ value, label, icon }) => (
            <button
              type="button"
              key={value}
              aria-pressed={theme === value}
              onClick={() => setTheme(value)}
              className="group grid min-w-0 cursor-pointer gap-2 rounded-lg text-muted-foreground outline-offset-4 hover:text-foreground focus-visible:outline-2 aria-pressed:text-foreground"
            >
              <span
                aria-hidden="true"
                className="relative block aspect-[3/2] overflow-hidden rounded-lg ring-1 ring-foreground/15 transition-shadow group-hover:ring-foreground/40 group-aria-pressed:ring-2 group-aria-pressed:ring-primary group-aria-pressed:ring-offset-2 group-aria-pressed:ring-offset-background"
              >
                {value !== "dark" && <ThemePreview />}
                {value !== "light" && (
                  <ThemePreview dark split={value === "system"} />
                )}
              </span>
              <span className="flex items-center justify-center gap-1.5 text-xs font-medium">
                <Icon name={icon} className="size-3.5" />
                {label}
              </span>
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="min-w-0 border-t pt-5">
        <legend className="float-left mb-3 flex w-full items-center justify-between font-medium">
          Accent color
          <span className="text-xs font-normal text-muted-foreground">
            {
              PRIMARY_COLORS.find((color) => color.value === primaryColor)
                ?.label
            }
          </span>
        </legend>
        <div className="clear-both grid grid-cols-5 gap-y-2">
          {PRIMARY_COLORS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              title={label}
              aria-label={label}
              aria-pressed={primaryColor === value}
              onClick={() => setPrimaryColor(value)}
              className="group grid h-12 cursor-pointer place-items-center rounded-lg focus-visible:outline-2"
            >
              <span
                aria-hidden="true"
                data-swatch={value}
                className="grid size-8 place-items-center rounded-full bg-primary bg-linear-to-b from-white/15 to-transparent shadow-sm inset-ring ring-primary inset-ring-black/10 ring-offset-3 ring-offset-background transition group-aria-pressed:ring-2 motion-safe:group-hover:scale-110 motion-safe:group-active:scale-95"
              >
                {primaryColor === value && (
                  <Icon
                    name="check"
                    className="size-5 text-primary-foreground"
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  )
}

function ThemePreview({
  dark = false,
  split = false,
}: {
  dark?: boolean
  split?: boolean
}) {
  const { primaryColor } = useTheme()
  return (
    <span
      className={cn(
        "absolute inset-0 pt-[10%] pl-[10%]",
        dark ? "bg-neutral-800 text-white" : "bg-neutral-100 text-neutral-950",
        split && "[clip-path:inset(0_0_0_50%)]"
      )}
    >
      <span
        className={cn(
          "block h-full rounded-tl-md border-t border-l border-current/10 px-[9%] shadow-md",
          dark ? "bg-neutral-950" : "bg-white"
        )}
      >
        <span className="flex h-1/3 items-center gap-1">
          <Logo className="-ml-1 size-3 text-current sm:size-4" />
          <span className="ml-auto h-0.5 w-1/5 rounded-full bg-current/20" />
          <span className="h-0.5 w-1/5 rounded-full bg-current/20" />
        </span>
        <span className="mt-[6%] block h-[9%] w-3/5 rounded-full bg-current" />
        <span className="mt-[6%] block h-[5%] rounded-full bg-current/25" />
        <span
          className={cn(
            "mt-[8%] block h-[15%] w-2/5 rounded-sm",
            primaryColor === "neutral" ? "bg-current" : "bg-primary"
          )}
        />
      </span>
    </span>
  )
}
