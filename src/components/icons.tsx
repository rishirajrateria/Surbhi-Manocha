const base = { width: 22, height: 22, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
export const Phone = () => (
  <svg viewBox="0 0 24 24" {...base}><path d="M5 3.5h3.4l1.7 4.4-2.2 1.6a12.5 12.5 0 0 0 6.6 6.6l1.6-2.2 4.4 1.7V19a2 2 0 0 1-2.2 2A17.3 17.3 0 0 1 3 5.7 2 2 0 0 1 5 3.5Z" /></svg>
);
export const WhatsApp = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.2-1.4A9.9 9.9 0 1 0 12 2Zm0 18.1c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.1 8.1 0 1 1 12 20.100Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.200-.4.700-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.300-.2.300-.9.900-.9 2.100s.9 2.500 1 2.600c.1.200 1.800 2.700 4.300 3.800 1.600.7 2.200.7 3 .6.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.300-.2-.500-.300Z" /></svg>
);
export const Arrow = ({ left = false }) => (
  <svg viewBox="0 0 24 24" {...base} style={left ? { rotate: "180deg" } : undefined}><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
);
export const Menu = () => <svg viewBox="0 0 24 24" {...base} width={28} height={28}><path d="M4 8h16M4 16h16" /></svg>;
