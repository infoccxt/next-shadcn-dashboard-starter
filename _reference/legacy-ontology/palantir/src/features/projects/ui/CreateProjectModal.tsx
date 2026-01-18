'use client';

import { useState } from 'react';
import {
  XMarkIcon,
  FolderIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

type Project = {
  id: string;
  name: string;
  description?: string;
  isStarred: boolean;
  lastModified: string;
  modifiedBy: string;
};

type Props = {
  open: boolean;
  onClose: () => void;
  onCreate: (
    project: Omit<Project, 'id' | 'lastModified' | 'modifiedBy'>
  ) => void;
};

export function CreateProjectModal({ open, onClose, onCreate }: Props) {
  const { t } = useI18n();
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [defaultRole, setDefaultRole] = useState('Discoverer');
  const [namespace, setNamespace] = useState('Ontologize Public');

  const canCreate = projectName.trim().length > 0;

  const handleCreate = () => {
    if (!canCreate) return;

    onCreate({
      name: projectName.trim(),
      description: projectDescription.trim() || undefined,
      isStarred: false
    });

    // Reset form
    setProjectName('');
    setProjectDescription('');
    onClose();
  };

  const handleClose = () => {
    setProjectName('');
    setProjectDescription('');
    onClose();
  };

  if (!open) return null;

  return (
    <div className='fixed inset-0 z-[60] flex items-center justify-center px-4'>
      <div className='absolute inset-0 bg-slate-900/40' onClick={handleClose} />
      <div className='relative z-10 w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-lg'>
        {/* Header */}
        <div className='flex items-center justify-between border-b border-slate-200 px-6 py-4'>
          <div className='flex items-center gap-3'>
            <div className='from-brand to-brand-700 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br'>
              <FolderIcon className='h-5 w-5 text-white' />
            </div>
            <div>
              <h2 className='text-lg font-semibold text-slate-900'>
                {t('Create new project', '创建项目')}
              </h2>
              <p className='mt-0.5 text-xs text-slate-500'>
                {t(
                  'Create a new project to organize your data and files',
                  '创建新项目以组织你的数据和文件'
                )}
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className='rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600'
          >
            <XMarkIcon className='h-5 w-5' />
          </button>
        </div>

        {/* Content */}
        <div className='space-y-4 px-6 py-6'>
          <div>
            <label className='mb-2 block text-sm font-medium text-slate-900'>
              {t('Project name', '项目名称')}
              <span className='ml-1 text-red-500'>*</span>
            </label>
            <Input
              type='text'
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder={t('learning (jsmith)', 'learning (jsmith)')}
              className='w-full'
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter' && canCreate) {
                  handleCreate();
                }
              }}
            />
          </div>

          <div>
            <label className='mb-2 block text-sm font-medium text-slate-900'>
              {t('Description', '描述')}
              <span className='ml-1 text-xs font-normal text-slate-400'>
                ({t('Optional', '可选')})
              </span>
            </label>
            <textarea
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
              placeholder={t(
                'This project contains folders for each learning course for the user jsmith.',
                'This project contains folders for each learning course for the user jsmith.'
              )}
              className='focus:border-brand focus:ring-brand/30 min-h-[80px] w-full resize-none rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-1'
              rows={3}
            />
          </div>

          <div>
            <label className='mb-2 block text-sm font-medium text-slate-900'>
              {t('Default role', 'Default role')}
            </label>
            <div className='relative'>
              <select
                value={defaultRole}
                onChange={(e) => setDefaultRole(e.target.value)}
                className='focus:border-brand focus:ring-brand/30 w-full appearance-none rounded-md border border-slate-300 bg-white px-3 py-2 pr-10 text-sm text-slate-900 outline-none focus:ring-1'
              >
                <option>Discoverer</option>
                <option>Editor</option>
                <option>Owner</option>
              </select>
              <ChevronDownIcon className='pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400' />
            </div>
          </div>

          <div className='rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600'>
            <p className='font-medium text-slate-700'>
              {t('Namespace', 'Namespace')}
            </p>
            <div className='mt-2 flex items-center gap-2'>
              <select
                value={namespace}
                onChange={(e) => setNamespace(e.target.value)}
                className='focus:border-brand focus:ring-brand/30 rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-700 outline-none focus:ring-1'
              >
                <option>Ontologize Public</option>
                <option>Palantir Demo</option>
              </select>
              <span>
                {`Everyone from ${namespace} can see the existence of this project and is granted the ${defaultRole} role.`}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className='flex items-center justify-end gap-3 border-t border-slate-200 px-6 py-4'>
          <Button variant='outline' onClick={handleClose}>
            {t('Cancel', '取消')}
          </Button>
          <Button
            variant='primary'
            onClick={handleCreate}
            disabled={!canCreate}
          >
            {t('Create', '创建')}
          </Button>
        </div>
      </div>
    </div>
  );
}
