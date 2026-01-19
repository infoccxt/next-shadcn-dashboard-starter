'use client';

import { useRef, useState } from 'react';
import { Tree, type TreeApi } from 'react-arborist';
import { useContextMenu } from 'react-contexify';
import type { FileNode as FileNodeType } from '../types';
import { FileNode } from '../components/FileNode';
import {
  FileContextMenu,
  FILE_CONTEXT_MENU_ID
} from '../components/FileContextMenu';
import {
  READONLY_FUNCTION_TEMPLATE,
  EDIT_FUNCTION_TEMPLATE
} from '../constants/templates';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';

interface FilesPanelProps {
  branch: string;
  files: FileNodeType[];
  selectedFile: string;
  onSelectFile: (path: string) => void;
  onFilesChange: (files: FileNodeType[]) => void;
  getFileStatus?: (nodeId: string) => 'modified' | 'untracked' | null;
  onInitializeFileContent?: (path: string, content: string) => void;
}

export function FilesPanel({
  files,
  onSelectFile,
  onFilesChange,
  getFileStatus,
  onInitializeFileContent
}: FilesPanelProps) {
  const treeRef = useRef<TreeApi<FileNodeType> | null>(null);
  const { show } = useContextMenu({ id: FILE_CONTEXT_MENU_ID });

  const [clipboard, setClipboard] = useState<{
    node: FileNodeType;
    operation: 'copy' | 'cut';
  } | null>(null);
  const [contextNodeId, setContextNodeId] = useState<string | null>(null);

  const getNodePath = (
    nodes: FileNodeType[],
    id: string,
    currentPath = ''
  ): string => {
    for (const node of nodes) {
      const path = currentPath ? `${currentPath}/${node.name}` : node.name;
      if (node.id === id) return path;
      if (node.children) {
        const found = getNodePath(node.children, id, path);
        if (found) return found;
      }
    }
    return '';
  };

  const findNodeById = (
    nodes: FileNodeType[],
    id: string
  ): FileNodeType | null => {
    for (const node of nodes) {
      if (node.id === id) return node;
      if (node.children) {
        const found = findNodeById(node.children, id);
        if (found) return found;
      }
    }
    return null;
  };

  const removeNode = (
    nodes: FileNodeType[],
    targetId: string
  ): FileNodeType[] => {
    return nodes
      .filter((node) => node.id !== targetId)
      .map((node) => {
        if (node.children) {
          return {
            ...node,
            children: removeNode(node.children, targetId)
          };
        }
        return node;
      });
  };

  const addNodeToFolder = (
    nodes: FileNodeType[],
    folderId: string,
    newNode: FileNodeType
  ): FileNodeType[] => {
    return nodes.map((node) => {
      if (node.id === folderId && node.type === 'folder') {
        return {
          ...node,
          children: [...(node.children || []), newNode]
        };
      }
      if (node.children) {
        return {
          ...node,
          children: addNodeToFolder(node.children, folderId, newNode)
        };
      }
      return node;
    });
  };

  const handleNewFile = () => {
    const newFile: FileNodeType = {
      id: `file-${crypto.randomUUID()}`,
      name: 'untitled.ts',
      type: 'file'
    };

    let updatedFiles: FileNodeType[];
    if (contextNodeId) {
      const contextNode = findNodeById(files, contextNodeId);
      if (contextNode && contextNode.type === 'folder') {
        updatedFiles = addNodeToFolder(files, contextNodeId, newFile);
      } else {
        updatedFiles = [...files, newFile];
      }
    } else {
      updatedFiles = [...files, newFile];
    }

    onFilesChange(updatedFiles);

    setTimeout(() => {
      if (treeRef.current) {
        const node = treeRef.current.get(newFile.id);
        if (node) {
          node.select();
          treeRef.current.edit(newFile.id);
        }
      }
    }, 100);
  };

  const handleNewFolder = () => {
    const newFolder: FileNodeType = {
      id: `folder-${crypto.randomUUID()}`,
      name: 'untitled',
      type: 'folder',
      children: []
    };

    let updatedFiles: FileNodeType[];
    if (contextNodeId) {
      const contextNode = findNodeById(files, contextNodeId);
      if (contextNode && contextNode.type === 'folder') {
        updatedFiles = addNodeToFolder(files, contextNodeId, newFolder);
      } else {
        updatedFiles = [...files, newFolder];
      }
    } else {
      updatedFiles = [...files, newFolder];
    }

    onFilesChange(updatedFiles);

    setTimeout(() => {
      if (treeRef.current) {
        const node = treeRef.current.get(newFolder.id);
        if (node) {
          node.select();
          treeRef.current.edit(newFolder.id);
        }
      }
    }, 100);
  };

  const handleRename = () => {
    if (!treeRef.current) return;
    const selectedNode = treeRef.current.selectedNodes[0];
    if (!selectedNode) return;
    treeRef.current.edit(selectedNode.id);
  };

  const handleDelete = () => {
    if (!treeRef.current) return;
    const selectedNode = treeRef.current.selectedNodes[0];
    if (!selectedNode) return;
    const updatedFiles = removeNode(files, selectedNode.id);
    onFilesChange(updatedFiles);
  };

  const handleRenameSubmit = (nodeId: string, newName: string) => {
    if (!newName.trim()) return;

    const updateNodeName = (
      nodes: FileNodeType[],
      targetId: string,
      name: string
    ): FileNodeType[] => {
      return nodes.map((node) => {
        if (node.id === targetId) {
          return { ...node, name };
        }
        if (node.children) {
          return {
            ...node,
            children: updateNodeName(node.children, targetId, name)
          };
        }
        return node;
      });
    };

    const updatedFiles = updateNodeName(files, nodeId, newName);
    onFilesChange(updatedFiles);

    const newPath = getNodePath(updatedFiles, nodeId);
    if (newPath) {
      onSelectFile(newPath);

      const lowerName = newName.toLowerCase();
      const node = findNodeById(updatedFiles, nodeId);
      if (
        node &&
        node.type === 'file' &&
        newName.endsWith('.ts') &&
        onInitializeFileContent
      ) {
        if (lowerName.includes('readonly')) {
          onInitializeFileContent(newPath, READONLY_FUNCTION_TEMPLATE);
        } else if (lowerName.includes('edit')) {
          onInitializeFileContent(newPath, EDIT_FUNCTION_TEMPLATE);
        }
      }
    }
  };

  const handleMove = ({
    dragIds,
    parentId
  }: {
    dragIds: string[];
    parentId: string | null;
    index: number;
  }) => {
    const moveNode = (
      nodes: FileNodeType[],
      nodeId: string,
      newParentId: string | null
    ): FileNodeType[] => {
      let movedNode: FileNodeType | null = null;

      const removeFromTree = (items: FileNodeType[]): FileNodeType[] => {
        return items
          .filter((item) => {
            if (item.id === nodeId) {
              movedNode = item;
              return false;
            }
            return true;
          })
          .map((item) => {
            if (item.children) {
              return { ...item, children: removeFromTree(item.children) };
            }
            return item;
          });
      };

      const addToParent = (items: FileNodeType[]): FileNodeType[] => {
        if (!movedNode) return items;

        if (newParentId === null) {
          return [...items, movedNode];
        }

        return items.map((item) => {
          if (item.id === newParentId && item.type === 'folder') {
            return {
              ...item,
              children: [...(item.children || []), movedNode!]
            };
          }
          if (item.children) {
            return { ...item, children: addToParent(item.children) };
          }
          return item;
        });
      };

      let result = removeFromTree(nodes);
      result = addToParent(result);
      return result;
    };

    if (dragIds.length > 0) {
      const updatedFiles = moveNode(files, dragIds[0], parentId);
      onFilesChange(updatedFiles);
    }
  };

  const handleToolbarNewFile = () => {
    const newFile: FileNodeType = {
      id: `file-${crypto.randomUUID()}`,
      name: 'untitled.ts',
      type: 'file'
    };
    onFilesChange([...files, newFile]);

    setTimeout(() => {
      if (treeRef.current) {
        const node = treeRef.current.get(newFile.id);
        if (node) {
          node.select();
          treeRef.current.edit(newFile.id);
        }
      }
    }, 100);
  };

  const handleToolbarNewFolder = () => {
    const newFolder: FileNodeType = {
      id: `folder-${crypto.randomUUID()}`,
      name: 'untitled',
      type: 'folder',
      children: []
    };
    onFilesChange([...files, newFolder]);

    setTimeout(() => {
      if (treeRef.current) {
        const node = treeRef.current.get(newFolder.id);
        if (node) {
          node.select();
          treeRef.current.edit(newFolder.id);
        }
      }
    }, 100);
  };

  const handleToolbarDelete = () => {
    if (!treeRef.current) return;
    const selectedNode = treeRef.current.selectedNodes[0];
    if (!selectedNode) return;
    const updatedFiles = removeNode(files, selectedNode.id);
    onFilesChange(updatedFiles);
  };

  const handleNewReadOnlyFunction = () => {
    const newFile: FileNodeType = {
      id: `file-${crypto.randomUUID()}`,
      name: 'myFunction.ts',
      type: 'file'
    };

    let updatedFiles: FileNodeType[];
    if (contextNodeId) {
      const contextNode = findNodeById(files, contextNodeId);
      if (contextNode && contextNode.type === 'folder') {
        updatedFiles = addNodeToFolder(files, contextNodeId, newFile);
      } else {
        updatedFiles = [...files, newFile];
      }
    } else {
      updatedFiles = [...files, newFile];
    }

    onFilesChange(updatedFiles);

    const newPath = getNodePath(updatedFiles, newFile.id);
    if (newPath && onInitializeFileContent) {
      onInitializeFileContent(newPath, READONLY_FUNCTION_TEMPLATE);
    }

    setTimeout(() => {
      if (treeRef.current) {
        const node = treeRef.current.get(newFile.id);
        if (node) {
          node.select();
          treeRef.current.edit(newFile.id);
        }
      }
    }, 100);
  };

  const handleNewEditFunction = () => {
    const newFile: FileNodeType = {
      id: `file-${crypto.randomUUID()}`,
      name: 'myEditFunction.ts',
      type: 'file'
    };

    let updatedFiles: FileNodeType[];
    if (contextNodeId) {
      const contextNode = findNodeById(files, contextNodeId);
      if (contextNode && contextNode.type === 'folder') {
        updatedFiles = addNodeToFolder(files, contextNodeId, newFile);
      } else {
        updatedFiles = [...files, newFile];
      }
    } else {
      updatedFiles = [...files, newFile];
    }

    onFilesChange(updatedFiles);

    const newPath = getNodePath(updatedFiles, newFile.id);
    if (newPath && onInitializeFileContent) {
      onInitializeFileContent(newPath, EDIT_FUNCTION_TEMPLATE);
    }

    setTimeout(() => {
      if (treeRef.current) {
        const node = treeRef.current.get(newFile.id);
        if (node) {
          node.select();
          treeRef.current.edit(newFile.id);
        }
      }
    }, 100);
  };

  const handleCopy = () => {
    if (!contextNodeId) return;
    const node = findNodeById(files, contextNodeId);
    if (node) {
      setClipboard({ node, operation: 'copy' });
    }
  };

  const handleCut = () => {
    if (!contextNodeId) return;
    const node = findNodeById(files, contextNodeId);
    if (node) {
      setClipboard({ node, operation: 'cut' });
    }
  };

  const handlePaste = () => {
    if (!clipboard || !contextNodeId) return;

    const targetNode = findNodeById(files, contextNodeId);
    if (!targetNode) return;

    const pasteIntoFolder = targetNode.type === 'folder' ? targetNode.id : null;

    const newNode: FileNodeType = {
      ...clipboard.node,
      id: `${clipboard.node.type}-${crypto.randomUUID()}`,
      name:
        clipboard.operation === 'copy'
          ? `${clipboard.node.name.replace(/(\.[^.]+)?$/, ' copy$1')}`
          : clipboard.node.name
    };

    if (clipboard.operation === 'cut') {
      const withoutOld = removeNode(files, clipboard.node.id);
      const withNew = pasteIntoFolder
        ? addNodeToFolder(withoutOld, pasteIntoFolder, newNode)
        : [...withoutOld, newNode];
      onFilesChange(withNew);
      setClipboard(null);
    } else {
      const withNew = pasteIntoFolder
        ? addNodeToFolder(files, pasteIntoFolder, newNode)
        : [...files, newNode];
      onFilesChange(withNew);
    }
  };

  const handleContextMenu = (event: React.MouseEvent, nodeId: string) => {
    setContextNodeId(nodeId);
    if (treeRef.current) {
      const node = treeRef.current.get(nodeId);
      if (node) {
        node.select();
      }
    }
    show({ event });
  };

  const handleEmptyAreaContextMenu = (event: React.MouseEvent) => {
    setContextNodeId(null);
    show({ event });
  };

  return (
    <div className='flex h-full flex-col'>
      <div className='flex h-10 items-center justify-between border-b border-slate-200 px-4'>
        <div className='text-xs leading-none font-semibold tracking-wide text-slate-500 uppercase'>
          资源管理器
        </div>
        <div className='flex items-center gap-1'>
          <button
            onClick={handleToolbarNewFile}
            className='flex h-7 w-7 items-center justify-center rounded text-slate-600 hover:bg-slate-100'
            title='新建文件'
          >
            <i className='codicon codicon-new-file text-sm' />
          </button>
          <button
            onClick={handleToolbarNewFolder}
            className='flex h-7 w-7 items-center justify-center rounded text-slate-600 hover:bg-slate-100'
            title='新建文件夹'
          >
            <i className='codicon codicon-new-folder text-sm' />
          </button>
          <button
            onClick={() => onFilesChange(files)}
            className='flex h-7 w-7 items-center justify-center rounded text-slate-600 hover:bg-slate-100'
            title='刷新'
          >
            <i className='codicon codicon-refresh text-sm' />
          </button>
          <button
            onClick={handleToolbarDelete}
            className='flex h-7 w-7 items-center justify-center rounded text-slate-600 hover:bg-slate-100'
            title='删除'
          >
            <i className='codicon codicon-trash text-sm' />
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className='flex h-7 w-7 items-center justify-center rounded text-slate-600 hover:bg-slate-100'
                title='更多'
              >
                <i className='codicon codicon-ellipsis text-sm' />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' className='min-w-[160px]'>
              <DropdownMenuItem onClick={handleNewReadOnlyFunction}>
                <i className='codicon codicon-symbol-method mr-2 text-sm' />
                <span>新建只读函数</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleNewEditFunction}>
                <i className='codicon codicon-edit mr-2 text-sm' />
                <span>新建编辑函数</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div
        className='flex-1 overflow-hidden'
        onContextMenu={handleEmptyAreaContextMenu}
      >
        <Tree
          ref={treeRef}
          data={files}
          openByDefault={false}
          width='100%'
          indent={12}
          rowHeight={24}
          overscanCount={10}
          disableDrag={false}
          disableDrop={false}
          onMove={handleMove}
          onSelect={(nodes) => {
            if (nodes.length > 0) {
              const node = nodes[0];
              if (node.data.type === 'file') {
                const path = getNodePath(files, node.id);
                onSelectFile(path);
              }
            }
          }}
          onRename={({ id, name }) => handleRenameSubmit(id, name)}
        >
          {(props) => (
            <FileNode
              {...props}
              onContextMenuTrigger={handleContextMenu}
              getFileStatus={getFileStatus}
            />
          )}
        </Tree>
      </div>

      <FileContextMenu
        onNewFile={handleNewFile}
        onNewFolder={handleNewFolder}
        onRename={handleRename}
        onDelete={handleDelete}
        onCopy={handleCopy}
        onCut={handleCut}
        onPaste={handlePaste}
        canPaste={clipboard !== null}
        isEmptyArea={contextNodeId === null}
        onNewReadOnlyFunction={handleNewReadOnlyFunction}
        onNewEditFunction={handleNewEditFunction}
      />
    </div>
  );
}
