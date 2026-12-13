"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { ApiError } from "@/lib/api/client";
import {
  getAjWebContactsCount,
  getAjWebLeadsCount,
  parseAjWebContactsCount,
  parseAjWebLeadsCount,
} from "@/lib/api/aj-web";
import {
  getAjEmailEditorContactsCount,
  getAjEmailEditorLeadsCount,
  parseAjEmailEditorContactsCount,
  parseAjEmailEditorLeadsCount,
} from "@/lib/api/aj-email-editor";

export default function DashboardPage() {
  const { user, token } = useAuth();
  const [webCount, setWebCount] = useState<number | null>(null);
  const [webError, setWebError] = useState<string | null>(null);
  const [webLoading, setWebLoading] = useState(false);
  const [webContactsCount, setWebContactsCount] = useState<number | null>(
    null
  );
  const [webContactsError, setWebContactsError] = useState<string | null>(
    null
  );
  const [webContactsLoading, setWebContactsLoading] = useState(false);
  const [emailCount, setEmailCount] = useState<number | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailContactsCount, setEmailContactsCount] = useState<number | null>(
    null
  );
  const [emailContactsError, setEmailContactsError] = useState<string | null>(
    null
  );
  const [emailContactsLoading, setEmailContactsLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      setWebCount(null);
      setWebError(null);
      setWebLoading(false);
      setWebContactsCount(null);
      setWebContactsError(null);
      setWebContactsLoading(false);
      setEmailCount(null);
      setEmailError(null);
      setEmailLoading(false);
      setEmailContactsCount(null);
      setEmailContactsError(null);
      setEmailContactsLoading(false);
      return;
    }
    let cancelled = false;
    setWebLoading(true);
    setWebError(null);
    setWebContactsLoading(true);
    setWebContactsError(null);
    setEmailLoading(true);
    setEmailError(null);
    setEmailContactsLoading(true);
    setEmailContactsError(null);

    (async () => {
      try {
        const res = await getAjWebLeadsCount(token);
        const n = parseAjWebLeadsCount(res);
        if (!cancelled) {
          if (n === null) setWebError("Unexpected count response");
          else setWebCount(n);
        }
      } catch (e) {
        if (!cancelled) {
          setWebCount(null);
          setWebError(
            e instanceof ApiError ? e.message : "Failed to load lead count"
          );
        }
      } finally {
        if (!cancelled) setWebLoading(false);
      }
    })();

    (async () => {
      try {
        const res = await getAjWebContactsCount(token);
        const n = parseAjWebContactsCount(res);
        if (!cancelled) {
          if (n === null) setWebContactsError("Unexpected count response");
          else setWebContactsCount(n);
        }
      } catch (e) {
        if (!cancelled) {
          setWebContactsCount(null);
          setWebContactsError(
            e instanceof ApiError ? e.message : "Failed to load contact count"
          );
        }
      } finally {
        if (!cancelled) setWebContactsLoading(false);
      }
    })();

    (async () => {
      try {
        const res = await getAjEmailEditorLeadsCount(token);
        const n = parseAjEmailEditorLeadsCount(res);
        if (!cancelled) {
          if (n === null) setEmailError("Unexpected count response");
          else setEmailCount(n);
        }
      } catch (e) {
        if (!cancelled) {
          setEmailCount(null);
          setEmailError(
            e instanceof ApiError ? e.message : "Failed to load lead count"
          );
        }
      } finally {
        if (!cancelled) setEmailLoading(false);
      }
    })();

    (async () => {
      try {
        const res = await getAjEmailEditorContactsCount(token);
        const n = parseAjEmailEditorContactsCount(res);
        if (!cancelled) {
          if (n === null) setEmailContactsError("Unexpected count response");
          else setEmailContactsCount(n);
        }
      } catch (e) {
        if (!cancelled) {
          setEmailContactsCount(null);
          setEmailContactsError(
            e instanceof ApiError ? e.message : "Failed to load contact count"
          );
        }
      } finally {
        if (!cancelled) setEmailContactsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [token]);

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 sm:space-y-10">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Signed in as {user?.name?.trim() || user?.email}
        </p>
      </div>

      <section
        className="rounded-xl border border-zinc-200 bg-zinc-50/80 p-5 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6"
        aria-labelledby="web-leads-heading"
      >
        <div className="border-b border-zinc-200 pb-4 dark:border-zinc-800">
          <h2
            id="web-leads-heading"
            className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
          >
            Web leads
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            AJ Web — site visitors and form contacts
          </p>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-sm font-medium text-zinc-500">Leads</h3>
            {webLoading ? (
              <p className="mt-2 text-sm text-zinc-500">Loading…</p>
            ) : webError ? (
              <p className="mt-2 text-sm text-amber-700 dark:text-amber-400">
                {webError}
              </p>
            ) : (
              <p className="mt-2 text-3xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">
                {webCount ?? "—"}
              </p>
            )}
            <Link
              href="/aj-web/leads"
              className="mt-3 inline-block text-sm font-medium text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300"
            >
              View all leads →
            </Link>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-sm font-medium text-zinc-500">
              Contact leads
            </h3>
            {webContactsLoading ? (
              <p className="mt-2 text-sm text-zinc-500">Loading…</p>
            ) : webContactsError ? (
              <p className="mt-2 text-sm text-amber-700 dark:text-amber-400">
                {webContactsError}
              </p>
            ) : (
              <p className="mt-2 text-3xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">
                {webContactsCount ?? "—"}
              </p>
            )}
            <Link
              href="/aj-web/contacts"
              className="mt-3 inline-block text-sm font-medium text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300"
            >
              View contact leads →
            </Link>
          </div>
        </div>
      </section>

      <section
        className="rounded-xl border border-zinc-200 bg-zinc-50/80 p-5 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6"
        aria-labelledby="web-email-leads-heading"
      >
        <div className="border-b border-zinc-200 pb-4 dark:border-zinc-800">
          <h2
            id="web-email-leads-heading"
            className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
          >
            Web email leads
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            AJ Email Editor — email-app visitors and form contacts
          </p>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-sm font-medium text-zinc-500">Leads</h3>
            {emailLoading ? (
              <p className="mt-2 text-sm text-zinc-500">Loading…</p>
            ) : emailError ? (
              <p className="mt-2 text-sm text-amber-700 dark:text-amber-400">
                {emailError}
              </p>
            ) : (
              <p className="mt-2 text-3xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">
                {emailCount ?? "—"}
              </p>
            )}
            <Link
              href="/aj-email-editor/leads"
              className="mt-3 inline-block text-sm font-medium text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300"
            >
              View all leads →
            </Link>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-sm font-medium text-zinc-500">
              Contact leads
            </h3>
            {emailContactsLoading ? (
              <p className="mt-2 text-sm text-zinc-500">Loading…</p>
            ) : emailContactsError ? (
              <p className="mt-2 text-sm text-amber-700 dark:text-amber-400">
                {emailContactsError}
              </p>
            ) : (
              <p className="mt-2 text-3xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">
                {emailContactsCount ?? "—"}
              </p>
            )}
            <Link
              href="/aj-email-editor/contacts"
              className="mt-3 inline-block text-sm font-medium text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300"
            >
              View contact leads →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
