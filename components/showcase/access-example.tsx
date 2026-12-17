"use client"

import { useState } from "react"

import styles from "./security.module.css"

const memberships = ["Member", "Admin"] as const

export function AccessExample() {
  const [role, setRole] = useState<(typeof memberships)[number]>("Member")
  const allowed = role === "Admin"
  return (
    <div className={styles.example}>
      <small>Interactive example</small>
      <div
        className={styles.choices}
        role="group"
        aria-label="Active membership"
      >
        {memberships.map((membership) => (
          <button
            key={membership}
            type="button"
            aria-pressed={role === membership}
            aria-controls="access-result"
            onClick={() => setRole(membership)}
          >
            {membership}
          </button>
        ))}
      </div>
      <div className={styles.trace}>
        <span>Account 07</span>
        <i />
        <b>API</b>
        <i />
        <span>Ledger</span>
      </div>
      <div id="access-result" role="status" aria-atomic="true">
        <strong className={allowed ? styles.allowed : undefined}>
          {allowed ? "200 · Allowed" : "403 · Forbidden"}
        </strong>
        <p>
          {allowed
            ? "Admin access includes cooperative totals."
            : "Member access excludes cooperative totals."}
        </p>
      </div>
    </div>
  )
}
