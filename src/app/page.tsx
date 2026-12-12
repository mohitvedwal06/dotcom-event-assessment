import LiveStatusBar from "@/components/LiveStatusBar";
import LivePlayer from "@/components/LivePlayer";
import TvNewsSidebar from "@/components/TvNewsSidebar";
import EventsCalendar from "@/components/EventsCalendar";
import EievTv from "@/components/EievTv";
import NewsSection from "@/components/NewsSection";

export default function Home() {
  return (
    <main id="content">
      <h1 className="sr-only">EIEV.TV – The digital home of equestrian sports</h1>
      <LiveStatusBar />
      <section aria-label="Live" className="mx-auto max-w-[1200px] px-4 pb-10 pt-6 md:px-6">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
          <LivePlayer />
          <TvNewsSidebar />
        </div>
      </section>
      <EventsCalendar />
      <EievTv />
      <NewsSection />
    </main>
  );
}
