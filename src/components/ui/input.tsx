import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ElementRef,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react'
import * as LabelPrimitive from '@radix-ui/react-label'
import { cn } from '@/lib/utils'

const fieldBase =
  'w-full rounded-xl border border-input bg-card px-4 text-base sm:text-[0.95rem] text-heading placeholder:text-subtle transition-colors duration-300 focus-visible:border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:border-danger disabled:cursor-not-allowed disabled:opacity-60'

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type = 'text', ...props }, ref) => (
    <input ref={ref} type={type} className={cn(fieldBase, 'h-12', className)} {...props} />
  ),
)
Input.displayName = 'Input'

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea ref={ref} className={cn(fieldBase, 'min-h-[140px] resize-y py-3', className)} {...props} />
  ),
)
Textarea.displayName = 'Textarea'

export const Label = forwardRef<
  ElementRef<typeof LabelPrimitive.Root>,
  ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root ref={ref} className={cn('text-sm font-medium text-heading', className)} {...props} />
))
Label.displayName = 'Label'
