import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

// shadcn's class helper, used by any shadcn component you add later
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
