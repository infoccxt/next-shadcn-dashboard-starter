'use client';

import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import {
  ArrowDownIcon,
  ArrowUpIcon,
  BeakerIcon,
  BoltIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  CodeBracketIcon,
  DocumentTextIcon,
  PlayIcon,
  EllipsisHorizontalIcon,
  FolderIcon,
  MagnifyingGlassIcon,
  PencilSquareIcon,
  PlusIcon,
  StopIcon,
  TrashIcon
} from '@heroicons/react/24/outline';

import { useI18n } from '@/components/shared/i18n-provider';

type CellType = 'markdown' | 'code';
type NotebookCell = {
  id: string;
  type: CellType;
  title?: string;
  content: string;
  output?: string;
  executionCount?: number;
  collapsed?: boolean;
};

type LeftRail = 'files' | 'imports' | 'source-control';
type BottomTab =
  | 'problems'
  | 'tests'
  | 'file-changes'
  | 'task-runner'
  | 'functions';

const initialIndexTs = `import { Double, Function, IRange, Timestamp, TwoDimensionalAggregation } from "@foundry/functions-api";
import { Clinic, Objects } from "@foundry/ontology-api";

export class MyFunctions {
  @Function()
  public async calculateDaysSalesOutstanding(clinic?: Clinic): Promise<Double> {
    const [totalBilledByMonth, totalRevenueByMonth] = await this.groupFinancialData(clinic);
    const startingRevenue = totalBilledByMonth.buckets[0].value;
    return this.countbackDaysSalesOutstandingEquation(startingRevenue, totalRevenueByMonth);
  }

  private async groupFinancialData(clinic?: Clinic) {
    let financials = Objects.search().financial();
    if (clinic) {
      financials = financials.filter((val) => val.clinicName.exactMatch(clinic.clinicName));
    }
    const totalBilledByMonth = await financials.groupBy((val) => val.month.byMonth()).sum((val) => val.amountBilled);
    const totalRevenueByMonth = await financials.groupBy((val) => val.month.byMonth()).sum((val) => val.revenueCollected);
    totalRevenueByMonth.buckets.reverse(); // Group by sorts ascending but we want descending
    totalBilledByMonth.buckets.reverse();
    return [totalBilledByMonth, totalRevenueByMonth];
  }

  private countbackDaysSalesOutstandingEquation(
    startingRevenue: number,
    totalRevenueByMonth: TwoDimensionalAggregation<IRange<Timestamp>, Double>
  ) {
    let dso = 0;
    for (const bucket of totalRevenueByMonth.buckets) {
      const daysInMonth = bucket.key.max!.minusDays(1).getDayOfMonth();
      if (bucket.value < startingRevenue) {
        dso += daysInMonth;
      } else {
        dso += (startingRevenue / bucket.value) * daysInMonth;
        break;
      }
      startingRevenue -= bucket.value;
    }
    return dso;
  }
}
`;

const initialNotebook: NotebookCell[] = [
  {
    id: 'md-1',
    type: 'markdown',
    title: 'Use case',
    content:
      '# Speedrun: Your first Ontology Function\n\n我们要计算 DSO（Days Sales Outstanding）来衡量医院的账单回款速度。\n\n- 需要对 **Ontology Objects** 进行筛选、聚合和“按月倒推”的行级计算\n- 适合用 **Functions on Objects（TypeScript）** 实现，并在 Workshop 里复用'
  },
  {
    id: 'code-1',
    type: 'code',
    title: 'index.ts',
    content: initialIndexTs
  },
  {
    id: 'md-2',
    type: 'markdown',
    title: 'Next',
    content:
      '## 下一步\n\n1. 在 **Resource imports** 导入 Ontology（Financial/Clinic 等）\n2. 在底部 **Functions** 面板选择 `calculateDaysSalesOutstanding` 并运行 Live View\n3. Commit 后 **Tag version** 发布供 Workshop 使用'
  }
];

function uid() {
  return Math.random().toString(16).slice(2);
}

function renderMarkdown(markdown: string) {
  const lines = markdown.split('\n');
  const nodes: React.ReactElement[] = [];
  let listItems: string[] = [];

  const flushList = (keyBase: string) => {
    if (listItems.length === 0) return;
    nodes.push(
      <ul key={`${keyBase}-ul`} className='list-disc space-y-1 pl-5'>
        {listItems.map((li, idx) => (
          <li key={`${keyBase}-li-${idx}`}>{li}</li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((raw, i) => {
    const line = raw.trimEnd();
    const keyBase = `md-${i}`;

    if (line.startsWith('- ')) {
      listItems.push(line.slice(2));
      return;
    }

    flushList(keyBase);

    if (!line) {
      nodes.push(<div key={`${keyBase}-sp`} className='h-2' />);
      return;
    }

    if (line.startsWith('### ')) {
      nodes.push(
        <h3 key={keyBase} className='text-sm font-semibold text-slate-900'>
          {line.slice(4)}
        </h3>
      );
      return;
    }

    if (line.startsWith('## ')) {
      nodes.push(
        <h2 key={keyBase} className='text-base font-semibold text-slate-900'>
          {line.slice(3)}
        </h2>
      );
      return;
    }

    if (line.startsWith('# ')) {
      nodes.push(
        <h1 key={keyBase} className='text-lg font-semibold text-slate-900'>
          {line.slice(2)}
        </h1>
      );
      return;
    }

    nodes.push(
      <p key={keyBase} className='text-sm text-slate-700'>
        {line}
      </p>
    );
  });

  flushList('md-last');
  return <div className='space-y-2'>{nodes}</div>;
}

export function FunctionNotebookEditor({
  mode,
  functionId
}: {
  mode: 'new' | 'existing';
  functionId?: string;
}) {
  const { t } = useI18n();
  const [leftRail, setLeftRail] = useState<LeftRail>('files');
  const [bottomTab, setBottomTab] = useState<BottomTab>('functions');
  const [selectedFile, setSelectedFile] = useState<
    'notebook' | 'README.md' | 'functions-typescript/index.ts'
  >('notebook');

  const [commitMessage, setCommitMessage] = useState('Add DSO function');
  const [branch] = useState('master');

  const [indexTs, setIndexTs] = useState(initialIndexTs);
  const [notebookCells, setNotebookCells] =
    useState<NotebookCell[]>(initialNotebook);
  const [runningCellId, setRunningCellId] = useState<string | null>(null);
  const execCounterRef = useRef(1);
  const [activeCellId, setActiveCellId] = useState<string>(
    initialNotebook[1].id
  );
  const [editingMarkdown, setEditingMarkdown] = useState<
    Record<string, boolean>
  >({
    'md-1': false,
    'md-2': false
  });

  const [importsOpen, setImportsOpen] = useState(false);
  const [importSearch, setImportSearch] = useState('');
  const [importsTab, setImportsTab] = useState<'all' | 'object-types'>('all');
  const [selectedImports, setSelectedImports] = useState<
    Record<string, boolean>
  >({
    Financial: false,
    '[Gena] Financial': true,
    '[Gena] Clinic': true
  });
  const [stagedEdits, setStagedEdits] = useState(0);

  const [runnerFn, setRunnerFn] = useState('calculateDaysSalesOutstanding');
  const [runnerClinic, setRunnerClinic] = useState('');
  const [runnerOutput, setRunnerOutput] = useState<string | null>(null);
  const [openCellMenuId, setOpenCellMenuId] = useState<string | null>(null);

  const repoName =
    mode === 'new'
      ? 'My First Function'
      : functionId === 'calculate-dso'
        ? 'My First Function'
        : 'My First Function';

  const filteredOntologies = useMemo(() => {
    const q = importSearch.toLowerCase().trim();
    const options = ['Financial', '[Gena] Financial', '[Gena] Clinic'];
    if (!q) return options;
    return options.filter((o) => o.toLowerCase().includes(q));
  }, [importSearch]);

  const updateCell = (cellId: string, patch: Partial<NotebookCell>) => {
    setNotebookCells((prev) =>
      prev.map((c) => (c.id === cellId ? { ...c, ...patch } : c))
    );
  };

  const handleRunCell = async (cellId: string) => {
    setRunningCellId(cellId);
    await new Promise((r) => setTimeout(r, 450));
    const exec = execCounterRef.current++;
    setNotebookCells((prev) =>
      prev.map((c) => {
        if (c.id !== cellId) return c;
        const text = c.content;
        if (text.includes('calculateDaysSalesOutstanding')) {
          return {
            ...c,
            executionCount: exec,
            output: '✓ compiled\nDSO = 40.51456310679612'
          };
        }
        return { ...c, executionCount: exec, output: '✓ executed (mock)' };
      })
    );
    setRunningCellId(null);
  };

  const handleRunAll = async () => {
    const codeCells = notebookCells
      .filter((c) => c.type === 'code')
      .map((c) => c.id);
    for (const id of codeCells) {
      // eslint-disable-next-line no-await-in-loop
      await handleRunCell(id);
    }
  };

  const handleRestartKernel = () => {
    execCounterRef.current = 1;
    setRunnerOutput(null);
    setNotebookCells((prev) =>
      prev.map((c) => ({
        ...c,
        output: undefined,
        executionCount: undefined
      }))
    );
  };

  const handleClearOutputs = () => {
    setNotebookCells((prev) =>
      prev.map((c) => ({
        ...c,
        output: undefined
      }))
    );
  };

  const handleRunFunction = async () => {
    setRunnerOutput(null);
    await new Promise((r) => setTimeout(r, 350));
    const base = 40.51456310679612;
    const adjusted = runnerClinic.trim() ? base + 2.13 : base;
    setRunnerOutput(
      `${runnerFn}(${runnerClinic.trim() ? `clinic=${runnerClinic.trim()}` : ''}) → ${adjusted}`
    );
  };

  const addCell = (type: CellType) => {
    const id = `${type}-${uid()}`;
    setNotebookCells((prev) => [
      ...prev,
      {
        id,
        type,
        title: type === 'code' ? 'New code cell' : 'New markdown cell',
        content: type === 'code' ? '// write code here' : '## Notes'
      }
    ]);
  };

  const insertCellAt = (index: number, type: CellType) => {
    const id = `${type}-${uid()}`;
    setNotebookCells((prev) => {
      const next = prev.slice();
      next.splice(index, 0, {
        id,
        type,
        title: type === 'code' ? 'New code cell' : 'New markdown cell',
        content: type === 'code' ? '// write code here' : '## Notes'
      });
      return next;
    });
    if (type === 'markdown') {
      setEditingMarkdown((prev) => ({ ...prev, [id]: true }));
    }
  };

  const moveCell = (index: number, dir: -1 | 1) => {
    setNotebookCells((prev) => {
      const next = prev.slice();
      const target = index + dir;
      if (target < 0 || target >= next.length) return prev;
      const tmp = next[index];
      next[index] = next[target];
      next[target] = tmp;
      return next;
    });
  };

  const deleteCell = (cellId: string) => {
    setNotebookCells((prev) => prev.filter((c) => c.id !== cellId));
    setEditingMarkdown((prev) => {
      const copy = { ...prev };
      delete copy[cellId];
      return copy;
    });
  };

  const toggleCollapse = (cellId: string) => {
    setNotebookCells((prev) =>
      prev.map((c) => (c.id === cellId ? { ...c, collapsed: !c.collapsed } : c))
    );
  };

  const convertCellType = (cellId: string, type: CellType) => {
    setNotebookCells((prev) =>
      prev.map((c) => (c.id === cellId ? { ...c, type } : c))
    );
    if (type === 'markdown') {
      setEditingMarkdown((prev) => ({ ...prev, [cellId]: true }));
    }
  };

  return (
    <div className='flex min-h-screen bg-slate-50 text-slate-900'>
      {/* left rail */}
      <div className='flex w-12 flex-col items-center gap-2 bg-slate-900 py-3 text-slate-200'>
        <button
          type='button'
          onClick={() => setLeftRail('files')}
          className={[
            'rounded-lg p-2 hover:bg-slate-800',
            leftRail === 'files' ? 'bg-slate-800' : ''
          ].join(' ')}
          aria-label='Files'
        >
          <FolderIcon className='h-5 w-5' />
        </button>
        <button
          type='button'
          onClick={() => setLeftRail('imports')}
          className={[
            'rounded-lg p-2 hover:bg-slate-800',
            leftRail === 'imports' ? 'bg-slate-800' : ''
          ].join(' ')}
          aria-label='Resource imports'
        >
          <BoltIcon className='h-5 w-5' />
        </button>
        <button
          type='button'
          onClick={() => setLeftRail('source-control')}
          className={[
            'rounded-lg p-2 hover:bg-slate-800',
            leftRail === 'source-control' ? 'bg-slate-800' : ''
          ].join(' ')}
          aria-label='Source control'
        >
          <PencilSquareIcon className='h-5 w-5' />
        </button>
      </div>

      {/* left panel */}
      <div className='w-[300px] border-r border-slate-200 bg-white'>
        {leftRail === 'files' ? (
          <div className='p-3'>
            <div className='flex items-center justify-between'>
              <p className='text-sm font-semibold text-slate-800'>
                {t('Files', '文件')}
              </p>
              <span className='text-[11px] text-slate-500'>{branch}</span>
            </div>
            <div className='relative mt-2'>
              <MagnifyingGlassIcon className='pointer-events-none absolute top-1/2 left-2 h-4 w-4 -translate-y-1/2 text-slate-400' />
              <input
                placeholder={t('Search file names...', '搜索文件名...')}
                className='focus:border-brand focus:ring-brand/30 w-full rounded-md border border-slate-300 bg-white py-1.5 pr-2 pl-7 text-xs outline-none focus:ring-2'
              />
            </div>
            <div className='mt-3 space-y-1 text-xs'>
              <button
                type='button'
                onClick={() => setSelectedFile('README.md')}
                className={[
                  'flex w-full items-center justify-between rounded px-2 py-1.5 hover:bg-slate-50',
                  selectedFile === 'README.md'
                    ? 'bg-brand/10 text-brand'
                    : 'text-slate-800'
                ].join(' ')}
              >
                <span className='truncate'>README.md</span>
              </button>
              <div className='rounded px-2 py-1.5 text-[11px] font-semibold text-slate-500'>
                functions-typescript
              </div>
              <button
                type='button'
                onClick={() => setSelectedFile('functions-typescript/index.ts')}
                className={[
                  'flex w-full items-center justify-between rounded px-2 py-1.5 hover:bg-slate-50',
                  selectedFile === 'functions-typescript/index.ts'
                    ? 'bg-brand/10 text-brand'
                    : 'text-slate-800'
                ].join(' ')}
              >
                <span className='truncate'>index.ts</span>
              </button>
              <button
                type='button'
                onClick={() => setSelectedFile('notebook')}
                className={[
                  'flex w-full items-center justify-between rounded px-2 py-1.5 hover:bg-slate-50',
                  selectedFile === 'notebook'
                    ? 'bg-brand/10 text-brand'
                    : 'text-slate-800'
                ].join(' ')}
              >
                <span className='truncate'>Notebook</span>
                <span className='rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600'>
                  new
                </span>
              </button>
              <button
                type='button'
                className='mt-2 flex w-full items-center gap-2 rounded border border-slate-200 bg-white px-2 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50'
                onClick={() => setSelectedFile('notebook')}
              >
                <PlusIcon className='h-4 w-4' />
                {t('Add notebook cell', '添加笔记本单元格')}
              </button>
            </div>
          </div>
        ) : leftRail === 'imports' ? (
          <div className='p-3'>
            <div className='flex items-center justify-between'>
              <p className='text-sm font-semibold text-slate-800'>
                {t('Resource imports', '资源导入')}
              </p>
              <button
                className='rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50'
                onClick={() => setImportsOpen(true)}
              >
                {t('Add', '添加')}
              </button>
            </div>
            <p className='mt-2 text-xs text-slate-600'>
              {t(
                '将 Ontology / Object types 导入到仓库，供 TypeScript 代码引用。',
                '将 Ontology / Object types 导入到仓库，供 TypeScript 代码引用。'
              )}
            </p>
            <div className='mt-3 space-y-2'>
              <div className='rounded-lg border border-slate-200 bg-slate-50 px-3 py-2'>
                <p className='text-[11px] font-semibold text-slate-600'>
                  {t('Ontology', '本体')}
                </p>
                <div className='mt-2 space-y-1 text-xs text-slate-800'>
                  {Object.entries(selectedImports)
                    .filter(([, on]) => on)
                    .map(([name]) => (
                      <div
                        key={name}
                        className='flex items-center justify-between'
                      >
                        <span className='truncate'>{name}</span>
                        <CheckCircleIcon className='h-4 w-4 text-emerald-600' />
                      </div>
                    ))}
                </div>
              </div>
              <div className='rounded-lg border border-slate-200 bg-white px-3 py-2'>
                <p className='text-[11px] font-semibold text-slate-600'>
                  {t('Query Functions', '查询函数')}
                </p>
                <p className='mt-1 text-xs text-slate-500'>0</p>
              </div>
              <div className='rounded-lg border border-slate-200 bg-white px-3 py-2'>
                <p className='text-[11px] font-semibold text-slate-600'>
                  {t('Function Interfaces', '函数接口')}
                </p>
                <p className='mt-1 text-xs text-slate-500'>0</p>
              </div>
            </div>
          </div>
        ) : (
          <div className='p-3'>
            <div className='flex items-center justify-between'>
              <p className='text-sm font-semibold text-slate-800'>
                {t('Source control', '源代码控制')}
              </p>
              <span className='text-[11px] text-slate-500'>{branch}</span>
            </div>
            <div className='mt-3 space-y-2'>
              <p className='text-xs font-semibold text-slate-600'>
                {t('Message', '消息')}
              </p>
              <textarea
                value={commitMessage}
                onChange={(e) => setCommitMessage(e.target.value)}
                className='focus:border-brand focus:ring-brand/30 h-20 w-full rounded-md border border-slate-300 bg-white p-2 text-xs outline-none focus:ring-2'
              />
              <button className='bg-brand flex w-full items-center justify-center gap-2 rounded-md px-3 py-2 text-xs font-semibold text-white shadow hover:bg-blue-600'>
                <CheckCircleIcon className='h-4 w-4' />
                {t('Commit', '提交')}
              </button>
              <div className='rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs text-slate-600'>
                {t('Commit 后可点击右上角', '提交后可点击右上角')}{' '}
                <span className='font-semibold'>
                  {t('Tag version', '标记版本')}
                </span>
                。
              </div>
            </div>
          </div>
        )}
      </div>

      {/* main */}
      <div className='flex min-w-0 flex-1 flex-col'>
        <header className='border-b border-slate-200 bg-white px-4 py-3'>
          <div className='flex items-center justify-between gap-3'>
            <div className='min-w-0'>
              <div className='flex items-center gap-2 text-xs text-slate-600'>
                <Link
                  href='/app/ontology-manager#functions'
                  className='text-brand'
                >
                  Ontology Manager
                </Link>
                <span className='text-slate-400'>/</span>
                <span className='truncate'>{repoName}</span>
                <span className='text-slate-400'>/</span>
                <span className='truncate'>
                  {selectedFile === 'notebook' ? 'Notebook' : selectedFile}
                </span>
              </div>
              <div className='mt-1 flex items-center gap-2'>
                <h1 className='truncate text-sm font-semibold text-slate-900'>
                  {mode === 'new'
                    ? t('Create function', '创建函数')
                    : t('Function editor', '函数编辑器')}
                </h1>
                <span className='rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600'>
                  {t('Branch', '分支')} {branch}
                </span>
              </div>
            </div>

            <div className='flex items-center gap-2'>
              <button className='inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50'>
                <BeakerIcon className='h-4 w-4' />
                {t('Test', '测试')}
              </button>
              <div className='relative'>
                <button className='inline-flex items-center gap-2 rounded-md bg-green-600 px-3 py-2 text-xs font-semibold text-white shadow hover:bg-green-700'>
                  {t('Propose changes', '提议更改')}
                  <ChevronDownIcon className='h-4 w-4' />
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className='flex min-h-0 flex-1'>
          <main className='min-w-0 flex-1 overflow-y-auto bg-slate-50 p-4'>
            {selectedFile === 'README.md' ? (
              <div className='app-card p-4'>
                <h2 className='text-lg font-semibold text-slate-900'>
                  TypeScript Functions in Foundry
                </h2>
                <p className='mt-2 text-sm text-slate-700'>
                  这是一个 Functions 仓库（示意）。实际开发时请在{' '}
                  <span className='font-mono'>index.ts</span> 中通过{' '}
                  <span className='font-mono'>@Function()</span>{' '}
                  暴露可调用方法，并使用下方 Functions 面板进行 Live View
                  运行验证。
                </p>
                <div className='mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700'>
                  关键点：
                  <ul className='mt-2 list-disc space-y-1 pl-5'>
                    <li>在 Resource imports 导入 Ontology 资源</li>
                    <li>在 index.ts 写函数（@Function）</li>
                    <li>底部 Functions → Live View 选择函数并 Run</li>
                    <li>Commit → Tag version 发布</li>
                  </ul>
                </div>
              </div>
            ) : selectedFile === 'functions-typescript/index.ts' ? (
              <div className='app-card overflow-hidden'>
                <div className='flex items-center justify-between border-b border-slate-200 bg-slate-50/60 px-4 py-3'>
                  <div className='flex items-center gap-2'>
                    <CodeBracketIcon className='h-4 w-4 text-slate-600' />
                    <p className='text-sm font-semibold text-slate-900'>
                      index.ts
                    </p>
                  </div>
                  <span className='text-[11px] text-slate-500'>
                    Saved locally (mock)
                  </span>
                </div>
                <textarea
                  value={indexTs}
                  onChange={(e) => setIndexTs(e.target.value)}
                  className='h-[520px] w-full resize-none bg-white p-4 font-mono text-[12px] leading-5 text-slate-900 outline-none'
                />
              </div>
            ) : (
              <div className='mx-auto w-full max-w-[980px] space-y-4'>
                <div className='nb-surface'>
                  <div className='nb-toolbar'>
                    <div className='min-w-0'>
                      <div className='flex items-center gap-2'>
                        <DocumentTextIcon className='text-brand h-5 w-5' />
                        <h2 className='truncate text-sm font-semibold text-slate-900'>
                          Notebook
                        </h2>
                        <span className='nb-pill'>Kernel: running</span>
                      </div>
                      <p className='mt-1 text-xs text-slate-600'>
                        Cells 支持 Markdown/Code；运行后显示 In/Out 与执行计数。
                      </p>
                    </div>
                    <div className='nb-toolbar-group'>
                      <button className='nb-btn' onClick={handleRunAll}>
                        <BoltIcon className='h-4 w-4' />
                        {t('Run all', '全部运行')}
                      </button>
                      <button className='nb-btn' onClick={handleClearOutputs}>
                        <StopIcon className='h-4 w-4' />
                        {t('Clear', '清除')}
                      </button>
                      <button className='nb-btn' onClick={handleRestartKernel}>
                        <BeakerIcon className='h-4 w-4' />
                        {t('Restart', '重启')}
                      </button>
                      <button
                        className='nb-btn'
                        onClick={() => addCell('markdown')}
                      >
                        <PlusIcon className='h-4 w-4' />
                        {t('Markdown', 'Markdown')}
                      </button>
                      <button
                        className='nb-btn nb-btn-primary'
                        onClick={() => addCell('code')}
                      >
                        <PlusIcon className='h-4 w-4' />
                        {t('Code', '代码')}
                      </button>
                    </div>
                  </div>
                </div>

                <div className='space-y-3'>
                  {notebookCells.map((cell, idx) => (
                    <div
                      key={cell.id}
                      className={[
                        'group nb-cell',
                        activeCellId === cell.id ? 'nb-cell-active' : ''
                      ].join(' ')}
                      onMouseDown={() => setActiveCellId(cell.id)}
                    >
                      <div className='nb-cell-header'>
                        <div className='flex min-w-0 items-center gap-2'>
                          <select
                            value={cell.type}
                            onChange={(e) =>
                              convertCellType(
                                cell.id,
                                e.target.value as CellType
                              )
                            }
                            className='focus:border-brand focus:ring-brand/30 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 outline-none hover:bg-slate-50 focus:ring-2'
                          >
                            <option value='markdown'>
                              {t('Markdown', 'Markdown')}
                            </option>
                            <option value='code'>{t('Code', '代码')}</option>
                          </select>
                          {cell.title ? (
                            <span className='truncate text-xs font-semibold text-slate-700'>
                              {cell.title}
                            </span>
                          ) : null}
                        </div>
                        <div
                          className={[
                            'nb-actions relative',
                            activeCellId === cell.id ? 'nb-actions-pinned' : ''
                          ].join(' ')}
                        >
                          {cell.type === 'code' ? (
                            <button
                              className='inline-flex items-center justify-center gap-1 rounded-md bg-green-600 px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm hover:bg-green-700 disabled:opacity-60'
                              onClick={() => handleRunCell(cell.id)}
                              disabled={runningCellId === cell.id}
                              title={t('Run cell', '运行单元格')}
                              type='button'
                            >
                              <PlayIcon className='h-4 w-4' />
                              {t('Run', '运行')}
                            </button>
                          ) : null}
                          <button
                            className='nb-icon-btn'
                            onClick={() =>
                              setOpenCellMenuId((prev) =>
                                prev === cell.id ? null : cell.id
                              )
                            }
                            title='More'
                            type='button'
                          >
                            <EllipsisHorizontalIcon className='h-4 w-4' />
                          </button>
                          {openCellMenuId === cell.id ? (
                            <div className='absolute top-8 right-0 z-10 w-40 rounded-md border border-slate-200 bg-white py-1 text-xs shadow-lg'>
                              <button
                                type='button'
                                className='flex w-full items-center gap-2 px-3 py-1.5 text-left text-slate-700 hover:bg-slate-50'
                                onClick={() => {
                                  insertCellAt(idx + 1, 'code');
                                  setOpenCellMenuId(null);
                                }}
                              >
                                <PlusIcon className='h-4 w-4' />
                                {t('Insert code below', '在下方插入代码')}
                              </button>
                              <button
                                type='button'
                                className='flex w-full items-center gap-2 px-3 py-1.5 text-left text-slate-700 hover:bg-slate-50 disabled:opacity-40'
                                onClick={() => {
                                  moveCell(idx, -1);
                                  setOpenCellMenuId(null);
                                }}
                                disabled={idx === 0}
                              >
                                <ArrowUpIcon className='h-4 w-4' />
                                {t('Move up', '上移')}
                              </button>
                              <button
                                type='button'
                                className='flex w-full items-center gap-2 px-3 py-1.5 text-left text-slate-700 hover:bg-slate-50 disabled:opacity-40'
                                onClick={() => {
                                  moveCell(idx, 1);
                                  setOpenCellMenuId(null);
                                }}
                                disabled={idx === notebookCells.length - 1}
                              >
                                <ArrowDownIcon className='h-4 w-4' />
                                {t('Move down', '下移')}
                              </button>
                              <button
                                type='button'
                                className='flex w-full items-center gap-2 px-3 py-1.5 text-left text-slate-700 hover:bg-slate-50'
                                onClick={() => {
                                  toggleCollapse(cell.id);
                                  setOpenCellMenuId(null);
                                }}
                              >
                                <ChevronDownIcon
                                  className={[
                                    'h-4 w-4 transition-transform',
                                    cell.collapsed ? '-rotate-90' : ''
                                  ].join(' ')}
                                />
                                {cell.collapsed
                                  ? t('Expand', '展开')
                                  : t('Collapse', '折叠')}
                              </button>
                              <button
                                type='button'
                                className='flex w-full items-center gap-2 px-3 py-1.5 text-left text-red-600 hover:bg-red-50'
                                onClick={() => {
                                  deleteCell(cell.id);
                                  setOpenCellMenuId(null);
                                }}
                              >
                                <TrashIcon className='h-4 w-4' />
                                {t('Delete cell', '删除单元格')}
                              </button>
                            </div>
                          ) : null}
                        </div>
                      </div>

                      {cell.collapsed ? null : (
                        <div className='p-4'>
                          {cell.type === 'markdown' ? (
                            <div className='space-y-3'>
                              <button
                                className='rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 shadow-sm hover:bg-slate-50'
                                onClick={() =>
                                  setEditingMarkdown((prev) => ({
                                    ...prev,
                                    [cell.id]: !prev[cell.id]
                                  }))
                                }
                                type='button'
                              >
                                {editingMarkdown[cell.id]
                                  ? t('Preview', '预览')
                                  : t('Edit', '编辑')}
                              </button>
                              {editingMarkdown[cell.id] ? (
                                <textarea
                                  value={cell.content}
                                  onChange={(e) =>
                                    updateCell(cell.id, {
                                      content: e.target.value
                                    })
                                  }
                                  className='nb-editor h-44 w-full'
                                />
                              ) : (
                                <div className='rounded-lg border border-slate-200 bg-white p-4'>
                                  {renderMarkdown(cell.content)}
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className='space-y-3'>
                              <textarea
                                value={cell.content}
                                onChange={(e) =>
                                  updateCell(cell.id, {
                                    content: e.target.value
                                  })
                                }
                                className='nb-editor nb-code h-64 w-full'
                              />
                              {cell.output ? (
                                <div className='nb-output'>{cell.output}</div>
                              ) : null}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>

        {/* bottom panel */}
        <div className='border-t border-slate-200 bg-white'>
          <div className='flex items-center justify-between px-3 py-2'>
            <div className='flex items-center gap-2 text-xs'>
              {(
                [
                  ['problems', t('Problems', '问题')],
                  ['tests', t('Tests', '测试')],
                  ['file-changes', t('File Changes', '文件更改')],
                  ['task-runner', t('Task Runner', '任务运行器')],
                  ['functions', t('Functions', '函数')]
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setBottomTab(id)}
                  className={[
                    'rounded-md px-2 py-1 text-xs font-semibold',
                    bottomTab === id
                      ? 'bg-brand/10 text-brand'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  ].join(' ')}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className='text-[11px] text-slate-500'>
              {t('Workspace connected', '工作区已连接')}
            </div>
          </div>

          {bottomTab === 'functions' ? (
            <div className='border-t border-slate-200 px-4 py-3'>
              <div className='flex flex-col gap-3 md:flex-row md:items-center md:justify-between'>
                <div>
                  <p className='text-xs font-semibold text-slate-600'>
                    {t('Live View', '实时视图')}
                  </p>
                  <p className='text-[11px] text-slate-500'>
                    {t(
                      '选择函数并运行（模拟 Foundry IDE 的 Functions 面板）。',
                      '选择函数并运行（模拟 Foundry IDE 的 Functions 面板）。'
                    )}
                  </p>
                </div>
                <div className='flex flex-wrap items-center gap-2'>
                  <select
                    value={runnerFn}
                    onChange={(e) => setRunnerFn(e.target.value)}
                    className='focus:border-brand focus:ring-brand/30 rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs outline-none focus:ring-2'
                  >
                    <option value='calculateDaysSalesOutstanding'>
                      calculateDaysSalesOutstanding
                    </option>
                    <option value='groupFinancialData'>
                      groupFinancialData
                    </option>
                  </select>
                  <input
                    value={runnerClinic}
                    onChange={(e) => setRunnerClinic(e.target.value)}
                    placeholder='clinic (optional)'
                    className='focus:border-brand focus:ring-brand/30 w-48 rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs outline-none focus:ring-2'
                  />
                  <button
                    className='inline-flex items-center gap-2 rounded-md bg-green-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-700'
                    onClick={handleRunFunction}
                  >
                    <BoltIcon className='h-4 w-4' />
                    {t('Run', '运行')}
                  </button>
                </div>
              </div>
              {runnerOutput ? (
                <div className='mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-[12px] text-slate-800'>
                  {runnerOutput}
                </div>
              ) : null}
            </div>
          ) : (
            <div className='border-t border-slate-200 px-4 py-3 text-xs text-slate-500'>
              {bottomTab === 'problems'
                ? t('No problems', '无问题')
                : bottomTab === 'tests'
                  ? t('No tests', '无测试')
                  : bottomTab === 'file-changes'
                    ? t('No changes', '无更改')
                    : t('Idle', '空闲')}
            </div>
          )}
        </div>
      </div>

      {/* imports modal */}
      {importsOpen ? (
        <>
          <div
            className='fixed inset-0 z-40 bg-slate-900/40'
            onClick={() => setImportsOpen(false)}
          />
          <div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
            <div className='w-full max-w-[860px] overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl'>
              <div className='border-b border-slate-200 px-4 py-3'>
                <p className='text-sm font-semibold text-slate-900'>
                  {t('Add or remove imports', '添加或移除导入')}
                </p>
                <p className='mt-1 text-xs text-slate-600'>
                  {t(
                    '选择 Ontology / Object Types，并保存到仓库的 Resource imports（复刻 UI，非贴图）。',
                    '选择 Ontology / Object Types，并保存到仓库的 Resource imports（复刻 UI，非贴图）。'
                  )}
                </p>
              </div>

              <div className='px-4 py-3'>
                <div className='relative'>
                  <MagnifyingGlassIcon className='pointer-events-none absolute top-1/2 left-2 h-4 w-4 -translate-y-1/2 text-slate-400' />
                  <input
                    value={importSearch}
                    onChange={(e) => setImportSearch(e.target.value)}
                    placeholder={t('Search...', '搜索...')}
                    className='focus:border-brand focus:ring-brand/30 w-full rounded-md border border-slate-300 bg-white py-2 pr-16 pl-7 text-xs outline-none focus:ring-2'
                  />
                  <button
                    className='absolute top-1/2 right-2 -translate-y-1/2 text-xs font-semibold text-slate-500 hover:text-slate-700'
                    onClick={() => setImportSearch('')}
                    type='button'
                  >
                    {t('Clear', '清除')}
                  </button>
                </div>

                <div className='mt-3 flex items-center gap-2'>
                  <button
                    type='button'
                    onClick={() => setImportsTab('all')}
                    className={[
                      'rounded-full px-3 py-1 text-xs font-semibold',
                      importsTab === 'all'
                        ? 'bg-brand/10 text-brand ring-brand/20 ring-1 ring-inset'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    ].join(' ')}
                  >
                    {t('All', '全部')}
                  </button>
                  <button
                    type='button'
                    onClick={() => setImportsTab('object-types')}
                    className={[
                      'rounded-full px-3 py-1 text-xs font-semibold',
                      importsTab === 'object-types'
                        ? 'bg-brand/10 text-brand ring-brand/20 ring-1 ring-inset'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    ].join(' ')}
                  >
                    {t('Object Types', '对象类型')}
                  </button>
                </div>
              </div>

              <div className='border-t border-slate-200 px-4 py-3'>
                <p className='text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
                  {t('Add or remove imports', '添加或移除导入')}
                </p>

                <div className='mt-2 space-y-2'>
                  {filteredOntologies.map((name) => {
                    const active = !!selectedImports[name];
                    const matchesTab =
                      importsTab === 'all' ? true : name.includes('Financial');
                    if (!matchesTab) return null;
                    return (
                      <div
                        key={name}
                        className='flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2'
                      >
                        <div className='flex min-w-0 items-center gap-3'>
                          <div className='flex h-8 w-8 items-center justify-center rounded bg-slate-100 text-[11px] font-semibold text-slate-700'>
                            OT
                          </div>
                          <div className='min-w-0'>
                            <p className='truncate text-sm font-semibold text-slate-900'>
                              {name}
                            </p>
                            <p className='truncate text-xs text-slate-500'>
                              {name.replace(/\[|\]/g, '')}
                            </p>
                          </div>
                        </div>
                        <button
                          type='button'
                          onClick={() => {
                            setSelectedImports((prev) => {
                              const next = { ...prev, [name]: !prev[name] };
                              return next;
                            });
                            setStagedEdits((v) => v + 1);
                          }}
                          className={[
                            'inline-flex h-7 w-7 items-center justify-center rounded-full border',
                            active
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                          ].join(' ')}
                          aria-label={
                            active
                              ? t('Remove import', '移除导入')
                              : t('Add import', '添加导入')
                          }
                        >
                          {active ? (
                            <CheckCircleIcon className='h-4 w-4' />
                          ) : (
                            <PlusIcon className='h-4 w-4' />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className='flex items-center justify-between border-t border-slate-200 px-4 py-3'>
                <div className='text-xs text-slate-600'>
                  {t('Added', '已添加')}{' '}
                  {Object.values(selectedImports).filter(Boolean).length}{' '}
                  {t('object types.', '对象类型。')}
                  {stagedEdits > 0 ? (
                    <span className='ml-2 text-slate-500'>
                      {t('View unsaved changes', '查看未保存的更改')}
                    </span>
                  ) : null}
                </div>
                <div className='flex items-center gap-2'>
                  <button
                    className='rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50'
                    onClick={() => setImportsOpen(false)}
                    type='button'
                  >
                    {t('Close', '关闭')}
                  </button>
                  <button
                    className='rounded-md bg-green-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-700'
                    onClick={() => {
                      setStagedEdits(0);
                      setImportsOpen(false);
                    }}
                    type='button'
                  >
                    {t('Save', '保存')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
