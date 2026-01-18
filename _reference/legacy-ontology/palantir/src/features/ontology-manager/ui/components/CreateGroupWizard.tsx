'use client';

import { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';
import type {
  GroupRow,
  ObjectTypeRow
} from '@/features/ontology-manager/lib/types';

type Props = {
  open: boolean;
  objectTypes: ObjectTypeRow[];
  onClose: () => void;
  onCreate: (group: GroupRow) => void;
  editingGroup?: GroupRow | null;
};

export function CreateGroupWizard({
  open,
  objectTypes,
  onClose,
  onCreate,
  editingGroup
}: Props) {
  const { t } = useI18n();
  const [groupName, setGroupName] = useState(editingGroup?.name || '');
  const [search, setSearch] = useState('');
  const [selectedObjectTypes, setSelectedObjectTypes] = useState<string[]>(
    editingGroup?.objectTypes?.map((ot) => ot.id) || []
  );

  const filteredObjectTypes = objectTypes.filter((ot) =>
    ot.name.toLowerCase().includes(search.toLowerCase().trim())
  );

  const canCreate = groupName.trim().length > 0;

  const handleCreate = () => {
    if (!canCreate) return;

    const selectedObjects = objectTypes
      .filter((ot) => selectedObjectTypes.includes(ot.id))
      .map((ot) => ({
        id: ot.id,
        name: ot.name,
        icon: ot.icon
      }));

    const newGroup: GroupRow = {
      id: editingGroup?.id || `group-${Date.now()}`,
      name: groupName.trim(),
      objectTypeCount: selectedObjects.length,
      objectTypes: selectedObjects
    };

    onCreate(newGroup);
    handleClose();
  };

  const handleClose = () => {
    setGroupName('');
    setSearch('');
    setSelectedObjectTypes([]);
    onClose();
  };

  const toggleObjectType = (objectTypeId: string) => {
    setSelectedObjectTypes((prev) =>
      prev.includes(objectTypeId)
        ? prev.filter((id) => id !== objectTypeId)
        : [...prev, objectTypeId]
    );
  };

  if (!open) return null;

  return (
    <div className='fixed inset-0 z-[100] flex items-center justify-center'>
      <div className='absolute inset-0 bg-slate-900/40' onClick={handleClose} />
      <div className='relative z-[101] w-[680px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl'>
        <div className='flex items-center justify-between border-b border-slate-200 px-4 py-3'>
          <h2 className='text-sm font-semibold text-slate-900'>
            {editingGroup
              ? t('Edit group', '编辑分组')
              : t('Create a new group', '创建新分组')}
          </h2>
          <button
            type='button'
            onClick={handleClose}
            className='rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700'
            aria-label='Close'
          >
            <XMarkIcon className='h-5 w-5' />
          </button>
        </div>

        <div className='max-h-[calc(100vh-200px)] overflow-y-auto p-4'>
          <div className='space-y-4'>
            {/* Group Name */}
            <div>
              <label className='mb-1.5 block text-sm font-medium text-slate-900'>
                {t('Group name', '分组名称')}
              </label>
              <input
                type='text'
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                placeholder={t('Enter group name...', '输入分组名称...')}
                className='focus:border-brand focus:ring-brand w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-1 focus:outline-none'
                autoFocus
              />
            </div>

            {/* Object Types Selection */}
            <div>
              <label className='mb-1.5 block text-sm font-medium text-slate-900'>
                {t('Object types', '对象类型')}
              </label>
              <div className='rounded-lg border border-slate-300 bg-white'>
                {/* Search */}
                <div className='border-b border-slate-200 px-3 py-2'>
                  <input
                    type='text'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={t('Search object types...', '搜索对象类型...')}
                    className='w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400'
                  />
                </div>

                {/* Selected Object Types */}
                {selectedObjectTypes.length > 0 && (
                  <div className='border-b border-slate-200 p-3'>
                    <div className='flex flex-wrap gap-2'>
                      {selectedObjectTypes.map((objectTypeId) => {
                        const objectType = objectTypes.find(
                          (ot) => ot.id === objectTypeId
                        );
                        if (!objectType) return null;
                        return (
                          <span
                            key={objectTypeId}
                            className='inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700'
                          >
                            {objectType.name}
                            <button
                              type='button'
                              onClick={() => toggleObjectType(objectTypeId)}
                              className='text-slate-400 hover:text-slate-600'
                            >
                              <XMarkIcon className='h-3 w-3' />
                            </button>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Object Types List */}
                <div className='max-h-[300px] overflow-y-auto'>
                  {filteredObjectTypes.length > 0 ? (
                    <div className='divide-y divide-slate-100'>
                      {filteredObjectTypes.map((objectType) => {
                        const isSelected = selectedObjectTypes.includes(
                          objectType.id
                        );
                        return (
                          <label
                            key={objectType.id}
                            className='flex cursor-pointer items-center gap-3 px-3 py-2 hover:bg-slate-50'
                          >
                            <input
                              type='checkbox'
                              checked={isSelected}
                              onChange={() => toggleObjectType(objectType.id)}
                              className='text-brand focus:ring-brand h-4 w-4 rounded border-slate-300'
                            />
                            <span className='flex-1 text-sm text-slate-900'>
                              {objectType.name}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  ) : (
                    <div className='p-4 text-center text-sm text-slate-500'>
                      {t('No object types found', '未找到对象类型')}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className='flex items-center justify-end gap-2 border-t border-slate-200 bg-slate-50 px-4 py-3'>
          <button
            type='button'
            onClick={handleClose}
            className='rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
          >
            {t('Cancel', '取消')}
          </button>
          <button
            type='button'
            onClick={handleCreate}
            disabled={!canCreate}
            className='bg-brand rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50'
          >
            {editingGroup ? t('Save', '保存') : t('Create', '创建')}
          </button>
        </div>
      </div>
    </div>
  );
}
