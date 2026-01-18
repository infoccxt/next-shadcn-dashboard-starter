'use client';

import Link from 'next/link';
import type { ComponentType, SVGProps } from 'react';
import { useState } from 'react';
import {
  DocumentIcon,
  FolderIcon,
  EllipsisVerticalIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

type FileItem = {
  id: string;
  name: string;
  type: 'file' | 'folder' | 'dataset';
  lastUpdated: string;
  tags?: string[];
  resourceType?: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
};

type ProjectFilesSectionProps = {
  activeTab: string;
  activeTabLabel?: string;
  files: FileItem[];
  projectId: string;
  selectedFileId?: string;
  onSelectFile: (file: FileItem) => void;
  onOpenDataset: (datasetId: string) => void;
  onOpenResource: (file: FileItem) => void;
  onRenameFile: (fileId: string, name: string) => void;
  onNewClick: () => void;
};

export function ProjectFilesSection({
  activeTab,
  activeTabLabel,
  files,
  projectId,
  selectedFileId,
  onSelectFile,
  onOpenDataset,
  onOpenResource,
  onRenameFile,
  onNewClick
}: ProjectFilesSectionProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [renamingFile, setRenamingFile] = useState<FileItem | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const resolveResourceType = (file: FileItem) => {
    if (file.resourceType) return file.resourceType;
    if (file.type === 'folder') return 'Folder';
    if (file.type === 'dataset') return 'Dataset';
    return 'File';
  };
  const getResourceHref = (file: FileItem) => {
    if (file.type === 'dataset') {
      return `/app/projects/${projectId}/datasets/${file.id}`;
    }
    if (file.resourceType === 'Pipeline Builder') {
      return `/app/projects/${projectId}/pipelines/${file.id}`;
    }
    if (file.resourceType === 'Vertex Graph') {
      return `/app/projects/${projectId}/vertex-graphs/${file.id}`;
    }
    if (file.resourceType === 'AIP Logic') {
      return `/app/projects/${projectId}/aip-logic/${file.id}`;
    }
    if (file.resourceType === 'Workshop Module') {
      return `/app/projects/${projectId}/workshop/${file.id}`;
    }
    return null;
  };

  if (activeTab !== 'files') {
    return (
      <div className='border-border bg-card flex min-h-[400px] items-center justify-center rounded-xl border'>
        <p className='text-muted-foreground text-sm'>
          {(activeTabLabel || activeTab) + ' content coming soon...'}
        </p>
      </div>
    );
  }

  if (files.length === 0) {
    return (
      <div className='border-border bg-card flex min-h-[400px] flex-col items-center justify-center rounded-xl border'>
        <FolderIcon className='text-muted-foreground/60 h-16 w-16' />
        <p className='text-muted-foreground mt-4 text-sm font-medium'>
          This project is empty
        </p>
        <button
          onClick={onNewClick}
          className='bg-primary text-primary-foreground hover:bg-primary/90 mt-4 rounded-md px-4 py-2 text-sm font-medium shadow'
        >
          + New
        </button>
      </div>
    );
  }

  return (
    <div className='border-border bg-card overflow-hidden rounded-xl border shadow-sm'>
      <div className='overflow-x-auto'>
        <table className='text-muted-foreground min-w-full text-left text-xs'>
          <thead className='bg-muted text-muted-foreground text-[11px] uppercase'>
            <tr>
              <th className='px-4 py-3 font-semibold'>NAME</th>
              <th className='px-4 py-3 font-semibold'>TYPE</th>
              <th className='px-4 py-3 font-semibold'>LAST UPDATED</th>
              <th className='px-4 py-3 font-semibold'>TAGS</th>
              <th className='px-4 py-3 font-semibold' />
            </tr>
          </thead>
          <tbody>
            {files.map((file) => {
              const resourceHref = getResourceHref(file);
              const resourceLabel = resolveResourceType(file);
              return (
                <tr
                  key={file.id}
                  onClick={() => onSelectFile(file)}
                  className={`border-border hover:bg-muted cursor-pointer border-t transition-colors ${
                    selectedFileId === file.id ? 'bg-primary/10' : 'bg-card'
                  }`}
                  onDoubleClick={() => {
                    if (!resourceHref) return;
                    if (file.type === 'dataset') {
                      onOpenDataset(file.id);
                      return;
                    }
                    onOpenResource(file);
                  }}
                >
                  <td className='px-4 py-3'>
                    <div className='flex items-center gap-2'>
                      {(() => {
                        const Icon =
                          file.icon ||
                          (file.type === 'folder' ? FolderIcon : DocumentIcon);
                        return (
                          <Icon className='text-muted-foreground h-4 w-4' />
                        );
                      })()}
                      {resourceHref ? (
                        <Link
                          href={resourceHref}
                          className='text-foreground hover:text-primary text-sm font-medium'
                          onClick={(e) => e.stopPropagation()}
                        >
                          {file.name}
                        </Link>
                      ) : (
                        <span className='text-foreground text-sm font-medium'>
                          {file.name}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className='text-muted-foreground px-4 py-3 text-sm'>
                    {resourceLabel}
                  </td>
                  <td className='text-muted-foreground px-4 py-3 text-sm'>
                    {file.lastUpdated}
                  </td>
                  <td className='px-4 py-3'>
                    {file.tags && file.tags.length > 0 ? (
                      <div className='flex gap-1'>
                        {file.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className='bg-muted text-foreground rounded-full px-2 py-0.5 text-[10px]'
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className='text-muted-foreground'>—</span>
                    )}
                  </td>
                  <td className='relative px-4 py-3 text-right'>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenMenuId(openMenuId === file.id ? null : file.id);
                      }}
                      className='text-muted-foreground hover:bg-muted hover:text-foreground rounded-md p-1.5'
                    >
                      <EllipsisVerticalIcon className='h-4 w-4' />
                    </button>
                    {openMenuId === file.id && (
                      <>
                        <div
                          className='fixed inset-0 z-20'
                          onClick={() => setOpenMenuId(null)}
                        />
                        <div className='border-border bg-card text-foreground absolute top-10 right-4 z-30 w-56 rounded-md border py-1 text-left text-xs shadow-lg'>
                          <button
                            onClick={() => {
                              onOpenResource(file);
                              setOpenMenuId(null);
                            }}
                            className='hover:bg-muted flex w-full items-center gap-2 px-3 py-2'
                          >
                            Open
                          </button>
                          <div className='border-border border-t' />
                          <button
                            onClick={() => {
                              setRenamingFile(file);
                              setRenameValue(file.name);
                              setOpenMenuId(null);
                            }}
                            className='hover:bg-muted flex w-full items-center gap-2 px-3 py-2'
                          >
                            Rename
                          </button>
                          <button className='hover:bg-muted flex w-full items-center gap-2 px-3 py-2'>
                            Move...
                          </button>
                          <button className='hover:bg-muted flex w-full items-center gap-2 px-3 py-2'>
                            Copy link
                          </button>
                          <button className='hover:bg-muted flex w-full items-center gap-2 px-3 py-2'>
                            Copy RID
                          </button>
                          <div className='border-border border-t' />
                          <button className='hover:bg-muted flex w-full items-center gap-2 px-3 py-2'>
                            Request additional access
                          </button>
                          <button className='hover:bg-muted flex w-full items-center gap-2 px-3 py-2'>
                            Edit requirements...
                          </button>
                          <button className='text-muted-foreground flex w-full items-center gap-2 px-3 py-2'>
                            Add tags...
                          </button>
                          <div className='border-border border-t' />
                          <button className='flex w-full items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50'>
                            Move to trash...
                          </button>
                        </div>
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {renamingFile && (
        <div className='fixed inset-0 z-40 flex items-center justify-center bg-black/40 px-4'>
          <div className='border-border bg-card w-full max-w-md rounded-lg border p-5 shadow-xl'>
            <div className='flex items-center justify-between'>
              <h3 className='text-foreground text-sm font-semibold'>Rename</h3>
              <button
                onClick={() => setRenamingFile(null)}
                className='text-muted-foreground hover:bg-muted rounded p-1'
              >
                <XMarkIcon className='h-4 w-4' />
              </button>
            </div>
            <div className='mt-4'>
              <label className='text-muted-foreground text-xs font-medium'>
                New name
              </label>
              <input
                value={renameValue}
                onChange={(e) => setRenameValue(e.target.value)}
                className='border-border bg-background text-foreground focus:border-primary mt-2 w-full rounded-md border px-3 py-2 text-sm outline-none'
              />
            </div>
            <div className='mt-4 flex justify-end gap-2'>
              <button
                onClick={() => setRenamingFile(null)}
                className='border-border bg-card text-foreground hover:bg-muted rounded-md border px-3 py-1.5 text-xs font-medium'
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!renamingFile) return;
                  onRenameFile(
                    renamingFile.id,
                    renameValue.trim() || renamingFile.name
                  );
                  setRenamingFile(null);
                }}
                className='bg-primary text-primary-foreground hover:bg-primary/90 rounded-md px-3 py-1.5 text-xs font-medium shadow-sm'
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
