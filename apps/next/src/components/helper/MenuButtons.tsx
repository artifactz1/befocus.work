import { Button, type ButtonProps } from '@repo/ui/button'
import { cn } from '@repo/ui/lib/utils'
import { forwardRef } from 'react'

type MenuButtonProps = Omit<ButtonProps, 'variant'> & {
  children: React.ReactNode
  appearance?: 'bare' | 'outline'
}

// forwardRef: Radix triggers (asChild) and the hold tray need the DOM node.
const MenuButton = forwardRef<HTMLButtonElement, MenuButtonProps>(function MenuButton(
  { children, className, appearance = 'bare', ...props },
  ref,
) {
  return (
    // The footer row holds 10 of these plus 10vw of padding: 8.6vw keeps it inside the viewport
    // from 1024px up (fixed 6rem/8rem widths overflowed at 1024 and 1280-1400px).
    <Button
      ref={ref}
      variant={appearance === 'outline' ? 'outline' : 'ghost'}
      className={cn(
        'md:w-16 lg:h-12 lg:w-[min(6rem,8.6vw)] xl:w-[min(8rem,8.6vw)]',
        appearance === 'bare' &&
          'min-h-11 min-w-11 text-muted-foreground hover:bg-foreground/[0.07] hover:text-foreground',
        className,
      )}
      {...props}
    >
      {children}
    </Button>
  )
})

export default MenuButton
