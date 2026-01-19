import type * as monaco from 'monaco-editor';

export interface AIFloatingButtonOptions {
  onTrigger: () => void;
}

export class AIFloatingButton {
  private static readonly ID = 'ai.floating.button';
  private editor: monaco.editor.IStandaloneCodeEditor;
  private domNode: HTMLElement | null = null;
  private position: monaco.Position | null = null;
  private options: AIFloatingButtonOptions;

  constructor(
    editor: monaco.editor.IStandaloneCodeEditor,
    options: AIFloatingButtonOptions
  ) {
    this.editor = editor;
    this.options = options;
    this.createStyles();
  }

  private createStyles(): void {
    const styleId = 'ai-floating-button-styles';
    if (document.getElementById(styleId)) return;

    const style = document.createElement('style');
    style.id = styleId;
    style.innerHTML = `
      .ai-floating-button-container {
        background: #ffffff;
        border: 1px solid #e5e7eb;
        border-radius: 4px;
        padding: 4px 10px;
        cursor: pointer;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        transition: all 0.15s ease;
        z-index: 1000;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 12px;
        font-weight: 500;
        color: #374151;
        white-space: nowrap;
        line-height: 1;
      }
      
      .ai-floating-button-container:hover {
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
        border-color: #d1d5db;
        background: #f9fafb;
      }
      
      .ai-floating-button-icon {
        font-size: 13px;
        line-height: 1;
      }
    `;
    document.head.appendChild(style);
  }

  private createDomNode(): HTMLElement {
    const button = document.createElement('button');
    button.className = 'ai-floating-button-container';

    const icon = document.createElement('span');
    icon.className = 'ai-floating-button-icon';
    icon.textContent = '✨';

    const text = document.createElement('span');
    text.textContent = 'AI 编辑';

    button.appendChild(icon);
    button.appendChild(text);

    button.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.options.onTrigger();
    };

    return button;
  }

  getId(): string {
    return AIFloatingButton.ID;
  }

  getDomNode(): HTMLElement {
    if (!this.domNode) {
      this.domNode = this.createDomNode();
    }
    return this.domNode;
  }

  getPosition(): any {
    if (!this.position) {
      return null;
    }

    return {
      position: this.position,
      preference: [2, 1]
    };
  }

  show(position: monaco.Position): void {
    this.position = position;
    (this.editor as any).addContentWidget(this);
  }

  hide(): void {
    (this.editor as any).removeContentWidget(this);
    this.position = null;
  }

  isVisible(): boolean {
    return this.position !== null;
  }

  dispose(): void {
    this.hide();
    this.domNode = null;
  }
}
