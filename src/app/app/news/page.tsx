import { PageTitle } from "@/components/PageTitle";
import { T } from "@/components/T";
import { Card, DemoBadge, Tag } from "@/components/ui";
import { NewsFeed } from "./NewsFeed";

export default function NewsPage() {
  return (
    <>
      <PageTitle bn="কৃষি সংবাদ" en="Agri news" badge={false} />
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <DemoBadge>
          <T bn="নমুনা শিরোনাম — প্রকৃত সংবাদ নয়" en="Sample headlines — not real news" />
        </DemoBadge>
        <Card className="flex items-center gap-3 px-4 py-2.5">
          <span className="font-bn text-xs text-ink-500">
            <T bn="আপনার জন্য সাজানো:" en="Personalised for:" />
          </span>
          <Tag tone="leaf">
            <T bn="আমন ধান" en="Aman rice" />
          </Tag>
          <Tag tone="leaf">
            <T bn="বোরো ধান" en="Boro rice" />
          </Tag>
          <Tag tone="leaf">
            <T bn="কুড়িগ্রাম" en="Kurigram" />
          </Tag>
        </Card>
      </div>
      <NewsFeed />
      <p className="mt-6 text-center font-bn text-xs text-ink-400">
        <T
          bn="আমরা শুধু শিরোনাম, ছোট সারাংশ ও মূল খবরের লিংক দেখাই — পুরো লেখা কখনো নয়।"
          en="We show only the headline, a short summary and a link to the original article — never the full text."
        />
      </p>
    </>
  );
}
