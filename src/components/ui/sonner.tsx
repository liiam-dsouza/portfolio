import { Toaster as Sonner, type ToasterProps } from 'sonner'
import { useTheme } from '@/lib/prefs'

function Toaster(props: ToasterProps) {
  const theme = useTheme()
  return (
    <Sonner
      theme={theme}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            '!rounded-none !border-2 !border-border-strong !bg-bg !text-ink !font-mono !text-xs !uppercase !shadow-hard',
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
