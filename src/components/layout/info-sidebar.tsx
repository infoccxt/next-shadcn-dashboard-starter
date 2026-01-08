'use client';

import * as React from 'react';
import { IconChevronRight } from '@tabler/icons-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import {
  Infobar,
  InfobarContent,
  InfobarGroup,
  InfobarGroupContent,
  InfobarHeader,
  InfobarRail,
  InfobarTrigger,
  useInfobar
} from '@/components/ui/infobar';
import { useI18n } from '@/components/shared/i18n-provider';

export function InfoSidebar({
  className,
  side = 'right',
  ...props
}: React.ComponentProps<typeof Infobar>) {
  const { t } = useI18n();
  const { content } = useInfobar();
  const data =
    content ||
    ({
      title: t('infobar.title'),
      sections: [
        {
          title: t('infobar.sections.gettingStarted.title'),
          description: t('infobar.sections.gettingStarted.description'),
          links: [
            {
              title: t('infobar.sections.gettingStarted.links.installation'),
              url: '#'
            }
          ]
        }
      ]
    } as const);

  return (
    <Infobar
      side={side}
      className={cn(
        'fixed inset-y-0 z-50',
        side === 'right' ? 'right-0' : 'left-0',
        className
      )}
      {...props}
    >
      <InfobarHeader className='flex flex-row items-start justify-between gap-2 border-b px-3 py-3'>
        <div className='min-w-0 flex-1'>
          <h2 className='text-lg font-semibold wrap-break-word'>
            {data.title}
          </h2>
        </div>
        <div className='shrink-0'>
          <InfobarTrigger className='-mr-1' />
        </div>
      </InfobarHeader>
      <InfobarContent>
        <InfobarGroup>
          <InfobarGroupContent>
            <div className='flex flex-col gap-6 px-4 py-4'>
              {data.sections && data.sections.length > 0 ? (
                data.sections.map((section, index) => (
                  <div key={index} className='flex flex-col gap-3'>
                    {section.title && (
                      <h3 className='text-foreground text-sm font-semibold'>
                        {section.title}
                      </h3>
                    )}
                    {section.description && (
                      <p className='text-muted-foreground text-sm leading-relaxed'>
                        {section.description}
                      </p>
                    )}
                    {section.links && section.links.length > 0 && (
                      <div className='flex flex-col gap-2'>
                        <h4 className='text-muted-foreground text-xs font-medium tracking-wide uppercase'>
                          {t('infobar.learnMore')}
                        </h4>
                        <ul className='flex flex-col gap-1.5'>
                          {section.links.map((link, linkIndex) => (
                            <li key={linkIndex}>
                              <Link
                                href={link.url}
                                className='text-primary flex items-center gap-1.5 text-sm underline'
                                target='_blank'
                              >
                                <span>{link.title}</span>
                                <IconChevronRight className='h-3 w-3' />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className='text-muted-foreground px-2 py-4 text-center text-sm'>
                  {t('infobar.empty')}
                </div>
              )}
            </div>
          </InfobarGroupContent>
        </InfobarGroup>
      </InfobarContent>
      <InfobarRail />
    </Infobar>
  );
}
