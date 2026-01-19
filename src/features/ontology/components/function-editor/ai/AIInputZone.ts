import type * as monaco from 'monaco-editor';

export interface AIInputZoneOptions {
  afterLineNumber: number;
  onSubmit: (prompt: string) => void;
  onCancel: () => void;
  placeholder?: string;
  mode?: 'input' | 'actions' | 'loading';
  onAccept?: () => void;
  onReject?: () => void;
  onRegenerate?: () => void;
}

export class AIInputZone {
  private editor: monaco.editor.IStandaloneCodeEditor;
  private viewZoneId: string | null = null;
  private domNode: HTMLElement | null = null;
  private textareaElement: HTMLTextAreaElement | null = null;
  private currentAfterLine: number = 0;
  private globalKeyHandler: ((e: KeyboardEvent) => void) | null = null;

  constructor(editor: monaco.editor.IStandaloneCodeEditor) {
    this.editor = editor;
    this.createStyles();
  }

  private createStyles(): void {
    const styleId = 'ai-input-zone-styles';
    if (document.getElementById(styleId)) return;

    const style = document.createElement('style');
    style.id = styleId;
    style.innerHTML = `
      .ai-input-zone-container {
        background-color: #f9fafb;
        border: 1px solid #e5e7eb;
        border-radius: 6px;
        padding: 6px;
        margin: 4px 24px 4px 0;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        position: relative;
        z-index: 10;
        max-width: calc(100% - 40px);
        display: flex;
        align-items: center;
      }
      
      .ai-input-wrapper {
        display: flex;
        gap: 8px;
        align-items: center;
        flex: 1;
      }
      
      .ai-input-zone-textarea {
        flex: 1;
        background-color: #ffffff;
        border: 1px solid #d1d5db;
        border-radius: 4px;
        color: #1f2937;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        font-size: 13px;
        padding: 8px 12px;
        resize: none;
        outline: none;
        min-height: 32px;
        max-height: 200px;
        overflow-y: auto;
        line-height: 1.5;
      }
      
      .ai-input-zone-textarea:focus {
        border-color: #3b82f6;
        box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
      }
      
      .ai-input-zone-textarea::placeholder {
        color: #9ca3af;
      }
      
      .ai-send-btn {
        width: 32px;
        height: 32px;
        flex-shrink: 0;
        border: 1px solid #d1d5db;
        border-radius: 4px;
        background: #ffffff;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.15s;
        color: #6b7280;
      }
      
      .ai-send-btn:not(:disabled):hover {
        background: #3b82f6;
        border-color: #3b82f6;
        color: #ffffff;
      }
      
      .ai-send-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      
      .ai-input-zone-loading {
        position: relative;
        background: #f9fafb;
        border-radius: 6px;
        padding: 6px;
        margin: 4px 24px 4px 0;
        overflow: hidden;
        z-index: 10;
        max-width: calc(100% - 40px);
        display: flex;
        align-items: center;
      }
      
      .ai-input-zone-loading::before {
        content: '';
        position: absolute;
        top: -2px;
        left: -2px;
        right: -2px;
        bottom: -2px;
        background: conic-gradient(
          from 0deg,
          transparent 0%,
          #667eea 45%,
          #764ba2 65%,
          transparent 100%
        );
        animation: ai-border-flow 3s linear infinite;
        border-radius: 6px;
      }
      
      .ai-input-zone-loading::after {
        content: '';
        position: absolute;
        inset: 2px;
        background: #f9fafb;
        border-radius: 4px;
        z-index: 1;
      }
      
      @keyframes ai-border-flow {
        0% {
          transform: rotate(0deg);
        }
        100% {
          transform: rotate(360deg);
        }
      }
      
      .ai-loading-content {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 10px;
        color: #6b7280;
        font-size: 13px;
      }
      
      .ai-loading-dots {
        display: flex;
        gap: 4px;
      }
      
      .ai-loading-dots span {
        width: 6px;
        height: 6px;
        background: #667eea;
        border-radius: 50%;
        animation: ai-dot-bounce 1.4s infinite ease-in-out both;
      }
      
      .ai-loading-dots span:nth-child(1) {
        animation-delay: -0.32s;
      }
      
      .ai-loading-dots span:nth-child(2) {
        animation-delay: -0.16s;
      }
      
      @keyframes ai-dot-bounce {
        0%, 80%, 100% {
          transform: scale(0.8);
          opacity: 0.5;
        }
        40% {
          transform: scale(1.2);
          opacity: 1;
        }
      }
      
      .ai-input-zone-actions {
        display: flex;
        gap: 8px;
        align-items: center;
      }
      
      .ai-input-zone-btn {
        padding: 6px 14px;
        border: 1px solid #d1d5db;
        border-radius: 4px;
        background: #ffffff;
        color: #374151;
        font-size: 12px;
        cursor: pointer;
        transition: all 0.15s;
        font-weight: 500;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      
      .ai-input-zone-btn svg {
        width: 14px;
        height: 14px;
        flex-shrink: 0;
      }
      
      .ai-input-zone-btn span {
        line-height: 1;
      }
      
      .ai-input-zone-btn:hover {
        border-color: #9ca3af;
        background: #f9fafb;
      }
      
      .ai-input-zone-btn-accept {
        border-color: #10b981;
        color: #10b981;
      }
      
      .ai-input-zone-btn-accept:hover {
        background: #ecfdf5;
        border-color: #059669;
      }
      
      .ai-input-zone-btn-reject {
        border-color: #ef4444;
        color: #ef4444;
      }
      
      .ai-input-zone-btn-reject:hover {
        background: #fef2f2;
        border-color: #dc2626;
      }
    `;
    document.head.appendChild(style);
  }

  show(options: AIInputZoneOptions): void {
    if (this.viewZoneId) {
      this.hide();
    }

    this.currentAfterLine = options.afterLineNumber;

    this.editor.changeViewZones((changeAccessor) => {
      const container = document.createElement('div');

      if (options.mode === 'loading') {
        container.className = 'ai-input-zone-loading';

        const loadingContent = document.createElement('div');
        loadingContent.className = 'ai-loading-content';

        const dots = document.createElement('div');
        dots.className = 'ai-loading-dots';
        dots.innerHTML = '<span></span><span></span><span></span>';

        const text = document.createElement('span');
        text.textContent = 'AI 正在思考...';

        loadingContent.appendChild(dots);
        loadingContent.appendChild(text);
        container.appendChild(loadingContent);

        this.domNode = container;
        this.textareaElement = null;

        this.viewZoneId = changeAccessor.addZone({
          afterLineNumber: options.afterLineNumber,
          heightInPx: 52,
          domNode: container,
          suppressMouseDown: false
        });
      } else if (options.mode === 'actions') {
        container.className = 'ai-input-zone-container';
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'ai-input-zone-actions';

        const handleAccept = () => {
          this.hide();
          options.onAccept?.();
        };

        const handleReject = () => {
          this.hide();
          options.onReject?.();
        };

        const handleRegenerate = () => {
          this.hide();
          options.onRegenerate?.();
        };

        this.globalKeyHandler = (e: KeyboardEvent) => {
          if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
            e.preventDefault();
            e.stopPropagation();
            console.log('⌘ + Enter pressed');
            handleAccept();
          } else if ((e.metaKey || e.ctrlKey) && e.key === 'Backspace') {
            e.preventDefault();
            e.stopPropagation();
            console.log('⌘ + Backspace pressed');
            handleReject();
          } else if (e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            handleReject();
          }
        };

        document.addEventListener('keydown', this.globalKeyHandler);

        const acceptBtn = document.createElement('button');
        acceptBtn.className = 'ai-input-zone-btn ai-input-zone-btn-accept';
        acceptBtn.innerHTML = `
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>接受 (⌘↩)</span>
        `;
        acceptBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          console.log('✅ Accept button clicked');
          handleAccept();
        });
        acceptBtn.addEventListener('mousedown', (e) => {
          e.stopPropagation();
        });

        const rejectBtn = document.createElement('button');
        rejectBtn.className = 'ai-input-zone-btn ai-input-zone-btn-reject';
        rejectBtn.innerHTML = `
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
          <span>拒绝 (⌘⌫)</span>
        `;
        rejectBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          console.log('❌ Reject button clicked');
          handleReject();
        });
        rejectBtn.addEventListener('mousedown', (e) => {
          e.stopPropagation();
        });

        const regenerateBtn = document.createElement('button');
        regenerateBtn.className = 'ai-input-zone-btn';
        regenerateBtn.innerHTML = `
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <defs>
              <linearGradient id="ai-sparkle-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#667eea"/>
                <stop offset="100%" style="stop-color:#764ba2"/>
              </linearGradient>
            </defs>
            <path d="M12 2l2.4 7.2H22l-6 4.8 2.4 7.2L12 16l-6.4 5.2L8 14 2 9.2h7.6L12 2z" 
                  fill="url(#ai-sparkle-gradient)"/>
          </svg>
          <span>重新生成</span>
        `;
        regenerateBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          console.log('🔄 Regenerate button clicked');
          handleRegenerate();
        });
        regenerateBtn.addEventListener('mousedown', (e) => {
          e.stopPropagation();
        });

        actionsDiv.appendChild(acceptBtn);
        actionsDiv.appendChild(rejectBtn);
        if (options.onRegenerate) {
          actionsDiv.appendChild(regenerateBtn);
        }

        container.appendChild(actionsDiv);

        this.domNode = container;
        this.textareaElement = null;

        this.viewZoneId = changeAccessor.addZone({
          afterLineNumber: options.afterLineNumber,
          heightInPx: 52,
          domNode: container,
          suppressMouseDown: false
        });
      } else {
        container.className = 'ai-input-zone-container';

        const wrapper = document.createElement('div');
        wrapper.className = 'ai-input-wrapper';

        const textarea = document.createElement('textarea');
        textarea.className = 'ai-input-zone-textarea';
        textarea.placeholder =
          options.placeholder || 'Describe how you want to modify this code...';
        textarea.rows = 1;

        const sendBtn = document.createElement('button');
        sendBtn.className = 'ai-send-btn';
        sendBtn.disabled = true;
        sendBtn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        `;

        textarea.addEventListener('input', () => {
          this.autoResize(textarea);
          sendBtn.disabled = !textarea.value.trim();
        });

        sendBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const prompt = textarea.value.trim();
          if (prompt) {
            options.onSubmit(prompt);
          }
        });

        const handleKeyDown = (e: KeyboardEvent) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            const prompt = textarea.value.trim();
            if (prompt) {
              options.onSubmit(prompt);
            }
          } else if (e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            options.onCancel();
          }
        };

        textarea.addEventListener('keydown', handleKeyDown);

        this.globalKeyHandler = (e: KeyboardEvent) => {
          if (e.key === 'Escape' && this.viewZoneId) {
            e.preventDefault();
            e.stopPropagation();
            options.onCancel();
          }
        };

        document.addEventListener('keydown', this.globalKeyHandler);

        const stopPropagation = (e: Event) => {
          e.stopPropagation();
        };

        const focusTextarea = () => {
          setTimeout(() => textarea.focus(), 0);
        };

        textarea.addEventListener('mousedown', (e) => {
          e.stopPropagation();
        });

        textarea.addEventListener('click', (e) => {
          e.stopPropagation();
          focusTextarea();
        });

        textarea.addEventListener('focus', stopPropagation);

        sendBtn.addEventListener('mousedown', stopPropagation);

        wrapper.addEventListener('mousedown', (e) => {
          e.stopPropagation();
        });

        wrapper.addEventListener('click', (e) => {
          e.stopPropagation();
          focusTextarea();
        });

        container.addEventListener('mousedown', (e) => {
          e.stopPropagation();
        });

        container.addEventListener('click', (e) => {
          e.stopPropagation();
          focusTextarea();
        });

        wrapper.appendChild(textarea);
        wrapper.appendChild(sendBtn);
        container.appendChild(wrapper);

        this.domNode = container;
        this.textareaElement = textarea;

        this.viewZoneId = changeAccessor.addZone({
          afterLineNumber: options.afterLineNumber,
          heightInPx: 52,
          domNode: container,
          suppressMouseDown: false
        });

        setTimeout(() => {
          textarea.focus();
        }, 100);
      }
    });
  }

  private autoResize(textarea: HTMLTextAreaElement): void {
    textarea.style.height = 'auto';
    const scrollHeight = textarea.scrollHeight;
    const newHeight = Math.min(Math.max(scrollHeight, 32), 200);
    textarea.style.height = newHeight + 'px';

    if (this.viewZoneId) {
      const totalHeight = newHeight + 60;
      this.editor.changeViewZones((changeAccessor) => {
        if (this.viewZoneId) {
          changeAccessor.layoutZone(this.viewZoneId);
        }
      });
    }
  }

  hide(): void {
    if (this.globalKeyHandler) {
      document.removeEventListener('keydown', this.globalKeyHandler);
      this.globalKeyHandler = null;
    }

    if (this.viewZoneId) {
      this.editor.changeViewZones((changeAccessor) => {
        if (this.viewZoneId) {
          changeAccessor.removeZone(this.viewZoneId);
        }
      });
      this.viewZoneId = null;
    }
    this.domNode = null;
    this.textareaElement = null;
  }

  isVisible(): boolean {
    return this.viewZoneId !== null;
  }

  dispose(): void {
    this.hide();
  }
}
