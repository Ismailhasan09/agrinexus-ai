import { LineChart } from "@/components/charts";
import { PageTitle } from "@/components/PageTitle";
import { Button, Card, CardHead, IconTile, Stat, Tag } from "@/components/ui";
import { field, ndviTrend } from "@/data/sample";
import { N, T } from "@/components/T";
import { SatelliteView } from "./SatelliteView";

export default function SatellitePage() {
  return (
    <>
      <PageTitle bn="স্যাটেলাইট পর্যবেক্ষণ" en="Satellite view · Sentinel-2" right={<Button variant="ghost" icon="edit"><T bn="মাঠের সীমানা আঁকুন" en="Draw field boundary" /></Button>} />
      <div className="grid gap-5 xl:grid-cols-[1.6fr_1fr]">
        <SatelliteView />
        <div className="space-y-4">
          <Card>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-bn text-lg font-semibold"><T bn={`ছবির তারিখ: ${field.imageDate.bn}`} en={`Image date: ${field.imageDate.en}`} /></div>
                <div className="font-bn text-xs text-ink-500">
                  <T bn="মেঘমুক্ত পিক্সেল ৮৬% · ৩১২টি পিক্সেল" en={`${field.clearPct}% cloud-free · ${field.pixels} pixels`} />
                </div>
              </div>
              <Tag tone="leaf" icon="check"><T bn="ভালো মান" en="Good quality" /></Tag>
            </div>
            <div className="mt-5 flex gap-3 border-t border-cream-200 pt-4">
              <Stat value={<N v={field.ndvi} />} label={<T bn="গড় NDVI" en="Mean NDVI" />} />
              <Stat value={<N v={field.baseline} />} label={<T bn="স্বাভাবিক" en="Usual" />} tone="muted" />
              <Stat value={<><N v={field.stressedPct} />%</>} label={<T bn="জমিতে চাপ" en="Area under stress" />} tone="clay" />
            </div>
          </Card>
          <Card className="border-clay-500/25 bg-clay-100/40">
            <div className="flex gap-3">
              <IconTile name="alert" tone="clay" />
              <div>
                <div className="font-bn text-base font-semibold"><T bn="উত্তর-পূর্ব কোণে NDVI কম" en="Low NDVI in the north-east corner" /></div>
                <p className="font-bn text-sm leading-relaxed text-ink-700"><T bn="এটি রোগনির্ণয় নয়, শুধু চাপের সংকেত। ঐ জায়গায় গিয়ে পাতার ছবি তুলুন।" en="This is not a diagnosis, only a stress signal. Go to that spot and photograph a leaf." /></p>
              </div>
            </div>
            <Button icon="camera" href="/app/crop-doctor/" className="mt-4 w-full">
              <T bn="ফসলের ডাক্তার খুলুন" en="Open Crop Doctor" />
            </Button>
          </Card>
          <Card>
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400"><T bn="কীভাবে কাজ করবে" en="How it will work" /></div>
            <ul className="mt-3 space-y-2 font-bn text-sm text-ink-700">
              <li>• NDVI = (B8 − B4) / (B8 + B4), <T bn="মেঘ ও ছায়া বাদ দিয়ে" en="cloud & shadow masked" /></li>
              <li>• <T bn="আগের মৌসুমের একই সময়ের সাথে তুলনা" en="Compared with the same crop stage in past seasons" /></li>
              <li>• <T bn="মেঘলা ছবি → “পর্যাপ্ত তথ্য নেই”, কখনো অনুমান নয়" en="Cloudy scene → “insufficient data”, never a guess" /></li>
            </ul>
          </Card>
        </div>
      </div>
      <Card className="mt-5">
        <CardHead
          bn="মৌসুমের প্রবণতা"
          en="Season trend — NDVI vs usual"
          right={
            <div className="flex gap-4 font-bn text-xs text-ink-500">
              <span className="flex items-center gap-1.5">
                <span className="h-[3px] w-5 rounded bg-leaf-600" /> <T bn="এই মৌসুম" en="This season" />
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-5 border-t-2 border-dashed border-ink-400" /> <T bn="স্বাভাবিক" en="Usual" />
              </span>
            </div>
          }
        />
        <LineChart
          width={900}
          height={230}
          min={0.25}
          max={0.9}
          yTicks={[0.3, 0.5, 0.7, 0.9]}
          xLabels={ndviTrend.labels}
          series={[
            { values: ndviTrend.baseline, color: "#9aa59d", dashed: true },
            { values: ndviTrend.thisSeason, color: "#237c44", dots: true },
          ]}
          markers={[{ index: 3, value: 0.67, label: { bn: "মেঘ · ছবি নেই", en: "Cloud · no image" } }]}
        />
      </Card>
    </>
  );
}
