import type { Manager } from '../lib/catalog.ts';

export function ManagerIcon({ manager, className }: { manager: Manager; className: string }) {
  // The icons are drawn for the dark page; one-color light ones turn black on the light page.
  const light = manager.iconOnLight;
  const shared = `object-contain ${className}`;
  if (light === 'black') return <img src={manager.icon} alt="" className={`${shared} brightness-0 dark:brightness-100`} />;
  if (!light) return <img src={manager.icon} alt="" className={shared} />;
  return (
    <>
      <img src={light} alt="" className={`${shared} dark:hidden`} />
      <img src={manager.icon} alt="" className={`${shared} hidden dark:block`} />
    </>
  );
}
