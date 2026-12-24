import { requireAdmin } from "@/lib/auth";
import { logout } from "../actions";
import { AdminNav } from "../ui";

export default async function Panel({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <>
      <header className="adm-bar"><div className="adm-in"><strong>Surbhi Manocha</strong><AdminNav /><a className="out" href="/" target="_blank">View site</a><form action={logout}><button>Log out</button></form></div></header>
      <main className="adm-in adm-main">{children}</main>
    </>
  );
}
