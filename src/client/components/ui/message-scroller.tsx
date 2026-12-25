'use client';

import * as React from 'react';
import { ArrowDownIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export const MessageScrollerContext = React.createContext<{
  scrollToBottom?: () => void;
}>({});

function MessageScrollerProvider({ children, ...props }: React.ComponentProps<'div'>) {
  return <div {...props}>{children}</div>;
}

function MessageScroller({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="message-scroller"
      className={cn(
        'group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden',
        className,
      )}
      {...props}
    />
  );
}

function MessageScrollerViewport({ className, children, ...props }: React.ComponentProps<'div'>) {
  const viewportRef = React.useRef<HTMLDivElement>(null);

  return (
    <div
      ref={viewportRef}
      data-slot="message-scroller-viewport"
      className={cn(
        'size-full min-h-0 min-w-0 overflow-y-auto overscroll-contain contain-content',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function MessageScrollerContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="message-scroller-content"
      className={cn('flex h-max min-h-full flex-col gap-8', className)}
      {...props}
    />
  );
}

function MessageScrollerItem({ className, scrollAnchor = false, ...props }: React.ComponentProps<'div'> & { scrollAnchor?: boolean }) {
  return (
    <div
      data-slot="message-scroller-item"
      className={cn(
        'min-w-0 shrink-0 [contain-intrinsic-size:auto_10rem] [content-visibility:auto]',
        className,
      )}
      {...props}
    />
  );
}

function MessageScrollerButton({
  direction = 'end',
  className,
  children,
  variant = 'secondary',
  size = 'icon',
  ...props
}: React.ComponentProps<typeof Button> & { direction?: 'start' | 'end'; render?: React.ReactNode }) {
  return (
    <Button
      data-slot="message-scroller-button"
      variant={variant}
      size={size}
      className={cn(
        'absolute inset-s-1/2 -translate-x-1/2 border-border bg-background text-foreground transition-all duration-200 hover:bg-muted',
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <ArrowDownIcon />
          <span className="sr-only">
            {direction === 'end' ? 'Scroll to end' : 'Scroll to start'}
          </span>
        </>
      )}
    </Button>
  );
}

export function useMessageScroller() {
  return { scrollToBottom: () => {} };
}

export function useMessageScrollerScrollable() {
  return { isScrollable: false };
}

export function useMessageScrollerVisibility() {
  return { isVisible: false };
}

export {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
};
