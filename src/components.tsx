import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

/** React wrappers emitting the exact rui-* classes from run-ui.css. No new styles. */
export function Button({ variant = 'secondary', size, className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' | 'ghost'; size?: 'sm' | 'lg' }) {
  return <button className={`rui-btn rui-btn-${variant}${size ? ` rui-btn-${size}` : ''} ${className}`.trim()} {...props} />;
}
export function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`rui-card ${className}`.trim()} {...props} />;
}
export function Badge({ tone = 'slate', children }: { tone?: 'green' | 'red' | 'amber' | 'blue' | 'slate'; children: ReactNode }) {
  return <span className={`badge b-${tone}`}>{children}</span>;
}
export function Navbar({ brand, children }: { brand: ReactNode; children?: ReactNode }) {
  return (<header className="rui-navbar rui-navbar-brand"><a className="rui-brand" href="/">{brand}</a><div className="rui-nav-actions">{children}</div></header>);
}
export function SidebarLink({ active, count, children, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean; count?: number }) {
  return (<button className={`inc-side-link${active ? ' active' : ''}`} {...props}><span className="inc-side-left">{children}</span>{count !== undefined && <span className="inc-count-pill">{count}</span>}</button>);
}
