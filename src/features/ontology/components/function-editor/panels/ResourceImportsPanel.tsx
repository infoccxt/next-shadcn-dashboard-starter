'use client';

import { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Save,
  Trash2,
  Edit2,
  X
} from 'lucide-react';
import { useI18n } from '@/components/shared/i18n-provider';
import { Button } from '@/components/ui/button';
import { useUnsavedChanges } from '@/hooks/use-unsaved-changes';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from '@/components/ui/alert-dialog';
import { TableIcon } from '@/components/shared/table-styles';
import { getObjectTypeIcon } from '@/features/ontology/components/shared/ObjectTypeBadge';
import { mockObjectTypes } from '@/mocks/ontology/object-types';

interface ResourceImportsPanelProps {
  selectedImports: Record<string, boolean>;
  onOpenDialog: () => void;
  onToggleImport: (apiName: string) => void;
  functionMeta: {
    chineseName: string;
    apiName: string;
    description: string;
    rid: string;
  };
  onUpdateFunctionMeta: (meta: {
    chineseName: string;
    apiName: string;
    description: string;
    rid: string;
  }) => void;
}

export function ResourceImportsPanel({
  selectedImports,
  onOpenDialog,
  onToggleImport,
  functionMeta,
  onUpdateFunctionMeta
}: ResourceImportsPanelProps) {
  const { t } = useI18n();
  const { addUnsavedChange, removeUnsavedChange } = useUnsavedChanges();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedMeta, setEditedMeta] = useState(functionMeta);
  const [deleteConfirm, setDeleteConfirm] = useState<{
    apiName: string;
    name: string;
  } | null>(null);

  const handleEdit = () => {
    setEditedMeta(functionMeta);
    setIsEditing(true);
  };

  const handleSave = () => {
    const changedFields: string[] = [];
    if (editedMeta.chineseName !== functionMeta.chineseName) {
      changedFields.push('中文名称');
    }
    if (editedMeta.apiName !== functionMeta.apiName) {
      changedFields.push('英文标识');
    }
    if (editedMeta.description !== functionMeta.description) {
      changedFields.push('描述');
    }

    if (changedFields.length > 0) {
      addUnsavedChange({
        id: `function-${editedMeta.apiName}`,
        page: '函数',
        entity: editedMeta.chineseName,
        route: window.location.pathname,
        type: 'update',
        fields: changedFields,
        timestamp: Date.now(),
        oldValue: functionMeta,
        newValue: editedMeta
      });
    }

    onUpdateFunctionMeta(editedMeta);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedMeta(functionMeta);
    setIsEditing(false);
  };

  const handleDeleteClick = (apiName: string, name: string) => {
    setDeleteConfirm({ apiName, name });
  };

  const handleConfirmDelete = () => {
    if (deleteConfirm) {
      onToggleImport(deleteConfirm.apiName);
      setDeleteConfirm(null);
    }
  };

  const activeImports = Object.entries(selectedImports)
    .filter(([, selected]) => selected)
    .map(([apiName]) => {
      const ot = mockObjectTypes.find((t) => t.apiName === apiName);
      return ot
        ? {
            apiName: ot.apiName,
            name: ot.name,
            icon: ot.icon,
            color: ot.color
          }
        : null;
    })
    .filter(Boolean);

  return (
    <div className='p-3'>
      <div className='mb-4'>
        <div className='mb-2 flex items-center justify-between'>
          <p className='text-xs font-semibold tracking-wide text-slate-500 uppercase'>
            {t('Function Info', '函数信息')}
          </p>
          <button
            type='button'
            onClick={() => setIsExpanded(!isExpanded)}
            className='flex items-center justify-center rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-700'
            title={isExpanded ? t('Collapse', '收起') : t('Expand', '展开')}
          >
            {isExpanded ? (
              <ChevronDown className='h-4 w-4' />
            ) : (
              <ChevronRight className='h-4 w-4' />
            )}
          </button>
        </div>

        {isExpanded && (
          <div className='space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-3'>
            <div>
              <label className='mb-1 block text-xs font-semibold text-slate-500'>
                RID
              </label>
              <p
                className='truncate rounded bg-slate-100 px-2 py-1 font-mono text-xs text-slate-600'
                title={functionMeta.rid}
              >
                {functionMeta.rid}
              </p>
            </div>
            <div>
              <label className='mb-1 block text-xs font-semibold text-slate-500'>
                {t('Chinese Name', '中文名称')}
              </label>
              {isEditing ? (
                <input
                  type='text'
                  value={editedMeta.chineseName}
                  onChange={(e) =>
                    setEditedMeta({
                      ...editedMeta,
                      chineseName: e.target.value
                    })
                  }
                  className='w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200'
                />
              ) : (
                <p className='text-sm text-slate-900'>
                  {functionMeta.chineseName}
                </p>
              )}
            </div>
            <div>
              <label className='mb-1 block text-xs font-semibold text-slate-500'>
                {t('API Name', '英文标识')}
              </label>
              {isEditing ? (
                <input
                  type='text'
                  value={editedMeta.apiName}
                  onChange={(e) =>
                    setEditedMeta({ ...editedMeta, apiName: e.target.value })
                  }
                  className='w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200'
                />
              ) : (
                <p className='font-mono text-sm text-slate-900'>
                  {functionMeta.apiName}
                </p>
              )}
            </div>
            <div>
              <label className='mb-1 block text-xs font-semibold text-slate-500'>
                {t('Description', '描述')}
              </label>
              {isEditing ? (
                <textarea
                  value={editedMeta.description}
                  onChange={(e) =>
                    setEditedMeta({
                      ...editedMeta,
                      description: e.target.value
                    })
                  }
                  rows={3}
                  className='w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200'
                />
              ) : (
                <p className='text-sm text-slate-700'>
                  {functionMeta.description}
                </p>
              )}
            </div>
            {isEditing ? (
              <div className='flex gap-2'>
                <Button onClick={handleSave} size='sm' className='flex-1'>
                  <Save className='mr-2 h-3 w-3' />
                  {t('Save', '保存')}
                </Button>
                <Button
                  onClick={handleCancel}
                  size='sm'
                  variant='outline'
                  className='flex-1'
                >
                  <X className='mr-2 h-3 w-3' />
                  {t('Cancel', '取消')}
                </Button>
              </div>
            ) : (
              <Button
                onClick={handleEdit}
                size='sm'
                variant='outline'
                className='w-full'
              >
                <Edit2 className='mr-2 h-3 w-3' />
                {t('Edit', '编辑')}
              </Button>
            )}
          </div>
        )}
      </div>

      <div className='mb-3 flex items-center justify-between'>
        <p className='text-xs font-semibold tracking-wide text-slate-500 uppercase'>
          {t('Resource imports', '资源导入')}
        </p>
        <Button
          variant='outline'
          size='sm'
          onClick={onOpenDialog}
          className='h-7'
        >
          {t('Add', '添加')}
        </Button>
      </div>
      <p className='mb-3 text-xs text-slate-600'>
        {t('Import Object Types to repository', '将对象类型导入到仓库。')}
      </p>

      <div className='space-y-2'>
        <div className='overflow-hidden rounded-lg border border-slate-200 bg-slate-50'>
          <p className='px-3 pt-3 pb-2 text-xs font-semibold text-slate-600'>
            {t('Ontology - Object Types', '本体 - 对象类型')}
          </p>
          <div>
            {activeImports.length > 0 ? (
              activeImports.map((item) => {
                const IconComponent = getObjectTypeIcon(item!.icon);
                return (
                  <div
                    key={item!.apiName}
                    className='group relative flex items-center justify-between border-t border-slate-200 bg-white px-3 py-2.5 transition-all hover:bg-slate-50'
                  >
                    <div className='flex items-center gap-2'>
                      <TableIcon icon={IconComponent} color={item!.color} />
                      <span className='text-sm font-medium text-slate-800'>
                        {item!.name}
                      </span>
                    </div>
                    <button
                      type='button'
                      onClick={() =>
                        handleDeleteClick(item!.apiName, item!.name)
                      }
                      className='flex h-6 w-6 items-center justify-center rounded text-slate-400 opacity-0 transition-all group-hover:opacity-100 hover:bg-red-50 hover:text-red-600'
                      title={t('Delete', '删除')}
                    >
                      <Trash2 className='h-4 w-4' />
                    </button>
                  </div>
                );
              })
            ) : (
              <p className='px-3 py-4 text-center text-xs text-slate-500'>
                {t('No imports', '暂无导入')}
              </p>
            )}
          </div>
        </div>
      </div>

      <AlertDialog
        open={!!deleteConfirm}
        onOpenChange={() => setDeleteConfirm(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t('Confirm Delete', '确认删除？')}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t('Are you sure you want to remove', '确定要从资源导入中移除')}「
              {deleteConfirm?.name}」{t('?', '吗？')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('Cancel', '取消')}</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className='bg-red-600 hover:bg-red-700'
            >
              {t('Confirm Delete', '确认删除')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
