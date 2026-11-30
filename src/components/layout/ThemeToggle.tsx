import { Moon, Sun } from 'lucide-react'
import { toggleTheme, useTheme } from '@/lib/prefs'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

/** Icon button for the header. */
export function ThemeIconToggle() {
  const theme = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon-sm" onClick={toggleTheme} aria-label={`Switch to ${next} theme`}>
          {theme === 'dark' ? <Sun /> : <Moon />}
        </Button>
      </TooltipTrigger>
      <TooltipContent>theme: {next} (t)</TooltipContent>
    </Tooltip>
  )
}

/** Text toggle for the footer: THEME: LIGHT / DARK. */
export function ThemeTextToggle() {
  const theme = useTheme()
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Theme: ${theme}. Switch to ${theme === 'dark' ? 'light' : 'dark'}`}
      className="hover:text-accent"
    >
      THEME: {theme.toUpperCase()}
    </button>
  )
}
