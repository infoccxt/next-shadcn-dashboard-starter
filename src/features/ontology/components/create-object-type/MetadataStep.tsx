'use client';

import {
  BuildingOffice2Icon,
  PencilSquareIcon,
  Squares2X2Icon,
  UserGroupIcon,
  UserIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { useI18n } from '@/components/shared/i18n-provider';

const ICON_OPTIONS = [
  { id: 'cube', Icon: Squares2X2Icon },
  { id: 'pencil', Icon: PencilSquareIcon },
  { id: 'user', Icon: UserIcon },
  { id: 'group', Icon: UserGroupIcon },
  { id: 'building', Icon: BuildingOffice2Icon }
];

const ICON_COLORS = [
  'text-primary',
  'text-success',
  'text-warning',
  'text-destructive',
  'text-muted-foreground'
];

type Props = {
  objectDisplayName: string;
  setObjectDisplayName: (name: string) => void;
  objectPluralDisplayName: string;
  setObjectPluralDisplayName: (name: string) => void;
  objectDescription: string;
  setObjectDescription: (desc: string) => void;
  selectedIconId: string;
  setSelectedIconId: (id: string) => void;
  selectedIconColor: string;
  setSelectedIconColor: (color: string) => void;
  iconPickerOpen: boolean;
  setIconPickerOpen: (open: boolean) => void;
};

export function MetadataStep({
  objectDisplayName,
  setObjectDisplayName,
  objectPluralDisplayName,
  setObjectPluralDisplayName,
  objectDescription,
  setObjectDescription,
  selectedIconId,
  setSelectedIconId,
  selectedIconColor,
  setSelectedIconColor,
  iconPickerOpen,
  setIconPickerOpen
}: Props) {
  const { t } = useI18n();
  const SelectedIcon =
    ICON_OPTIONS.find((item) => item.id === selectedIconId)?.Icon ??
    Squares2X2Icon;

  return (
    <div className='flex min-h-0 flex-1 flex-col'>
      <p className='text-muted-foreground text-xs font-semibold'>
        {t('STEP 2', '步骤 2')}
      </p>
      <h2 className='text-foreground mt-1 text-lg font-semibold'>
        {t('Configure object type metadata', '配置对象类型元数据')}
      </h2>

      <div className='mt-5 grid gap-4 md:grid-cols-[auto,1fr,1fr]'>
        <div className='relative'>
          <p className='text-foreground text-sm font-medium'>
            {t('Icon', '图标')}
          </p>
          <button
            type='button'
            className='border-input bg-card hover:border-primary mt-2 flex h-10 w-10 items-center justify-center rounded border transition'
            onClick={() => setIconPickerOpen(!iconPickerOpen)}
          >
            <SelectedIcon className={`h-5 w-5 ${selectedIconColor}`} />
          </button>
          {iconPickerOpen && (
            <>
              <div
                className='fixed inset-0 z-40'
                onClick={() => setIconPickerOpen(false)}
              />
              <div className='border-border bg-card absolute left-0 z-50 mt-2 w-72 rounded-lg border p-3 shadow-xl'>
                <p className='text-muted-foreground mb-2 text-xs font-medium'>
                  {t('Choose icon', '选择图标')}
                </p>
                <div className='text-muted-foreground grid grid-cols-6 gap-2'>
                  {ICON_OPTIONS.map((item) => {
                    const IconComponent = item.Icon;
                    const isSelected = item.id === selectedIconId;
                    return (
                      <button
                        key={item.id}
                        type='button'
                        className={`hover:bg-accent flex h-8 w-8 items-center justify-center rounded transition ${
                          isSelected ? 'bg-accent' : ''
                        }`}
                        onClick={() => setSelectedIconId(item.id)}
                      >
                        <IconComponent className='h-4 w-4' />
                      </button>
                    );
                  })}
                </div>
                <p className='text-muted-foreground mt-3 mb-2 text-xs font-medium'>
                  {t('Choose color', '选择颜色')}
                </p>
                <div className='flex items-center gap-2'>
                  {ICON_COLORS.map((color) => {
                    const isSelected = color === selectedIconColor;
                    return (
                      <button
                        key={color}
                        type='button'
                        className={`h-6 w-6 rounded transition ${color.replace('text-', 'bg-')} ${
                          isSelected ? 'ring-ring ring-2 ring-offset-2' : ''
                        }`}
                        onClick={() => setSelectedIconColor(color)}
                      />
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>

        <div>
          <label className='text-foreground text-sm font-medium'>
            {t('Name', '名称')}
            <span className='text-destructive ml-1'>*</span>
          </label>
          <div className='relative mt-2'>
            <input
              value={objectDisplayName}
              onChange={(e) => setObjectDisplayName(e.target.value)}
              placeholder='User'
              className='focus:border-primary border-input bg-card text-foreground w-full rounded border px-3 py-2 pr-9 text-sm outline-none'
            />
            {objectDisplayName.length > 0 && (
              <button
                type='button'
                className='text-muted-foreground hover:bg-accent hover:text-foreground absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 transition'
                onClick={() => setObjectDisplayName('')}
                aria-label={t('Clear name', '清除名称')}
              >
                <XMarkIcon className='h-4 w-4' />
              </button>
            )}
          </div>
        </div>

        <div>
          <label className='text-foreground text-sm font-medium'>
            {t('Plural name', '复数名称')}
            <span className='text-destructive ml-1'>*</span>
          </label>
          <div className='relative mt-2'>
            <input
              value={objectPluralDisplayName}
              onChange={(e) => setObjectPluralDisplayName(e.target.value)}
              placeholder='Users'
              className='focus:border-primary border-input bg-card text-foreground w-full rounded border px-3 py-2 pr-9 text-sm outline-none'
            />
            {objectPluralDisplayName.length > 0 && (
              <button
                type='button'
                className='text-muted-foreground hover:bg-accent hover:text-foreground absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 transition'
                onClick={() => setObjectPluralDisplayName('')}
                aria-label={t('Clear plural name', '清除复数名称')}
              >
                <XMarkIcon className='h-4 w-4' />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className='mt-5'>
        <label className='text-foreground text-sm font-medium'>
          {t('Description', '描述')}
        </label>
        <textarea
          value={objectDescription}
          onChange={(e) => setObjectDescription(e.target.value)}
          placeholder={t('Enter optional description…', '输入可选描述…')}
          rows={3}
          className='focus:border-primary border-input bg-card text-foreground mt-2 w-full resize-none rounded border px-3 py-2 text-sm outline-none'
        />
      </div>
    </div>
  );
}
