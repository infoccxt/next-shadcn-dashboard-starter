import * as monaco from 'monaco-editor';
import { diffLines, Change } from 'diff';

export interface AIChange {
  type: 'added' | 'deleted' | 'unchanged';
  lineNumber: number;
  lineCount: number;
  content: string;
}

export class AIInlineEditor {
  private editor: monaco.editor.IStandaloneCodeEditor;
  private viewZoneIds: string[] = [];
  private decorationIds: string[] = [];
  private readOnlyDisposable: monaco.IDisposable | undefined;
  private currentNewCode: string = '';
  private currentSelection: monaco.Selection | null = null;

  constructor(editor: monaco.editor.IStandaloneCodeEditor) {
    this.editor = editor;
    this.createStyles();
  }

  private createStyles(): void {
    const styleId = 'ai-inline-editor-styles';
    if (document.getElementById(styleId)) return;

    const style = document.createElement('style');
    style.id = styleId;
    style.innerHTML = `
      .ai-deleted-line {
        background-color: rgba(255, 0, 0, 0.15) !important;
        border-left: 3px solid rgba(255, 0, 0, 0.6);
      }
      
      .ai-added-line {
        background-color: rgba(0, 255, 0, 0.12) !important;
        border-left: 3px solid rgba(0, 255, 0, 0.6);
      }
      
      .ai-added-block {
        background-color: rgba(0, 255, 0, 0.08);
        padding: 12px;
        border: 1px solid rgba(0, 255, 0, 0.3);
        border-radius: 4px;
        font-family: 'Consolas', 'Monaco', 'Menlo', monospace;
        font-size: 13px;
        white-space: pre;
        overflow-x: auto;
        line-height: 1.6;
        color: #d4d4d4;
      }
      
      .ai-action-buttons {
        display: flex;
        gap: 8px;
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
      }
      
      .ai-action-button {
        padding: 6px 14px;
        border: none;
        border-radius: 3px;
        cursor: pointer;
        font-size: 12px;
        font-weight: 500;
        transition: all 0.2s;
        display: flex;
        align-items: center;
        gap: 4px;
      }
      
      .ai-action-button:hover {
        transform: translateY(-1px);
      }
      
      .ai-accept {
        background-color: #0e639c;
        color: #ffffff;
      }
      
      .ai-accept:hover {
        background-color: #1177bb;
      }
      
      .ai-reject {
        background-color: #3e3e3e;
        color: #cccccc;
      }
      
      .ai-reject:hover {
        background-color: #4e4e4e;
      }
      
      .ai-regenerate {
        background-color: #5a5a5a;
        color: #ffffff;
      }
      
      .ai-regenerate:hover {
        background-color: #6a6a6a;
      }
    `;
    document.head.appendChild(style);
  }

  async reviewChanges(selection: any, newCode: string): Promise<void> {
    this.currentSelection = selection;
    this.currentNewCode = newCode;

    const model = this.editor.getModel();
    if (!model) return;

    const startLine = selection.startLineNumber;
    const endLine = selection.endLineNumber;
    const oldCode = model.getValueInRange(
      new monaco.Range(startLine, 1, endLine, Number.MAX_SAFE_INTEGER)
    );

    const changes = diffLines(oldCode, newCode);

    this.preventWriting();
    this.displayDiff(startLine, endLine, changes);
  }

  private displayDiff(
    startLine: number,
    endLine: number,
    changes: Change[]
  ): void {
    const model = this.editor.getModel();
    if (!model) return;

    this.editor.changeViewZones((changeAccessor) => {
      const decorations: monaco.editor.IModelDeltaDecoration[] = [];
      let currentLine = startLine;
      let hasChanges = false;

      for (const change of changes) {
        const lineCount = change.count || 0;

        if (change.removed) {
          hasChanges = true;
          for (let i = 0; i < lineCount; i++) {
            decorations.push({
              range: new monaco.Range(
                currentLine + i,
                1,
                currentLine + i,
                Number.MAX_SAFE_INTEGER
              ),
              options: {
                isWholeLine: true,
                className: 'ai-deleted-line'
              }
            });
          }
          currentLine += lineCount;
        } else if (change.added) {
          hasChanges = true;
          const domNode = document.createElement('div');
          domNode.className = 'ai-added-block';

          const codeDiv = document.createElement('div');
          codeDiv.textContent = change.value || '';
          domNode.appendChild(codeDiv);

          const lineHeight = this.editor.getOption(
            monaco.editor.EditorOption.lineHeight
          );
          const contentHeight = lineCount * lineHeight + 24;

          const viewZoneId = changeAccessor.addZone({
            afterLineNumber: currentLine - 1,
            heightInPx: contentHeight,
            domNode,
            suppressMouseDown: true
          });

          this.viewZoneIds.push(viewZoneId);
        } else {
          currentLine += lineCount;
        }
      }

      this.decorationIds = this.editor.deltaDecorations(
        this.decorationIds,
        decorations
      );
    });
  }

  public acceptChanges(newCode: string): void {
    if (!this.currentSelection) return;

    const model = this.editor.getModel();
    if (!model) return;

    const startLine = this.currentSelection.startLineNumber;
    const endLine = this.currentSelection.endLineNumber;

    const edit: monaco.editor.IIdentifiedSingleEditOperation = {
      range: new monaco.Range(startLine, 1, endLine, Number.MAX_SAFE_INTEGER),
      text: newCode
    };

    model.pushEditOperations([], [edit], () => null);

    this.clear();
    this.allowWriting();
  }

  private rejectChanges(): void {
    this.clear();
    this.allowWriting();
  }

  private preventWriting(): void {
    this.readOnlyDisposable = this.editor.onKeyDown((e) => {
      if ((e.ctrlKey || e.metaKey) && e.keyCode === monaco.KeyCode.KeyZ) {
        return;
      }
      if (e.keyCode === monaco.KeyCode.Escape) {
        this.rejectChanges();
        e.preventDefault();
        return;
      }
      e.preventDefault();
      e.stopPropagation();
    });
  }

  private allowWriting(): void {
    this.readOnlyDisposable?.dispose();
    this.readOnlyDisposable = undefined;
  }

  clear(): void {
    this.editor.changeViewZones((changeAccessor) => {
      for (const id of this.viewZoneIds) {
        changeAccessor.removeZone(id);
      }
      this.viewZoneIds = [];
    });

    this.decorationIds = this.editor.deltaDecorations(this.decorationIds, []);
    this.currentSelection = null;
    this.currentNewCode = '';
  }

  dispose(): void {
    this.clear();
    this.allowWriting();
  }
}
