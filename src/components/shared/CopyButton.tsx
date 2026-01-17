'use client';

import { useState } from 'react';
import { DocumentDuplicateIcon, CheckIcon } from '@heroicons/react/24/outline';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

interface CopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  iconClassName?: string;
}

export function CopyButton({
  value,
  label = 'Copy',
  copiedLabel = 'Copied!',
  className,
  iconClassName
}: CopyButtonProps) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      // Silently fail if clipboard access is denied
    }
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type='button'
          onClick={handleCopy}
          className={cn(
            'text-muted-foreground hover:text-foreground inline-flex items-center gap-1 rounded p-1 transition-colors',
            isCopied && 'text-success',
            className
          )}
        >
          {isCopied ? (
            <CheckIcon className={cn('h-4 w-4', iconClassName)} />
          ) : (
            <DocumentDuplicateIcon className={cn('h-4 w-4', iconClassName)} />
          )}
        </button>
      </TooltipTrigger>
      <TooltipContent>
        <p>{isCopied ? copiedLabel : label}</p>
      </TooltipContent>
    </Tooltip>
  );
}
