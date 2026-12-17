import * as React from 'react';
import { cn } from '@/lib/utils';

export function MessageScrollerProvider({ children, ...props }: any) {
  return <div className="size-full overflow-hidden flex flex-col" {...props}>{children}</div>;
}

export function MessageScroller({ className, children, ...props }: any) {
  return (
    <div className={cn('relative flex size-full min-h-0 flex-col overflow-hidden', className)} {...props}>
      {children}
    </div>
  );
}

export function MessageScrollerViewport({ className, children, ...props }: any) {
  return (
    <div className={cn('size-full overflow-y-auto space-y-3 p-4', className)} {...props}>
      {children}
    </div>
  );
}

export function MessageScrollerContent({ className, children, ...props }: any) {
  return <div className={cn('flex flex-col space-y-2', className)} {...props}>{children}</div>;
}

export function MessageScrollerItem({ className, children, ...props }: any) {
  return <div className={cn('flex flex-col', className)} {...props}>{children}</div>;
}

export function MessageScrollerButton({ className, children, ...props }: any) {
  return (
    <button className={cn('px-3 py-1 bg-slate-800 text-xs rounded-full border border-slate-700 text-slate-300', className)} {...props}>
      {children || 'Scroll to bottom'}
    </button>
  );
}

export function useMessageScroller() {
  return { scrollToBottom: () => {}, scrollToEnd: () => {} };
}
export function useMessageScrollerScrollable() {
  return { isScrollable: false };
}
export function useMessageScrollerVisibility() {
  return { isAtBottom: true };
}
