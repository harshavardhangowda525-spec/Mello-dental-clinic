/** Re-mounts on every navigation, so the navy curtain lifts off each new page. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <><div className="curtain" aria-hidden />{children}</>;
}
