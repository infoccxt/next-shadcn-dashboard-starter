'use client';

import { forwardRef } from 'react';
import type { NodeRendererProps } from 'react-arborist';
import type { FileNode as FileNodeType } from '../types';

interface FileNodeProps extends NodeRendererProps<FileNodeType> {
  onContextMenuTrigger?: (event: React.MouseEvent, nodeId: string) => void;
  getFileStatus?: (nodeId: string) => 'modified' | 'untracked' | null;
}

export const FileNode = forwardRef<HTMLDivElement, FileNodeProps>(
  ({ node, style, dragHandle, onContextMenuTrigger, getFileStatus }, ref) => {
    const isFolder = node.data.type === 'folder';
    const indent = node.level * 12;
    const fileStatus =
      !isFolder && getFileStatus ? getFileStatus(node.id) : null;

    const getFileIcon = () => {
      if (isFolder) {
        return node.isOpen
          ? 'codicon-folder-opened text-blue-500'
          : 'codicon-folder text-slate-500';
      }
      const fileName = node.data.name.toLowerCase();
      if (fileName.endsWith('.ts') || fileName.endsWith('.tsx')) {
        return 'codicon-symbol-namespace text-blue-600';
      }
      if (fileName.endsWith('.md')) {
        return 'codicon-book text-slate-600';
      }
      if (fileName.endsWith('.json')) {
        return 'codicon-settings-gear text-yellow-600';
      }
      if (fileName.endsWith('.js') || fileName.endsWith('.jsx')) {
        return 'codicon-symbol-namespace text-yellow-500';
      }
      return 'codicon-file-code text-slate-600';
    };

    return (
      <div
        ref={ref}
        style={style}
        className={`flex cursor-pointer items-center px-2 py-1 text-xs ${
          node.isSelected
            ? 'bg-blue-50 text-blue-700'
            : 'text-slate-800 hover:bg-slate-100'
        }`}
        onClick={() => {
          if (isFolder) {
            node.toggle();
          } else {
            node.select();
          }
        }}
        onDoubleClick={() => {
          if (!isFolder) {
            node.edit();
          }
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          e.stopPropagation();
          node.select();
          onContextMenuTrigger?.(e, node.id);
        }}
        {...dragHandle}
      >
        <div
          className='flex min-w-0 flex-1 items-center gap-1.5 pl-2'
          style={{ paddingLeft: `${indent + 8}px` }}
        >
          {isFolder && (
            <i
              className={`codicon ${node.isOpen ? 'codicon-chevron-down' : 'codicon-chevron-right'} text-[10px] text-slate-500`}
            />
          )}
          <i className={`codicon ${getFileIcon()} text-base`} />
          {node.isEditing ? (
            <input
              type='text'
              defaultValue={node.data.name}
              onFocus={(e) => {
                const value = e.target.value;
                const dotIndex = value.lastIndexOf('.');
                if (dotIndex > 0) {
                  e.target.setSelectionRange(0, dotIndex);
                } else {
                  e.target.select();
                }
              }}
              onBlur={(e) => {
                const newName = e.target.value.trim();
                if (newName && newName !== node.data.name) {
                  node.submit(newName);
                } else {
                  node.reset();
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const newName = e.currentTarget.value.trim();
                  if (newName && newName !== node.data.name) {
                    node.submit(newName);
                  } else {
                    node.reset();
                  }
                } else if (e.key === 'Escape') {
                  node.reset();
                }
              }}
              autoFocus
              className='flex-1 rounded border border-blue-500 bg-white px-1 py-0.5 text-xs outline-none'
            />
          ) : (
            <>
              <span className='min-w-0 flex-1 truncate'>{node.data.name}</span>
              {fileStatus && (
                <span
                  className={`mr-1 ml-auto shrink-0 text-[10px] font-medium ${
                    fileStatus === 'modified'
                      ? 'text-orange-600'
                      : 'text-green-600'
                  }`}
                >
                  {fileStatus === 'modified' ? 'M' : 'U'}
                </span>
              )}
            </>
          )}
        </div>
      </div>
    );
  }
);

FileNode.displayName = 'FileNode';
