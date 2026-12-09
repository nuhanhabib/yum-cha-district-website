"use client";

import { useActionState, useState } from "react";
import { updateProfile, changePassword, deleteAccount } from "@/lib/actions/account";
import site from "@/lib/site";
import auth from "@/components/auth/Auth.module.css";
import styles from "./Profile.module.css";

function Status({ state }) {
  if (state?.error) return <div className={auth.alert}>{state.error}</div>;
  if (state?.ok) return <div className={`${auth.alert} ${auth.ok}`}>{state.ok}</div>;
  return null;
}

export default function Settings({ user }) {
  const [profile, saveProfile, savingProfile] = useActionState(updateProfile, null);
  const [pw, savePw, savingPw] = useActionState(changePassword, null);
  const [del, doDelete, deleting] = useActionState(deleteAccount, null);
  const [showDelete, setShowDelete] = useState(false);

  return (
    <div className={styles.settings}>
      <form action={saveProfile} className={`${styles.panel} ${auth.form}`}>
        <h3>Your details</h3>
        <Status state={profile} />
        <label className={auth.field}>
          <span>Name</span>
          <input name="name" defaultValue={user.name} required />
        </label>
        <label className={auth.field}>
          <span>Email</span>
          <input value={user.email} disabled readOnly />
        </label>
        <label className={auth.field}>
          <span>Phone (optional)</span>
          <input name="phone" type="tel" defaultValue={user.phone} placeholder="+880 1XXX-XXXXXX" />
        </label>
        <label className={auth.field}>
          <span>Usual branch</span>
          <select name="favoriteBranch" defaultValue={user.favoriteBranch}>
            {site.branches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </label>
        <button className="btn btn-primary" disabled={savingProfile}>
          {savingProfile ? "Saving…" : "Save changes"}
        </button>
      </form>

      <div className={styles.settingsSide}>
        <form action={savePw} className={`${styles.panel} ${auth.form}`}>
          <h3>Change password</h3>
          <Status state={pw} />
          <label className={auth.field}>
            <span>Current password</span>
            <input name="current" type="password" autoComplete="current-password" required />
          </label>
          <label className={auth.field}>
            <span>New password</span>
            <input name="next" type="password" autoComplete="new-password" minLength={8} required />
          </label>
          <button className="btn btn-dark" disabled={savingPw}>
            {savingPw ? "Updating…" : "Update password"}
          </button>
        </form>

        <div className={`${styles.panel} ${styles.dangerZone}`}>
          <h3>Delete account</h3>
          <p>This removes your profile, saved tables and favourites for good.</p>
          {showDelete ? (
            <form action={doDelete} className={auth.form}>
              <Status state={del} />
              <label className={auth.field}>
                <span>Type your password to confirm</span>
                <input name="password" type="password" autoComplete="current-password" required />
              </label>
              <div className={styles.row}>
                <button className={`btn ${styles.danger}`} disabled={deleting}>
                  {deleting ? "Deleting…" : "Delete my account"}
                </button>
                <button type="button" className={styles.textBtn} onClick={() => setShowDelete(false)}>
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <button className={styles.textBtn} onClick={() => setShowDelete(true)}>
              I want to delete my account
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
