import { redirect } from "next/navigation";
import { authReady, isAdmin } from "@/lib/auth";
import { hasDb } from "@/lib/db";
import { login } from "../actions";
import { ActionForm } from "../ui";

export const metadata = { title: "Log in" };
export default async function Login() {
  if (await isAdmin()) redirect("/admin");
  const missing = [!hasDb && "DATABASE_URL", !authReady() && "ADMIN_PASSWORD (10 characters or more) and SESSION_SECRET (32 or more)"].filter(Boolean);
  return (
    <main className="login">
      <div className="card stackf">
        <h1>Log in</h1>
        {missing.length > 0 && <p className="notice">Setup is not finished. Add {missing.join(", and ")} to the hosting environment, then redeploy.</p>}
        <ActionForm action={login} submit="Log in">
          <input type="text" name="username" autoComplete="username" defaultValue="admin" hidden readOnly />
          <div className="f"><label htmlFor="pw">Password</label><input id="pw" name="password" type="password" autoComplete="current-password" required autoFocus /></div>
        </ActionForm>
      </div>
    </main>
  );
}
