'use client';

import { useState, useMemo } from 'react';
import { Zap, CheckCircle2, XCircle, AlertTriangle, Clock } from 'lucide-react';
import { useI18n } from '@/components/shared/i18n-provider';
import { Button } from '@/components/ui/button';
import { mockFunctions, executeMockFunction } from '@/mocks/ontology/functions';
import type { FunctionExecutionResult } from '@/mocks/ontology/functions';

interface FunctionsPanelProps {
  availableFunctions: string[];
}

export function FunctionsPanel({ availableFunctions }: FunctionsPanelProps) {
  const { t } = useI18n();
  const [selectedFnId, setSelectedFnId] = useState(availableFunctions[0] || '');
  const [params, setParams] = useState<Record<string, string>>({});
  const [output, setOutput] = useState<FunctionExecutionResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const selectedFunction = mockFunctions.find((f) => f.id === selectedFnId);

  const handleFunctionChange = (fnId: string) => {
    setSelectedFnId(fnId);
    const fn = mockFunctions.find((f) => f.id === fnId);
    const newParams: Record<string, string> = {};
    if (fn) {
      fn.inputs.forEach((input) => {
        newParams[input.name] = '';
      });
    }
    setParams(newParams);
    setOutput(null);
  };

  const handleRun = async () => {
    if (!selectedFunction) return;

    setIsRunning(true);
    setOutput(null);

    await new Promise((r) => setTimeout(r, 350));

    const result = executeMockFunction(selectedFnId, params);
    setOutput(result);
    setIsRunning(false);
  };

  const handleParamChange = (paramName: string, value: string) => {
    setParams((prev) => ({ ...prev, [paramName]: value }));
  };

  const getStatusColor = (status: FunctionExecutionResult['status']) => {
    switch (status) {
      case 'success':
        return 'border-green-200 bg-green-50';
      case 'error':
        return 'border-red-200 bg-red-50';
      case 'warning':
        return 'border-orange-200 bg-orange-50';
      case 'timeout':
        return 'border-gray-200 bg-gray-50';
      default:
        return 'border-slate-200 bg-slate-50';
    }
  };

  const getStatusIcon = (status: FunctionExecutionResult['status']) => {
    switch (status) {
      case 'success':
        return <CheckCircle2 className='size-4 text-green-600' />;
      case 'error':
        return <XCircle className='size-4 text-red-600' />;
      case 'warning':
        return <AlertTriangle className='size-4 text-orange-600' />;
      case 'timeout':
        return <Clock className='size-4 text-gray-600' />;
      default:
        return null;
    }
  };

  const getStatusText = (status: FunctionExecutionResult['status']) => {
    switch (status) {
      case 'success':
        return t('Execution Success', '执行成功');
      case 'error':
        return t('Execution Failed', '执行失败');
      case 'warning':
        return t('Execution Success (with warnings)', '执行成功（有警告）');
      case 'timeout':
        return t('Execution Timeout', '执行超时');
      default:
        return '';
    }
  };

  return (
    <div className='border-t border-slate-200 px-4 py-3'>
      <div className='mb-3 flex flex-col gap-2'>
        <div className='flex items-start justify-between'>
          <div>
            <p className='text-xs font-semibold text-slate-600'>
              {t('Live View', '实时视图')}
            </p>
            <p className='text-xs text-slate-500'>
              {t(
                'Select function, input params and run',
                '选择函数、输入参数并运行测试'
              )}
            </p>
          </div>
          <Button size='sm' onClick={handleRun} disabled={isRunning}>
            {isRunning ? (
              <>
                <div className='mr-1 size-3 animate-spin rounded-full border-2 border-white border-t-transparent' />
                {t('Running...', '运行中...')}
              </>
            ) : (
              <>
                <Zap className='mr-1 size-4' />
                {t('Run', '运行')}
              </>
            )}
          </Button>
        </div>

        <div className='flex flex-col gap-2'>
          <div className='flex flex-col gap-1'>
            <label className='text-xs font-medium text-slate-600'>
              {t('Function', '函数')}
            </label>
            <select
              value={selectedFnId}
              onChange={(e) => handleFunctionChange(e.target.value)}
              className='rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
            >
              {availableFunctions.map((fnId) => {
                const fn = mockFunctions.find((f) => f.id === fnId);
                return (
                  <option key={fnId} value={fnId}>
                    {fn?.name || fnId} - {fn?.description || ''}
                  </option>
                );
              })}
            </select>
          </div>

          {selectedFunction && selectedFunction.inputs.length > 0 && (
            <div className='flex flex-col gap-2'>
              {selectedFunction.inputs.map((input) => (
                <div key={input.name} className='flex flex-col gap-1'>
                  <label className='text-xs font-medium text-slate-600'>
                    {input.name}{' '}
                    <span className='text-slate-400'>({input.type})</span>
                    {input.description && (
                      <span className='ml-1 text-slate-500'>
                        - {input.description}
                      </span>
                    )}
                  </label>
                  <input
                    value={params[input.name] || ''}
                    onChange={(e) =>
                      handleParamChange(input.name, e.target.value)
                    }
                    placeholder={`${t('Enter', '输入')} ${input.name}`}
                    className='rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {output && (
        <div
          className={`mt-3 rounded-lg border p-3 ${getStatusColor(output.status)}`}
        >
          <div className='mb-2 flex items-center gap-2'>
            {getStatusIcon(output.status)}
            <span className='text-xs font-semibold text-slate-900'>
              {getStatusText(output.status)}
            </span>
          </div>

          <div className='space-y-2'>
            <div className='text-xs text-slate-700'>
              <span className='font-medium'>{t('Function', '函数')}: </span>
              <span className='font-mono'>
                {selectedFnId}(
                {Object.entries(params)
                  .filter(([, v]) => v)
                  .map(([k, v]) => `${k}="${v}"`)
                  .join(', ')}
                )
              </span>
            </div>

            {output.status === 'success' || output.status === 'warning' ? (
              <>
                <div className='text-xs text-slate-700'>
                  <span className='font-medium'>{t('Result', '结果')}: </span>
                  <span className='font-mono text-slate-900'>
                    {typeof output.output === 'boolean'
                      ? output.output
                        ? 'true'
                        : 'false'
                      : output.output}
                  </span>
                </div>

                {output.metadata && (
                  <div className='border-t border-slate-200 pt-2 text-xs text-slate-600'>
                    <div className='font-medium'>
                      {t('Details', '详细信息')}:
                    </div>
                    <ul className='mt-1 ml-3 list-disc space-y-0.5'>
                      <li>
                        {t('Execution Time', '执行耗时')}:{' '}
                        {output.metadata.executionTime}ms
                      </li>
                      {output.metadata.additionalInfo && (
                        <li>{output.metadata.additionalInfo}</li>
                      )}
                    </ul>
                  </div>
                )}

                {output.metadata?.warnings && (
                  <div className='border-t border-orange-200 pt-2'>
                    <div className='flex items-center gap-1 text-xs font-medium text-orange-700'>
                      <AlertTriangle className='size-3' />
                      {t('Warnings', '警告')}:
                    </div>
                    <ul className='mt-1 ml-4 list-disc space-y-0.5 text-xs text-orange-600'>
                      {output.metadata.warnings.map((warning, idx) => (
                        <li key={idx}>{warning}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <>
                {output.error && (
                  <div className='space-y-1 text-xs'>
                    <div className='text-slate-700'>
                      <span className='font-medium'>
                        {t('Error Type', '错误类型')}:{' '}
                      </span>
                      <span className='font-mono text-red-700'>
                        {output.error.type}
                      </span>
                    </div>
                    <div className='text-slate-700'>
                      <span className='font-medium'>
                        {t('Error Message', '错误信息')}:{' '}
                      </span>
                      <span className='text-red-700'>
                        {output.error.message}
                      </span>
                    </div>
                  </div>
                )}

                {output.metadata?.executionTime && (
                  <div className='border-t border-slate-200 pt-2 text-xs text-slate-600'>
                    {t('Execution Time', '执行耗时')}:{' '}
                    {output.metadata.executionTime}ms
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
