import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { Switch } from "./ui/switch";
import { needsAnswer, onConsentChange, readChoice, saveChoices } from "@/lib/consent";

const OPEN_SETTINGS = "open-privacy-settings";
export function openPrivacySettings() { window.dispatchEvent(new Event(OPEN_SETTINGS)); }
const actionClass = "flex-1 rounded-xl border border-primary bg-secondary px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary";

export function CookieConsent() {
  const pathname = useRouterState({ select: state => state.location.pathname });
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [gpc, setGpc] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const isPolicy = pathname === "/privacy";
  useEffect(() => {
    let active = true;
    const refresh = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setGpc("globalPrivacyControl" in navigator && navigator.globalPrivacyControl === true);
      needsAnswer(["analytics"]).then(required => { if (active) setOpen(required); }).catch(() => { if (active) setOpen(true); });
    };
    const showSettings = () => { setAnalytics(readChoice("analytics") === "granted"); setSettings(true); setOpen(true); };
    refresh();
    const unsubscribe = onConsentChange(refresh);
    window.addEventListener(OPEN_SETTINGS, showSettings);
    return () => { active = false; unsubscribe(); window.removeEventListener(OPEN_SETTINGS, showSettings); };
  }, []);
  useEffect(() => {
    const content = document.getElementById("site-content");
    if (content) content.inert = open && !isPolicy;
    return () => { if (content) content.inert = false; };
  }, [open, isPolicy]);
  useEffect(() => {
    if (!open || !isPolicy || !panel.current) return;
    const previous = document.body.style.paddingBottom;
    const element = panel.current;
    const resize = () => { document.body.style.paddingBottom = `${element.getBoundingClientRect().height + 16}px`; };
    resize();
    const observer = new ResizeObserver(resize); observer.observe(element);
    return () => { observer.disconnect(); document.body.style.paddingBottom = previous; };
  }, [open, isPolicy, settings]);
  const save = (grant: boolean) => { saveChoices({ analytics: grant ? "granted" : "denied" }); setOpen(false); setSettings(false); };
  const contents = <>
    <h2 id="consent-title" className="text-xl font-bold">{settings ? "إعدادات الخصوصية" : "خصوصيتك واختياراتك"}</h2>
    <p id="consent-description" className="text-sm leading-loose text-muted-foreground">نحسب الزيارات دون تحديد هويتك. إذا وافقت، نقيس النقرات أيضاً. يساعدنا ذلك على تحسين الموقع. <Link to="/privacy" className="font-semibold text-primary underline">سياسة الخصوصية</Link></p>
    {settings && <div className="space-y-4 rounded-xl border border-border p-4"><div><p className="font-semibold">الضرورية — مفعّلة دائماً</p><p className="mt-1 text-sm leading-relaxed text-muted-foreground">لتشغيل الاستضافة وحفظ اختياراتك. نحسب الزيارات دون تحديد هويتك.</p></div><div className="flex items-center justify-between gap-4"><label htmlFor="analytics-consent" className="text-sm font-semibold">التحليلات، مقدمة من Lovable</label><Switch id="analytics-consent" checked={analytics && !gpc} onCheckedChange={setAnalytics} disabled={gpc} dir="ltr" /></div>{gpc && <p className="text-sm text-muted-foreground">إشارة الخصوصية العامة في متصفحك تطبق الرفض؛ لا يمكن تفعيل التحليلات الاختيارية هنا.</p>}<button className={`${actionClass} w-full`} onClick={() => save(analytics && !gpc)}>حفظ الاختيارات</button></div>}
    <div className="flex gap-3"><button className={actionClass} onClick={() => save(false)}>رفض الكل</button><button className={actionClass} onClick={() => save(true)} disabled={gpc}>قبول الكل</button></div>
    {!settings && <button onClick={() => setSettings(true)} className="text-sm text-muted-foreground underline">إعدادات الخصوصية</button>}
  </>;
  if (!open) return null;
  if (isPolicy) return <div ref={panel} role="region" aria-labelledby="consent-title" className="fixed inset-x-3 bottom-3 z-50 mx-auto grid max-h-[65vh] max-w-xl gap-4 overflow-auto rounded-2xl border border-border bg-card p-5 shadow-card" dir="rtl">{contents}</div>;
  return <Dialog.Root open modal><Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" /><Dialog.Content aria-labelledby="consent-title" aria-describedby="consent-description" onEscapeKeyDown={event => event.preventDefault()} onPointerDownOutside={event => event.preventDefault()} className="fixed left-1/2 top-1/2 z-50 grid max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 overflow-auto rounded-2xl border border-border bg-card p-6 shadow-card" dir="rtl">{contents}</Dialog.Content></Dialog.Portal></Dialog.Root>;
}
