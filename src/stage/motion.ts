import { flushSync } from 'react-dom'

type ScopedTransition = { ready: Promise<void> }
type TransitionScope = Element & { startViewTransition?: (update: () => void) => ScopedTransition }

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function morph(scope: TransitionScope | null, update: () => void) {
  if (!scope?.startViewTransition || prefersReducedMotion()) {
    update()
    return
  }
  scope.startViewTransition(() => flushSync(update)).ready.catch(() => {})
}
