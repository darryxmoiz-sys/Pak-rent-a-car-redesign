"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { PhoneIcon, ChatIcon, Facebook, Instagram, TikTok } from "./Icons";
import { S, tel, wa } from "@/lib/site";

const base = "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold transition active:scale-95 hover:-translate-y-0.5";
export const CallBtn = ({ className = "" }) => <a href={tel} data-track="call" className={`${base} bg-race text-white hover:bg-darkred ${className}`}><PhoneIcon />Call now</a>;
export const WaBtn = ({ msg, className = "", label = "WhatsApp us" }: { msg?: string; className?: string; label?: string }) => <a href={wa(msg)} target="_blank" rel="noopener" data-track="whatsapp" className={`${base} bg-wa text-obsidian hover:brightness-110 ${className}`}><ChatIcon />{label}</a>;
export const TextLink = ({ href, children }: { href: string; children: React.ReactNode }) => <Link href={href} className="font-semibold text-brightred underline-offset-4 hover:underline">{children}</Link>;

export function Socials({ className = "" }: { className?: string }) {
  const items = [["Facebook", S.SOCIAL.facebook, <Facebook key="f" />], ["Instagram", S.SOCIAL.instagram, <Instagram key="i" />], ["TikTok", S.SOCIAL.tiktok, <TikTok key="t" />]] as const;
  return <ul className={`flex items-center gap-2 ${className}`}>{items.map(([l, h, i]) => <li key={l}><a href={h} target="_blank" rel="noopener" aria-label={`${S.BUSINESS} on ${l}`} className="grid h-10 w-10 place-items-center rounded-full border border-ice/25 transition hover:border-brightred hover:text-brightred active:scale-90">{i}</a></li>)}</ul>;
}
export const Rule = () => <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: .6 }} className="mb-4 h-1 w-16 origin-left bg-race" />;
export const Wrap = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <div className={`mx-auto w-full max-w-6xl px-5 ${className}`}>{children}</div>;
