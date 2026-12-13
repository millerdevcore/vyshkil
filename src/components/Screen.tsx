import type { ReactNode } from 'react';

export function Screen({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return <main className={wide ? 'screen screen--wide' : 'screen'}>{children}</main>;
}
