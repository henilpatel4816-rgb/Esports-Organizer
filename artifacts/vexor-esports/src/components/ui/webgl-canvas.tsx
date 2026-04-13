import { useState, useEffect, type ReactNode } from 'react';

let cachedSupport: boolean | null = null;

function checkWebGLSupport(): boolean {
  if (cachedSupport !== null) return cachedSupport;
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    cachedSupport = !!ctx;
    if (ctx && 'getExtension' in ctx) {
      const debugInfo = (ctx as WebGLRenderingContext).getExtension('WEBGL_debug_renderer_info');
      if (debugInfo) {
        const renderer = (ctx as WebGLRenderingContext).getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
        if (typeof renderer === 'string' && renderer.toLowerCase().includes('swiftshader')) {
          cachedSupport = false;
        }
      }
    }
  } catch {
    cachedSupport = false;
  }
  return cachedSupport;
}

interface WebGLCanvasProps {
  children: ReactNode;
  fallback?: ReactNode;
  className?: string;
}

export function WebGLCanvas({ children, fallback, className }: WebGLCanvasProps) {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setSupported(checkWebGLSupport());
  }, []);

  if (supported === null) return null;
  if (!supported) return <>{fallback ?? null}</>;

  return <div className={className}>{children}</div>;
}
