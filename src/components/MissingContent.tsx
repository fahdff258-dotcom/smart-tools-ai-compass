import { Link } from "@tanstack/react-router";
import { SiteLayout } from "./SiteLayout";
export function MissingContent() { return <SiteLayout><div className="mx-auto max-w-4xl px-4 py-20"><h1 className="mb-5 text-3xl font-bold">المحتوى غير موجود</h1><Link to="/" className="text-primary">العودة إلى الدليل</Link></div></SiteLayout>; }
export function ContentError() { return <SiteLayout><div className="mx-auto max-w-4xl px-4 py-20"><h1 className="mb-5 text-3xl font-bold">تعذر عرض المحتوى</h1><Link to="/" className="text-primary">العودة إلى الدليل</Link></div></SiteLayout>; }
