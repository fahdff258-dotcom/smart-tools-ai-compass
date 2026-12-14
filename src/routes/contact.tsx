import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { CONTACT_EMAIL, X_HANDLE, X_URL } from "@/lib/site";

export const Route = createFileRoute("/contact")({ staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "تواصل معنا — SmartAI Hub" },
      { name: "description", content: "تواصل مع فريق SmartAI Hub لاقتراح أداة أو إرسال ملاحظاتك." },
      { property: "og:title", content: "تواصل معنا — SmartAI Hub" },
      { property: "og:description", content: "تواصل مع فريق SmartAI Hub لاقتراح أداة أو إرسال ملاحظاتك." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="mb-6 text-4xl font-extrabold">تواصل <span className="text-gradient-brand">معنا</span></h1>
        <p className="mb-10 text-lg text-muted-foreground">
          لديك اقتراح لأداة جديدة أو ملاحظة؟ يسعدنا سماعك عبر البريد الإلكتروني.
        </p>
        <div className="rounded-2xl border border-border bg-card p-8 shadow-glow">
          <p className="mb-2 text-sm text-muted-foreground">البريد الإلكتروني</p>
          <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr" className="text-xl font-bold text-primary hover:underline">
            {CONTACT_EMAIL}
          </a>
          <p className="mb-2 mt-6 text-sm text-muted-foreground">تابعنا على X</p>
          <a href={X_URL} target="_blank" rel="noopener noreferrer" dir="ltr" className="text-xl font-bold text-primary hover:underline">
            @{X_HANDLE}
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}
