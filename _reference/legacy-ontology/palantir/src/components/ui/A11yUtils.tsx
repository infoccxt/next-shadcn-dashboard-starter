'use client';

import type { ReactNode } from 'react';

/**
 * 可访问性辅助工具
 * 提供统一的ARIA属性和键盘导航支持
 */

// 键盘事件处理类型
export type KeyboardEventHandler = (e: React.KeyboardEvent) => void;

/**
 * 处理键盘导航
 * @param e 键盘事件
 * @param onSelect 选择回调
 */
export const handleKeyboardNavigation = (
  e: React.KeyboardEvent,
  onSelect?: () => void
) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    onSelect?.();
  }
};

/**
 * 获取焦点可见性样式类
 */
export const focusVisibleClasses =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background';

/**
 * 无障碍标签组件
 */
export function ScreenReaderOnly({ children }: { children: ReactNode }) {
  return <span className='sr-only'>{children}</span>;
}

/**
 * 无障碍焦点指示器
 */
export function FocusIndicator({ visible }: { visible: boolean }) {
  return (
    <div
      className={`transition-all duration-200 ease-in-out ${visible ? 'opacity-100' : 'opacity-0'}`}
      aria-hidden='true'
    />
  );
}

/**
 * 可访问的按钮包装器
 */
export function AccessibleButtonWrapper({
  children,
  onClick,
  role = 'button',
  tabIndex = 0,
  className
}: {
  children: ReactNode;
  onClick?: () => void;
  role?: string;
  tabIndex?: number;
  className?: string;
}) {
  return (
    <div
      role={role}
      tabIndex={tabIndex}
      onClick={onClick}
      onKeyDown={(e) => handleKeyboardNavigation(e, onClick)}
      className={`cursor-pointer ${focusVisibleClasses} ${className}`}
    >
      {children}
    </div>
  );
}
