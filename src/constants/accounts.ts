/**
 * @file src/constants/accounts.ts
 * @desc The accounts hub's static config. haruhime.moe is the only app that runs osu! sign-in and
 *       issues sessions; packs, pools and bb read them. HUB_HOSTS is the exact-hostname allowlist
 *       a satellite's absolute `?next=` must match (next-kit's safeAbsoluteNext: never a suffix
 *       match), TRUSTED_ORIGINS the same hosts as better-auth's trustedOrigins, so sign-in may
 *       land back on them. CONNECTED_APPS is /account's list of the apps one account opens.
 * @author David @dvhsh (https://dvh.sh)
 * @created Tue Oct 6, 2026
 * @modified Sun Oct 11, 2026
 */

import { LOCALES } from "@haruhimemoe/messages";
import type { AccountApp } from "@haruhimemoe/next-kit/account";
import { SHARED_MARKER_COOKIE } from "@haruhimemoe/next-kit/auth-react";

/** The readable "signed in" marker, shared by the hub and every satellite. */
export const SIGNED_IN_COOKIE = SHARED_MARKER_COOKIE;

/** Where sign-in lands without a (safe) `next`. */
export const DEFAULT_AFTER_SIGN_IN = "/account";

/** The hosts sign-in may send a visitor back to, matched exactly. */
export const HUB_HOSTS: readonly string[] = [
  "haruhime.moe",
  "www.haruhime.moe",
  "packs.haruhime.moe",
  "pools.haruhime.moe",
  "bb.haruhime.moe",
  "harumin.haruhime.moe",
  "tourney.haruhime.moe",
  "train.haruhime.moe",
];

/** HUB_HOSTS as https origins, for better-auth's trustedOrigins. */
export const TRUSTED_ORIGINS: readonly string[] = HUB_HOSTS.map((host) => `https://${host}`);

/** One app a haruhime account signs in to. */
export type ConnectedApp = { name: string; url: string; line: string };

/** The apps /account lists, in TOOLS order (sheets joins when it launches). */
export const CONNECTED_APPS: readonly ConnectedApp[] = [
  { name: "packs", url: "https://packs.haruhime.moe", line: "Your packs and downloads." },
  { name: "pools", url: "https://pools.haruhime.moe", line: "The pools you make and edit." },
  { name: "bb", url: "https://bb.haruhime.moe", line: "Your saved BBCode and templates." },
  {
    name: "harumin",
    url: "https://harumin.haruhime.moe",
    line: "The bot's dashboard, and your osu! name in Discord.",
  },
  {
    name: "tourney",
    url: "https://tourney.haruhime.moe",
    line: "The tournaments you host and the ones you play in.",
  },
  {
    name: "train",
    url: "https://train.haruhime.moe",
    line: "Your skill notes, saved pools, practice and teams.",
  },
];

/**
 * The apps account export, delete and the inbox fan out to, each with the env var holding its
 * secret (that app's ACCOUNT_FANOUT_SECRET).
 */
export const ACCOUNT_APPS: readonly AccountApp[] = [
  { id: "bb", name: "bb", baseUrl: "https://bb.haruhime.moe", secretEnv: "ACCOUNT_SECRET_BB" },
  {
    id: "packs",
    name: "packs",
    baseUrl: "https://packs.haruhime.moe",
    secretEnv: "ACCOUNT_SECRET_PACKS",
  },
  {
    id: "pools",
    name: "pools",
    baseUrl: "https://pools.haruhime.moe",
    secretEnv: "ACCOUNT_SECRET_POOLS",
  },
  {
    id: "tourney",
    name: "tourney",
    baseUrl: "https://tourney.haruhime.moe",
    secretEnv: "ACCOUNT_SECRET_TOURNEY",
  },
  {
    id: "train",
    name: "train",
    baseUrl: "https://train.haruhime.moe",
    secretEnv: "ACCOUNT_SECRET_TRAIN",
  },
];

/** The locales the hub serves: every locale @haruhimemoe/messages carries. */
export const HUB_LOCALES = { locales: LOCALES, defaultLocale: "en" };

/**
 * @function accountMenuItems
 * @param t {(key: string) => string} the "hub" translator
 * @returns {{ href: string; label: string }[]} the header's account menu links; Sign out comes
 *          after them
 */
export const accountMenuItems = (t: (key: string) => string): { href: string; label: string }[] => [
  { href: "/account", label: t("nav.account") },
];
