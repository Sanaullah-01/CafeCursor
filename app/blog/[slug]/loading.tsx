import { Footer } from "@/components/blog/footer";
import { Header } from "@/components/blog/header";

export default function BlogPostLoading() {
  return (
    <>
      <Header />
      <article className="mx-auto max-w-3xl animate-pulse px-4 py-10">
        <div className="h-4 w-32 rounded bg-muted" />
        <div className="mt-6 space-y-4 border-b border-border pb-8">
          <div className="flex gap-2">
            <div className="h-5 w-20 rounded-full bg-muted" />
            <div className="h-5 w-24 rounded bg-muted" />
          </div>
          <div className="h-10 w-full max-w-2xl rounded bg-muted" />
          <div className="h-6 w-full max-w-xl rounded bg-muted" />
        </div>
        <div className="mt-8 aspect-video w-full rounded-xl bg-muted" />
        <div className="space-y-3 py-10">
          <div className="h-4 w-full rounded bg-muted" />
          <div className="h-4 w-full rounded bg-muted" />
          <div className="h-4 w-full max-w-[83%] rounded bg-muted" />
        </div>
      </article>
      <Footer />
    </>
  );
}
