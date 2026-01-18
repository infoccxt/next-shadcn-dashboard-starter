'use client';

import { ClipboardDocumentIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';
import { useState } from 'react';

type OntologyDetails = {
  id: string;
  name: string;
  rid: string;
  apiName: string;
  description: string;
};

type OntologyDetailsPanelProps = {
  ontology: OntologyDetails;
  onClose?: () => void;
  className?: string;
};

export function OntologyDetailsPanel({
  ontology,
  onClose,
  className = ''
}: OntologyDetailsPanelProps) {
  const { t } = useI18n();
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div
      className={`rounded-lg border border-slate-200 bg-white shadow-sm ${className}`}
    >
      <div className='flex items-center justify-between border-b border-slate-200 px-4 py-3'>
        <h3 className='text-sm font-semibold text-slate-900'>
          {t('Ontology Details', '本体详情')}
        </h3>
        {onClose && (
          <button
            onClick={onClose}
            className='rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
            aria-label={t('Close', '关闭')}
          >
            <XMarkIcon className='h-4 w-4' />
          </button>
        )}
      </div>

      <div className='space-y-4 p-4'>
        {/* 名称 */}
        <div>
          <label className='mb-1 block text-xs font-semibold text-slate-500'>
            {t('Name', '名称')}
          </label>
          <p className='text-sm text-slate-900'>{ontology.name}</p>
        </div>

        {/* RID */}
        <div>
          <div className='mb-1 flex items-center justify-between'>
            <label className='block text-xs font-semibold text-slate-500'>
              RID
            </label>
            <button
              onClick={() => copyToClipboard(ontology.rid, 'rid')}
              className='flex items-center gap-1 rounded px-2 py-0.5 text-xs text-slate-600 hover:bg-slate-100'
            >
              <ClipboardDocumentIcon className='h-3 w-3' />
              {copiedField === 'rid'
                ? t('Copied!', '已复制！')
                : t('Copy', '复制')}
            </button>
          </div>
          <p className='rounded bg-slate-50 px-2 py-1.5 font-mono text-xs break-all text-slate-700'>
            {ontology.rid}
          </p>
        </div>

        {/* API Name */}
        <div>
          <div className='mb-1 flex items-center justify-between'>
            <label className='block text-xs font-semibold text-slate-500'>
              API Name
            </label>
            <button
              onClick={() => copyToClipboard(ontology.apiName, 'apiName')}
              className='flex items-center gap-1 rounded px-2 py-0.5 text-xs text-slate-600 hover:bg-slate-100'
            >
              <ClipboardDocumentIcon className='h-3 w-3' />
              {copiedField === 'apiName'
                ? t('Copied!', '已复制！')
                : t('Copy', '复制')}
            </button>
          </div>
          <p className='font-mono text-sm text-slate-900'>{ontology.apiName}</p>
        </div>

        {/* 备注 */}
        <div>
          <label className='mb-1 block text-xs font-semibold text-slate-500'>
            {t('Description', '备注')}
          </label>
          <p className='text-xs leading-relaxed text-slate-600'>
            {ontology.description || t('No description provided', '暂无描述')}
          </p>
        </div>
      </div>
    </div>
  );
}
