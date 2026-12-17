'use client';

import { type ComponentProps, useEffect, useRef, useState } from 'react';
import type { AgentState, ReceivedMessage } from '@livekit/components-react';
import { Bubble, BubbleContent } from '@/components/ui/bubble';
import { Message, MessageContent } from '@/components/ui/message';
import { Marker, MarkerContent, MarkerIcon } from '@/components/ui/marker';
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
} from '@/components/ui/message-scroller';
import { AgentChatIndicator } from '@/components/agents-ui/agent-chat-indicator';

/**
 * Props for the AgentChatTranscript component.
 */
export interface AgentChatTranscriptProps extends ComponentProps<'div'> {
  autoScroll?: boolean;
  scrollAnchor?: boolean | 'user' | 'other' | 'any';
  scrollButtonRender?: any;
  scrollButtonBehavior?: any;
  scrollButtonDirection?: any;
  scrollMargin?: any;
  scrollEdgeThreshold?: any;
  preserveScrollOnPrepend?: any;
  scrollPreviousItemPeek?: any;
  defaultScrollPosition?: any;
  spacerClassName?: any;
  agentState?: AgentState;
  messages?: ReceivedMessage[];
  labels?: Partial<AgentChatTranscriptLabels>;
  className?: string;
}

export interface AgentChatTranscriptLabels {
  userMessagePrefix?: string;
  agentMessagePrefix?: string;
}

function withDefaultLabels(labels?: Partial<AgentChatTranscriptLabels>): AgentChatTranscriptLabels {
  return {
    userMessagePrefix: 'You',
    agentMessagePrefix: 'Clibo',
    ...labels,
  };
}

export function AgentChatTranscript({
  autoScroll = true,
  agentState,
  messages = [],
  className,
  ...props
}: AgentChatTranscriptProps) {
  return (
    <MessageScrollerProvider>
      <MessageScroller className={className} {...props}>
        <MessageScrollerViewport>
          <MessageScrollerContent>
            {messages.map((msg, idx) => (
              <MessageScrollerItem key={idx}>
                <Bubble>
                  <BubbleContent>
                    <span>{typeof msg.message === 'string' ? msg.message : JSON.stringify(msg.message)}</span>
                  </BubbleContent>
                </Bubble>
              </MessageScrollerItem>
            ))}
            {agentState === 'thinking' && (
              <div className="flex items-center gap-2 text-xs text-slate-400 font-mono p-2">
                <AgentChatIndicator />
                <span>Clibo is thinking...</span>
              </div>
            )}
          </MessageScrollerContent>
        </MessageScrollerViewport>
      </MessageScroller>
    </MessageScrollerProvider>
  );
}
