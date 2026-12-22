import { workspaceEntryLinks } from "@/lib/workspace-entry";

export function WorkspaceAuthActions({ pathname = "" }: { pathname?: string }) {
  const links = workspaceEntryLinks(pathname);
  const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006FE8]";
  return (
    <div data-workspace-auth="true" className="my-6 flex flex-wrap items-center gap-3">
      <a href={links.signup} className={`innovtech-button ${focus}`}>Sign up</a>
      <a href={links.login} className={`innovtech-button innovtech-button-secondary ${focus}`}>Sign in</a>
    </div>
  );
}
