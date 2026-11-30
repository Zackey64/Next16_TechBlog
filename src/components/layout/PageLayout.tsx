import type { PropsWithChildren } from "react";

// [1] ページレイアウト
export function PageLayout({ children }: PropsWithChildren) {
  return (
    <div className="
      w-full max-w-6xl mx-auto flex-1
      grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_var(--container-xs)]
      content-start gap-8 px-4
    ">
      {children}
    </div>
  );
}

// [2] ヒーロー領域
export function Hero({ children }: PropsWithChildren) {
  return (
    <section className="
      col-span-full bg-secondary
      relative left-1/2 -translate-x-1/2 w-screen"
    >
      <div className="max-w-6xl mx-auto p-4">
        {children}
      </div>
    </section>
  );
}

// [3] メイン領域
export function Main({ children }: PropsWithChildren) {
  return (
    <main className="min-w-0">
      {children}
    </main>
  );
}

// [4] サイド領域
export function Sidebar({ children }: PropsWithChildren) {
  return (
    <aside className="min-w-0">
      {children}
    </aside>
  );
}