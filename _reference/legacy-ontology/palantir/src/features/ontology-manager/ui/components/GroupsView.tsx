'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  XMarkIcon,
  PlusIcon,
  ShareIcon,
  TrashIcon,
  EllipsisVerticalIcon,
  Squares2X2Icon
} from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';
import type { GroupRow } from '@/features/ontology-manager/lib/types';
import { ObjectTypeIcon } from './ObjectTypeIcon';

type GroupsViewProps = {
  search: string;
  groups: GroupRow[];
  onCreateGroup: () => void;
  onEditGroup?: (group: GroupRow) => void;
  onDeleteGroup?: (group: GroupRow) => void;
};

export function GroupsView({
  search,
  groups,
  onCreateGroup,
  onEditGroup,
  onDeleteGroup
}: GroupsViewProps) {
  const { t } = useI18n();
  const router = useRouter();
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<
    'content' | 'display' | 'permissions'
  >('content');

  const filteredGroups = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return groups;
    return groups.filter((row) => row.name.toLowerCase().includes(q));
  }, [search, groups]);

  const selectedGroup = selectedGroupId
    ? filteredGroups.find((g) => g.id === selectedGroupId)
    : null;

  const handleGroupClick = (group: GroupRow) => {
    setSelectedGroupId(group.id);
    setActiveTab('content');
  };

  const handleCloseDrawer = () => {
    setSelectedGroupId(null);
  };

  return (
    <div className='relative'>
      {/* Main Table View */}
      <div className='app-card overflow-hidden'>
        <div className='flex items-center justify-between border-b border-slate-200 bg-slate-50/60 px-4 py-3'>
          <div className='flex items-center gap-2'>
            <h2 className='text-sm font-semibold text-slate-900'>
              {t('Groups', '分组')}
            </h2>
            <span className='app-chip'>{filteredGroups.length}</span>
          </div>
          <button
            onClick={onCreateGroup}
            className='bg-brand inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-600'
          >
            <PlusIcon className='h-4 w-4' />
            {t('New group', '新建分组')}
          </button>
        </div>

        <div className='overflow-x-auto'>
          <table className='min-w-full text-left text-xs text-slate-700'>
            <thead className='border-b border-slate-200 bg-white text-[11px] text-slate-500 uppercase'>
              <tr>
                <th className='w-10 px-4 py-3'>
                  <input type='checkbox' className='h-3 w-3' />
                </th>
                <th className='px-4 py-3 font-semibold'>{t('Name', '名称')}</th>
                <th className='px-4 py-3 font-semibold'>
                  {t('Number of object types', '对象类型数量')}
                </th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-100'>
              {filteredGroups.map((group) => (
                <tr
                  key={group.id}
                  onClick={() => handleGroupClick(group)}
                  className={`cursor-pointer hover:bg-slate-50 ${
                    selectedGroupId === group.id ? 'bg-primary/5' : ''
                  }`}
                >
                  <td className='px-4 py-3 align-middle'>
                    <input
                      type='checkbox'
                      className='h-3 w-3'
                      onClick={(e) => e.stopPropagation()}
                    />
                  </td>
                  <td className='px-4 py-3'>
                    <div className='flex items-center gap-2'>
                      <div className='flex h-5 w-5 items-center justify-center'>
                        <Squares2X2Icon className='h-4 w-4 text-slate-400' />
                      </div>
                      <span className='text-xs font-medium text-slate-900'>
                        {group.name}
                      </span>
                    </div>
                  </td>
                  <td className='px-4 py-3 text-xs text-slate-700'>
                    {group.objectTypeCount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Drawer - Group Details */}
      {selectedGroup && (
        <>
          {/* Backdrop */}
          <div
            className='fixed inset-0 z-40 bg-slate-900/40'
            onClick={handleCloseDrawer}
          />

          {/* Drawer */}
          <div className='fixed top-0 right-0 z-50 flex h-full w-[480px] flex-col border-l border-slate-200 bg-white shadow-2xl'>
            {/* Header */}
            <div className='flex items-center justify-between border-b border-slate-200 bg-slate-50/60 px-4 py-3'>
              <div className='flex items-center gap-2'>
                <h2 className='text-sm font-semibold text-slate-900'>
                  {selectedGroup.name}
                </h2>
                <span className='app-chip'>
                  {selectedGroup.objectTypeCount}
                </span>
              </div>
              <div className='flex items-center gap-2'>
                <button
                  type='button'
                  className='rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                  aria-label={t('Share', '分享')}
                >
                  <ShareIcon className='h-4 w-4' />
                </button>
                <button
                  type='button'
                  className='rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                  aria-label={t('Delete', '删除')}
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteGroup?.(selectedGroup);
                  }}
                >
                  <TrashIcon className='h-4 w-4' />
                </button>
                <button
                  type='button'
                  className='rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                  aria-label={t('More options', '更多选项')}
                  onClick={() => {
                    if (!onEditGroup) return;
                    onEditGroup(selectedGroup);
                    handleCloseDrawer();
                  }}
                >
                  <EllipsisVerticalIcon className='h-4 w-4' />
                </button>
                <button
                  type='button'
                  onClick={handleCloseDrawer}
                  className='rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                  aria-label={t('Close', '关闭')}
                >
                  <XMarkIcon className='h-5 w-5' />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className='flex gap-6 border-b border-slate-200 px-4'>
              <button
                onClick={() => setActiveTab('content')}
                className={`border-b-2 px-1 pb-3 text-sm font-medium transition-colors ${
                  activeTab === 'content'
                    ? 'border-brand text-brand'
                    : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
                }`}
              >
                {t('Content', '内容')}
              </button>
              <button
                onClick={() => setActiveTab('display')}
                className={`border-b-2 px-1 pb-3 text-sm font-medium transition-colors ${
                  activeTab === 'display'
                    ? 'border-brand text-brand'
                    : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
                }`}
              >
                {t('Display', '显示')}
              </button>
              <button
                onClick={() => setActiveTab('permissions')}
                className={`border-b-2 px-1 pb-3 text-sm font-medium transition-colors ${
                  activeTab === 'permissions'
                    ? 'border-brand text-brand'
                    : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
                }`}
              >
                {t('Permissions', '权限')}
              </button>
            </div>

            {/* Content */}
            <div className='flex-1 overflow-y-auto'>
              {activeTab === 'content' && (
                <div className='p-4'>
                  <div className='mb-4'>
                    <div className='mb-2 flex items-center justify-between'>
                      <h3 className='text-sm font-medium text-slate-900'>
                        {t('Group content', '分组内容')}
                      </h3>
                      <button
                        onClick={() => onEditGroup?.(selectedGroup)}
                        className='text-brand text-xs font-medium hover:text-blue-700'
                      >
                        {t('Edit content', '编辑内容')}
                      </button>
                    </div>
                  </div>

                  <div className='space-y-2'>
                    {selectedGroup.objectTypes &&
                    selectedGroup.objectTypes.length > 0 ? (
                      selectedGroup.objectTypes.map((objectType) => (
                        <div
                          key={objectType.id}
                          onClick={() => {
                            router.push(
                              `/app/ontology-manager/object-types/${objectType.id}`
                            );
                            handleCloseDrawer();
                          }}
                          className='flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 hover:border-slate-300 hover:bg-slate-50'
                        >
                          <div className='flex h-8 w-8 items-center justify-center rounded bg-slate-100'>
                            <ObjectTypeIcon
                              icon={objectType.icon}
                              className='h-5 w-5 text-slate-600'
                            />
                          </div>
                          <div className='flex-1'>
                            <p className='text-sm font-medium text-slate-900'>
                              {objectType.name}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className='rounded-lg border border-slate-200 bg-slate-50 p-4 text-center'>
                        <p className='text-sm text-slate-500'>
                          {t(
                            'No object types in this group',
                            '此分组中暂无对象类型'
                          )}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'display' && (
                <div className='p-4'>
                  <p className='text-sm text-slate-600'>
                    {t('Display settings for this group', '此分组的显示设置')}
                  </p>
                </div>
              )}

              {activeTab === 'permissions' && (
                <div className='p-4'>
                  <p className='text-sm text-slate-600'>
                    {t(
                      'Permission settings for this group',
                      '此分组的权限设置'
                    )}
                  </p>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
