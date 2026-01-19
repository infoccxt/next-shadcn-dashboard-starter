'use client';

import * as React from 'react';
import { CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle
} from '@/components/ui/drawer';
import { useI18n } from '@/components/shared/i18n-provider';
import { cn } from '@/lib/utils';

export interface StepConfig {
  id: number | string;
  label: string;
  component: React.ReactNode;
  canProceed: boolean;
  onNext?: () => void;
  onBack?: () => void;
  nextLabel?: string;
  backLabel?: string;
  hideFooter?: boolean;
}

export interface StepperDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  steps: StepConfig[];
  currentStepIndex: number;
  onStepChange: (index: number) => void;
  onFinish?: () => void;
  finishLabel?: string;
}

export function StepperDrawer({
  open,
  onOpenChange,
  title,
  steps,
  currentStepIndex,
  onStepChange,
  onFinish,
  finishLabel
}: StepperDrawerProps) {
  const { t } = useI18n();

  const handleNext = () => {
    const currentStep = steps[currentStepIndex];
    if (currentStep.onNext) {
      currentStep.onNext();
    }

    if (currentStepIndex < steps.length - 1) {
      onStepChange(currentStepIndex + 1);
    } else if (onFinish) {
      onFinish();
    }
  };

  const handleBack = () => {
    const currentStep = steps[currentStepIndex];
    if (currentStep.onBack) {
      currentStep.onBack();
    }

    if (currentStepIndex > 0) {
      onStepChange(currentStepIndex - 1);
    }
  };

  const currentStep = steps[currentStepIndex];
  const isLastStep = currentStepIndex === steps.length - 1;

  return (
    <Drawer open={open} onOpenChange={onOpenChange} direction='right'>
      <DrawerContent className='border-border bg-card flex flex-col overflow-hidden border-l shadow-2xl data-[vaul-drawer-direction=right]:h-full data-[vaul-drawer-direction=right]:w-full data-[vaul-drawer-direction=right]:max-w-5xl data-[vaul-drawer-direction=right]:sm:max-w-6xl'>
        <DrawerHeader className='border-border flex shrink-0 items-center justify-between border-b px-6 py-4'>
          <DrawerTitle className='text-lg font-semibold'>{title}</DrawerTitle>
          <DrawerClose asChild>
            <button
              type='button'
              className='text-muted-foreground hover:bg-accent hover:text-foreground focus:ring-primary/20 rounded-md p-2 transition focus:ring-2 focus:outline-none'
            >
              <XMarkIcon className='h-5 w-5' />
              <span className='sr-only'>Close</span>
            </button>
          </DrawerClose>
        </DrawerHeader>

        <div className='border-border bg-muted/10 shrink-0 border-b px-6 py-6'>
          <nav aria-label='Progress'>
            <ol role='list' className='flex w-full items-center'>
              {steps.map((step, index) => {
                const isLast = index === steps.length - 1;
                const active = index === currentStepIndex;
                const completed = index < currentStepIndex;

                return (
                  <li
                    key={step.id}
                    className={cn(
                      'relative flex items-center',
                      isLast ? '' : 'flex-1'
                    )}
                  >
                    <div className='flex items-center gap-3'>
                      <span
                        className={cn(
                          'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-medium transition-colors',
                          active
                            ? 'border-primary bg-primary text-primary-foreground'
                            : completed
                              ? 'border-primary bg-primary/10 text-primary'
                              : 'border-border bg-card text-muted-foreground'
                        )}
                      >
                        {completed ? (
                          <CheckIcon className='h-5 w-5' />
                        ) : (
                          index + 1
                        )}
                      </span>
                      <span
                        className={cn(
                          'text-sm font-medium whitespace-nowrap',
                          active
                            ? 'text-primary'
                            : completed
                              ? 'text-foreground'
                              : 'text-muted-foreground'
                        )}
                      >
                        {step.label}
                      </span>
                    </div>

                    {!isLast && (
                      <div className='hidden flex-1 px-4 sm:block'>
                        <div
                          className={cn(
                            'h-[1px] w-full transition-colors duration-300',
                            completed ? 'bg-primary' : 'bg-border'
                          )}
                        />
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>

        <main className='bg-card flex min-h-0 flex-1 flex-col overflow-y-auto'>
          <div className='flex min-h-0 flex-1 flex-col px-8 py-8'>
            <div className='flex-1'>{currentStep.component}</div>

            {!currentStep.hideFooter && (
              <footer className='border-border mt-8 flex items-center justify-end gap-3 border-t pt-6'>
                {currentStepIndex > 0 && (
                  <button
                    type='button'
                    className='border-input bg-card text-foreground hover:bg-accent hover:text-accent-foreground focus:ring-primary/20 rounded-md border px-5 py-2 text-sm font-medium transition focus:ring-2 focus:outline-none'
                    onClick={handleBack}
                  >
                    {currentStep.backLabel || t('Back', '上一步')}
                  </button>
                )}

                <button
                  type='button'
                  className='bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-primary/20 rounded-md px-6 py-2 text-sm font-medium shadow-sm transition focus:ring-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50'
                  onClick={handleNext}
                  disabled={!currentStep.canProceed}
                >
                  {isLastStep
                    ? finishLabel || t('Create', '创建')
                    : currentStep.nextLabel || t('Next', '下一步')}
                </button>
              </footer>
            )}
          </div>
        </main>
      </DrawerContent>
    </Drawer>
  );
}
