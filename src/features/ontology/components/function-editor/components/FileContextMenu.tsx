'use client';

import { Item, Menu } from 'react-contexify';
import 'react-contexify/dist/ReactContexify.css';

export const FILE_CONTEXT_MENU_ID = 'file-tree-context-menu';

interface FileContextMenuProps {
  onNewFile: () => void;
  onNewFolder: () => void;
  onRename: () => void;
  onDelete: () => void;
  onCopy: () => void;
  onCut: () => void;
  onPaste: () => void;
  canPaste: boolean;
  isEmptyArea: boolean;
  onNewReadOnlyFunction: () => void;
  onNewEditFunction: () => void;
}

export function FileContextMenu({
  onNewFile,
  onNewFolder,
  onRename,
  onDelete,
  onCopy,
  onCut,
  onPaste,
  canPaste,
  isEmptyArea,
  onNewReadOnlyFunction,
  onNewEditFunction
}: FileContextMenuProps) {
  return (
    <Menu
      id={FILE_CONTEXT_MENU_ID}
      className='min-w-[160px] rounded border border-slate-300 bg-white shadow-md'
    >
      <Item
        onClick={onNewReadOnlyFunction}
        className='flex items-center gap-2 px-3 py-px text-xs text-slate-700 hover:bg-slate-100'
      >
        <i className='codicon codicon-symbol-method text-xs' />
        <span>新建只读函数</span>
      </Item>
      <Item
        onClick={onNewEditFunction}
        className='flex items-center gap-2 px-3 py-px text-xs text-slate-700 hover:bg-slate-100'
      >
        <i className='codicon codicon-edit text-xs' />
        <span>新建编辑函数</span>
      </Item>

      <div className='border-t border-slate-200' />

      <Item
        onClick={onNewFile}
        className='flex items-center gap-2 px-3 py-px text-xs text-slate-700 hover:bg-slate-100'
      >
        <i className='codicon codicon-new-file text-xs' />
        <span>新建文件</span>
      </Item>
      <Item
        onClick={onNewFolder}
        className='flex items-center gap-2 px-3 py-px text-xs text-slate-700 hover:bg-slate-100'
      >
        <i className='codicon codicon-new-folder text-xs' />
        <span>新建文件夹</span>
      </Item>

      {!isEmptyArea && (
        <>
          <div className='border-t border-slate-200' />

          <Item
            onClick={onCut}
            className='flex items-center gap-2 px-3 py-px text-xs text-slate-700 hover:bg-slate-100'
          >
            <i className='codicon codicon-clippy text-xs' />
            <span>剪切</span>
          </Item>

          <Item
            onClick={onCopy}
            className='flex items-center gap-2 px-3 py-px text-xs text-slate-700 hover:bg-slate-100'
          >
            <i className='codicon codicon-copy text-xs' />
            <span>复制</span>
          </Item>

          <Item
            onClick={onPaste}
            disabled={!canPaste}
            className={`flex items-center gap-2 px-3 py-px text-xs ${
              canPaste
                ? 'text-slate-700 hover:bg-slate-100'
                : 'cursor-not-allowed text-slate-300'
            }`}
          >
            <i className='codicon codicon-clippy text-xs' />
            <span>粘贴</span>
          </Item>

          <div className='border-t border-slate-200' />

          <Item
            onClick={onRename}
            className='flex items-center gap-2 px-3 py-px text-xs text-slate-700 hover:bg-slate-100'
          >
            <i className='codicon codicon-edit text-xs' />
            <span>重命名</span>
          </Item>

          <div className='border-t border-slate-200' />

          <Item
            onClick={onDelete}
            className='flex items-center gap-2 px-3 py-px text-xs text-red-600 hover:bg-red-50'
          >
            <i className='codicon codicon-trash text-xs' />
            <span>删除</span>
          </Item>
        </>
      )}
    </Menu>
  );
}
