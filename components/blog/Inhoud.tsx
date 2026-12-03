import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import type { Blok } from "@/lib/blog";

/** Zet **vet** en [tekst](/pad) om naar opmaak en interne links. */
export function Inline({ tekst }: { tekst: string }) {
  const delen = tekst.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {delen.map((d, i) => {
        const vet = d.match(/^\*\*([^*]+)\*\*$/);
        if (vet) return <strong key={i}>{vet[1]}</strong>;
        const link = d.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) return <Link key={i} href={link[2]}>{link[1]}</Link>;
        return <Fragment key={i}>{d}</Fragment>;
      })}
    </>
  );
}

export function BlokView({ blok }: { blok: Blok }): ReactNode {
  if ("h2" in blok) return <h2>{blok.h2}</h2>;
  if ("p" in blok) return <p><Inline tekst={blok.p} /></p>;
  if ("tip" in blok) return <p className="art-tip"><Inline tekst={blok.tip} /></p>;
  if ("ul" in blok) return <ul>{blok.ul.map((t, i) => <li key={i}><Inline tekst={t} /></li>)}</ul>;
  if ("ol" in blok) return <ol>{blok.ol.map((t, i) => <li key={i}><Inline tekst={t} /></li>)}</ol>;
  const { label, hij, fout, jij } = blok.chat;
  return (
    <div className="art-chat">
      {label && <p className="chat-label">{label}</p>}
      <div className="bubble them">{hij}</div>
      {fout && (
        <>
          <p className="art-chat-tag neg">Liever niet</p>
          <div className="bubble you bad">{fout}</div>
        </>
      )}
      <p className="art-chat-tag pos">Beter</p>
      <div className="bubble you">{jij}</div>
    </div>
  );
}
