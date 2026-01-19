'use client';

import { useRef, useEffect, useImperativeHandle, forwardRef } from 'react';
import Editor, { type Monaco } from '@monaco-editor/react';
import { AIInlineEditor } from '../ai/AIInlineEditor';
import { AIInputZone } from '../ai/AIInputZone';
import { AIFloatingButton } from '../ai/AIFloatingButton';

export interface MonacoEditorHandle {
  openInlineAssistant: () => void;
  dismissInlineAssistant: () => void;
}

interface MonacoEditorProps {
  value: string;
  onChange: (value: string) => void;
  language?: string;
  readOnly?: boolean;
}

export const MonacoEditor = forwardRef<MonacoEditorHandle, MonacoEditorProps>(
  function MonacoEditor(
    { value, onChange, language = 'typescript', readOnly = false },
    ref
  ) {
    const editorRef = useRef<any>(null);
    const monacoRef = useRef<Monaco | null>(null);
    const aiInlineEditorRef = useRef<AIInlineEditor | null>(null);
    const aiInputZoneRef = useRef<AIInputZone | null>(null);
    const aiFloatingButtonRef = useRef<AIFloatingButton | null>(null);
    const currentSelectionRef = useRef<any>(null);

    useEffect(() => {
      return () => {
        aiInlineEditorRef.current?.dispose();
        aiInputZoneRef.current?.dispose();
        aiFloatingButtonRef.current?.dispose();
      };
    }, []);

    const handleEditorDidMount = (editor: any, monaco: Monaco) => {
      editorRef.current = editor;
      monacoRef.current = monaco;

      aiInlineEditorRef.current = new AIInlineEditor(editor);
      aiInputZoneRef.current = new AIInputZone(editor);
      aiFloatingButtonRef.current = new AIFloatingButton(editor, {
        onTrigger: handleAIButtonClick
      });

      editor.onDidChangeModel(() => {
        aiInputZoneRef.current?.hide();
        aiInlineEditorRef.current?.clear();
        aiFloatingButtonRef.current?.hide();
        currentSelectionRef.current = null;
      });

      editor.onDidChangeCursorSelection((e: any) => {
        const selection = e.selection;

        if (!selection.isEmpty()) {
          applySelection(selection);

          if (!aiInputZoneRef.current?.isVisible()) {
            const endPosition = new monaco.Position(
              selection.endLineNumber,
              selection.endColumn
            );
            aiFloatingButtonRef.current?.show(endPosition);
          }
        } else {
          aiFloatingButtonRef.current?.hide();
        }
      });
    };

    const applySelection = (selection: any) => {
      currentSelectionRef.current = {
        startLineNumber: selection.startLineNumber,
        endLineNumber: selection.endLineNumber,
        startColumn: selection.startColumn,
        endColumn: selection.endColumn
      };
    };

    const handleAIGenerate = async (prompt: string) => {
      if (!currentSelectionRef.current || !editorRef.current) return;

      const selection = currentSelectionRef.current;
      const afterLineNumber = selection.endLineNumber;

      aiInputZoneRef.current?.hide();

      aiInputZoneRef.current?.show({
        afterLineNumber,
        mode: 'loading',
        onSubmit: () => {},
        onCancel: () => {}
      });

      await new Promise((resolve) => setTimeout(resolve, 4500));

      const mockGeneratedCode = generateMockCode(prompt, selection);

      aiInputZoneRef.current?.hide();

      aiInlineEditorRef.current?.reviewChanges(selection, mockGeneratedCode);

      aiInputZoneRef.current?.show({
        afterLineNumber,
        mode: 'actions',
        onSubmit: () => {},
        onCancel: () => {},
        onAccept: () => {
          const model = editorRef.current?.getModel();
          if (model && currentSelectionRef.current) {
            const startLine = currentSelectionRef.current.startLineNumber;
            const endLine = currentSelectionRef.current.endLineNumber;

            const edit = {
              range: new (monacoRef.current as any).Range(
                startLine,
                1,
                endLine,
                Number.MAX_SAFE_INTEGER
              ),
              text: mockGeneratedCode
            };

            model.pushEditOperations([], [edit], () => null);
          }

          aiInlineEditorRef.current?.clear();
          aiInputZoneRef.current?.hide();
        },
        onReject: () => {
          aiInlineEditorRef.current?.clear();
          aiInputZoneRef.current?.hide();
          aiFloatingButtonRef.current?.hide();
        },
        onRegenerate: () => {
          aiInlineEditorRef.current?.clear();
          aiInputZoneRef.current?.hide();

          setTimeout(() => {
            aiInputZoneRef.current?.show({
              afterLineNumber,
              placeholder: prompt,
              onSubmit: (newPrompt) => {
                handleAIGenerate(newPrompt);
              },
              onCancel: () => {
                aiInputZoneRef.current?.hide();
              }
            });
          }, 100);
        }
      });
    };

    const openInlineAssistant = () => {
      if (!editorRef.current || !monacoRef.current) return;
      const model = editorRef.current.getModel();
      if (!model) return;

      let selection = editorRef.current.getSelection();
      if (!selection || selection.isEmpty()) {
        const position = editorRef.current.getPosition();
        if (!position) return;

        const lineContent = model.getLineContent(position.lineNumber);
        const endColumn = Math.max(1, lineContent.length + 1);
        const range = new (monacoRef.current as any).Range(
          position.lineNumber,
          1,
          position.lineNumber,
          endColumn
        );
        editorRef.current.setSelection(range);
        selection = editorRef.current.getSelection();
      }

      if (!selection) return;

      applySelection(selection);
      aiFloatingButtonRef.current?.hide();

      const afterLineNumber = selection.endLineNumber;

      aiInputZoneRef.current?.show({
        afterLineNumber,
        placeholder: 'Describe how you want to modify this code...',
        onSubmit: (prompt) => {
          handleAIGenerate(prompt);
        },
        onCancel: () => {
          aiInputZoneRef.current?.hide();
        }
      });
    };

    useImperativeHandle(ref, () => ({
      openInlineAssistant,
      dismissInlineAssistant: () => {
        aiInputZoneRef.current?.hide();
        aiInlineEditorRef.current?.clear();
        aiFloatingButtonRef.current?.hide();
        currentSelectionRef.current = null;
      }
    }));

    const handleAIButtonClick = () => {
      if (!editorRef.current) return;
      openInlineAssistant();
    };

    const generateMockCode = (prompt: string, selection: any): string => {
      const editor = editorRef.current;
      if (!editor) return '';

      const model = editor.getModel();
      if (!model) return '';

      const selectedText = model.getValueInRange(selection);

      const isEmpty =
        !selectedText.trim() ||
        selectedText
          .trim()
          .split('\n')
          .every(
            (line: string) =>
              !line.trim() ||
              line.trim().startsWith('//') ||
              line.trim().startsWith('/*') ||
              line.trim().startsWith('*') ||
              line.trim() === '*/'
          );

      if (isEmpty) {
        return generateCompleteFunction(prompt);
      }

      if (prompt.toLowerCase().includes('async')) {
        return selectedText.replace(/function\s+(\w+)/, 'async function $1');
      }

      if (
        prompt.toLowerCase().includes('try') ||
        prompt.toLowerCase().includes('error')
      ) {
        return `try {\n  ${selectedText.split('\n').join('\n  ')}\n} catch (error) {\n  console.error('Error:', error);\n}`;
      }

      if (
        prompt.toLowerCase().includes('log') ||
        prompt.toLowerCase().includes('debug')
      ) {
        return `console.log('Debug:', ${selectedText});\n${selectedText}`;
      }

      const lines = selectedText.split('\n');
      const hasUserInput = lines.some(
        (line: string) =>
          !line.trim().startsWith('//') &&
          !line.trim().startsWith('import') &&
          !line.trim().startsWith('export') &&
          !line.trim().startsWith('type ') &&
          !line.trim().startsWith('function ') &&
          line.trim().length > 0
      );

      if (hasUserInput) {
        let result = selectedText;

        const lowerPrompt = prompt.toLowerCase();
        if (lowerPrompt.includes('计算') || lowerPrompt.includes('calculate')) {
          result = selectedText.replace(
            /\/\/ TODO: 实现函数逻辑[\s\S]*?return/,
            `// 实现计算逻辑
  const result = input * 2; // 根据需求调整计算方式
  
  return`
          );
        } else if (
          lowerPrompt.includes('查询') ||
          lowerPrompt.includes('fetch') ||
          lowerPrompt.includes('get')
        ) {
          result = selectedText.replace(
            /\/\/ TODO: 实现函数逻辑[\s\S]*?return/,
            `// 查询对象
  const objects = await client(YourObjectType)
    .where({ /* 添加查询条件 */ })
    .fetchPage();
  
  return`
          );
        } else if (
          lowerPrompt.includes('创建') ||
          lowerPrompt.includes('create')
        ) {
          result = selectedText.replace(
            /\/\/ TODO: 实现编辑逻辑[\s\S]*?return/,
            `// 创建新对象
  batch.create(YourObjectType, {
    id: input,
    name: "New Object",
    // 添加其他属性
  });
  
  return`
          );
        } else if (
          lowerPrompt.includes('更新') ||
          lowerPrompt.includes('update')
        ) {
          result = selectedText.replace(
            /\/\/ TODO: 实现编辑逻辑[\s\S]*?return/,
            `// 更新对象
  batch.update(
    { $apiName: "YourObjectType", $primaryKey: objectId },
    { /* 更新的属性 */ }
  );
  
  return`
          );
        } else {
          result = `${selectedText}\n// AI建议: ${prompt}`;
        }

        return result;
      }

      return `${selectedText}\n// TODO: ${prompt}`;
    };

    const generateCompleteFunction = (prompt: string): string => {
      const lowerPrompt = prompt.toLowerCase();

      if (
        lowerPrompt.includes('编辑') ||
        lowerPrompt.includes('edit') ||
        lowerPrompt.includes('创建') ||
        lowerPrompt.includes('create') ||
        lowerPrompt.includes('更新') ||
        lowerPrompt.includes('update') ||
        lowerPrompt.includes('删除') ||
        lowerPrompt.includes('delete')
      ) {
        if (
          lowerPrompt.includes('批量') ||
          lowerPrompt.includes('batch') ||
          lowerPrompt.includes('多个')
        ) {
          return `import { Client } from "@osdk/client";
import { createEditBatch, Edits, Integer } from "@osdk/functions";
import { Employee, Department } from "@ontology/sdk";

/**
 * ${prompt}
 * 
 * 批量操作多个对象
 */
type OntologyEdit = Edits.Object<Employee> | Edits.Object<Department>;

function batchOperation(
  client: Client,
  ids: Integer[]
): OntologyEdit[] {
  const batch = createEditBatch<OntologyEdit>(client);
  
  // 批量处理
  ids.forEach(id => {
    batch.update(
      { $apiName: "Employee", $primaryKey: id },
      { status: "processed" }
    );
  });
  
  return batch.getEdits();
}

export default batchOperation;`;
        } else if (
          lowerPrompt.includes('创建') ||
          lowerPrompt.includes('create')
        ) {
          return `import { Client } from "@osdk/client";
import { createEditBatch, Edits, Integer, String } from "@osdk/functions";
import { Employee } from "@ontology/sdk";

/**
 * ${prompt}
 */
type OntologyEdit = Edits.Object<Employee>;

function createEmployee(
  client: Client,
  employeeId: Integer,
  name: String
): OntologyEdit[] {
  const batch = createEditBatch<OntologyEdit>(client);
  
  batch.create(Employee, {
    employeeId,
    name,
    status: "active"
  });
  
  return batch.getEdits();
}

export default createEmployee;`;
        } else if (
          lowerPrompt.includes('更新') ||
          lowerPrompt.includes('update')
        ) {
          return `import { Client } from "@osdk/client";
import { createEditBatch, Edits, Integer, String } from "@osdk/functions";
import { Employee } from "@ontology/sdk";

/**
 * ${prompt}
 */
type OntologyEdit = Edits.Object<Employee>;

function updateEmployee(
  client: Client,
  employeeId: Integer,
  newName: String
): OntologyEdit[] {
  const batch = createEditBatch<OntologyEdit>(client);
  
  batch.update(
    { $apiName: "Employee", $primaryKey: employeeId },
    { name: newName }
  );
  
  return batch.getEdits();
}

export default updateEmployee;`;
        } else {
          return `import { Client } from "@osdk/client";
import { createEditBatch, Edits, Integer } from "@osdk/functions";
import { Employee } from "@ontology/sdk";

/**
 * ${prompt}
 */
type OntologyEdit = Edits.Object<Employee>;

function deleteEmployee(
  client: Client,
  employeeId: Integer
): OntologyEdit[] {
  const batch = createEditBatch<OntologyEdit>(client);
  
  batch.delete({ $apiName: "Employee", $primaryKey: employeeId });
  
  return batch.getEdits();
}

export default deleteEmployee;`;
        }
      }

      if (
        lowerPrompt.includes('查询') ||
        lowerPrompt.includes('获取') ||
        lowerPrompt.includes('fetch') ||
        lowerPrompt.includes('get') ||
        lowerPrompt.includes('查找') ||
        lowerPrompt.includes('find')
      ) {
        if (
          lowerPrompt.includes('列表') ||
          lowerPrompt.includes('list') ||
          lowerPrompt.includes('所有')
        ) {
          return `import { Client } from "@osdk/client";
import { Employee } from "@ontology/sdk";

/**
 * ${prompt}
 */
async function getEmployeeList(
  client: Client
): Promise<Employee[]> {
  const result = await client(Employee)
    .where({ status: { $eq: "active" } })
    .fetchPage();
  
  return result.data;
}

export default getEmployeeList;`;
        } else if (
          lowerPrompt.includes('数量') ||
          lowerPrompt.includes('统计') ||
          lowerPrompt.includes('count')
        ) {
          return `import { Client } from "@osdk/client";
import { Double } from "@osdk/functions";
import { Employee } from "@ontology/sdk";

/**
 * ${prompt}
 */
async function countEmployees(
  client: Client
): Promise<Double> {
  const { $count } = await client(Employee)
    .where({ status: { $eq: "active" } })
    .aggregate({ $select: { $count: "unordered" } });
  
  return $count;
}

export default countEmployees;`;
        } else {
          return `import { Client } from "@osdk/client";
import { Integer } from "@osdk/functions";
import { Employee } from "@ontology/sdk";

/**
 * ${prompt}
 */
async function getEmployee(
  client: Client,
  employeeId: Integer
): Promise<Employee | null> {
  try {
    return await client(Employee).fetchOne(employeeId);
  } catch (error) {
    console.error('Failed to fetch employee:', error);
    return null;
  }
}

export default getEmployee;`;
        }
      }

      if (
        lowerPrompt.includes('计算') ||
        lowerPrompt.includes('calculate') ||
        lowerPrompt.includes('求和') ||
        lowerPrompt.includes('平均') ||
        lowerPrompt.includes('sum') ||
        lowerPrompt.includes('average')
      ) {
        return `import { Integer, Double } from "@osdk/functions";

/**
 * ${prompt}
 */
function calculate(numbers: Integer[]): Double {
  if (numbers.length === 0) return 0;
  
  const sum = numbers.reduce((acc, num) => acc + num, 0);
  const average = sum / numbers.length;
  
  return average;
}

export default calculate;`;
      }

      return `import { Integer, String } from "@osdk/functions";

/**
 * ${prompt}
 */
function myFunction(input: Integer): String {
  // 根据需求实现功能
  
  return "result";
}

export default myFunction;`;
    };

    return (
      <Editor
        height='100%'
        language={language}
        value={value}
        onChange={(val) => onChange(val || '')}
        onMount={handleEditorDidMount}
        theme='vs-light'
        options={{
          minimap: { enabled: false },
          fontSize: 13,
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          readOnly,
          automaticLayout: true,
          tabSize: 2,
          wordWrap: 'on',
          glyphMargin: true
        }}
      />
    );
  }
);
