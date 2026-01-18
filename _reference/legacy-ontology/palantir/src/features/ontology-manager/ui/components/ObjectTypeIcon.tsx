'use client';

import { CubeIcon } from '@heroicons/react/24/outline';

export function ObjectTypeIcon({
  icon,
  className = 'h-5 w-5'
}: {
  icon?: string;
  className?: string;
}) {
  if (!icon) return <CubeIcon className={className} />;

  // 根据图标类型返回不同的 SVG
  switch (icon) {
    case 'person':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path
            fillRule='evenodd'
            d='M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z'
            clipRule='evenodd'
          />
        </svg>
      );
    case 'building':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path
            fillRule='evenodd'
            d='M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z'
            clipRule='evenodd'
          />
        </svg>
      );
    case 'dollar':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path d='M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z' />
          <path
            fillRule='evenodd'
            d='M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z'
            clipRule='evenodd'
          />
        </svg>
      );
    case 'door':
    case 'door-arrow':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path d='M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z' />
        </svg>
      );
    case 'star':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
        </svg>
      );
    case 'box':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path d='M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z' />
        </svg>
      );
    case 'document':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path
            fillRule='evenodd'
            d='M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z'
            clipRule='evenodd'
          />
        </svg>
      );
    case 'arrow-right':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path
            fillRule='evenodd'
            d='M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z'
            clipRule='evenodd'
          />
        </svg>
      );
    case 'store':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path d='M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.5a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM7 6.25V5.125c0-1.036.84-1.875 1.875-1.875h2.25c1.036 0 1.875.84 1.875 1.875V6.25a.75.75 0 01-.75.75h-4.5A.75.75 0 017 6.25z' />
        </svg>
      );
    case 'bag':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path d='M1 1.75A.75.75 0 011.75 1h1.628a1.75 1.75 0 011.734 1.51L5.18 3a65.25 65.25 0 0113.36 1.412.75.75 0 01.58.875 48.645 48.645 0 01-1.618 6.2.75.75 0 01-.712.513H6a2.503 2.503 0 00-2.292-1.5H1.75a.75.75 0 010-1.5h2.126c.114.523.6.9 1.124.9h9.78c.297 0 .584-.127.79-.348a48.768 48.768 0 001.293-5.022L14.305 4H8.985l-.33 1.591a.75.75 0 01-1.422-.312L7.17 2.91A.75.75 0 016.805 2.5H5.18l-.31-1.243A1.75 1.75 0 013.378 1H1.75A.75.75 0 011 1.75zM4.374 4.5a.75.75 0 00-.75.75v8.5c0 .414.336.75.75.75h11.25a.75.75 0 00.75-.75v-8.5a.75.75 0 00-.75-.75H4.374zM10 6a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 6zm4 .75a.75.75 0 00-1.5 0v3.5a.75.75 0 001.5 0v-3.5zm-8.5 0a.75.75 0 011.5 0v3.5a.75.75 0 01-1.5 0v-3.5z' />
        </svg>
      );
    case 'building-box':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path d='M2.695 14.763l-1.262 3.154a.5.5 0 00.65.65l3.155-1.262a4 4 0 001.343-.885L17.5 5.5a2.121 2.121 0 00-3-3L3.58 13.42a4 4 0 00-.885 1.343zM5 10v6.308V10z' />
        </svg>
      );
    case 'ampersand':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path d='M13.92 2.505a10.001 10.001 0 00-8.93 11.405 7.5 7.5 0 01.5 1.93 1 1 0 01-.72 1.22 1.03 1.03 0 01-.5 0 1 1 0 01-.72-1.22 9.5 9.5 0 01-.5-2.43 8 8 0 118.22-8.22 1 1 0 011.96.4 10.001 10.001 0 00-2.32 8.67 1 1 0 01-.28.79l-1.82 1.82a1 1 0 01-1.414 0l-1.41-1.41a1 1 0 010-1.414l1.82-1.82a1 1 0 01.79-.28 8.001 8.001 0 10-1.6-4.68 1 1 0 01-1.96-.4 10.001 10.001 0 1019.92 0z' />
        </svg>
      );
    case 'cube':
    default:
      return <CubeIcon className={className} />;
  }
}
