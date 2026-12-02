import { BarChart } from "@/components/charts";
import { Icon, type IconName } from "@/components/Icon";
import { PageTitle } from "@/components/PageTitle";
import { Bar, Button, Card, CardHead, IconTile, Stat } from "@/components/ui";
import { field, plan } from "@/data/sample";
import { N, T, Tk } from "@/components/T";

function Field({ icon, label, value }: { icon: IconName; label: React.ReactNode; value: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-cream-200 bg-cream-50 px-4 py-3 transition-colors hover:border-leaf-200">
      <IconTile name={icon} size={36} />
      <div className="min-w-0 flex-1">
        <div className="font-bn text-[11px] text-ink-400">{label}</div>
        <div className="truncate font-bn font-semibold">{value}</div>
      </div>
      <Icon name="down" size={17} className="text-ink-400" />
    </div>
  );
}

export default function PlannerPage() {
  const total = plan.costs.reduce((s, c) => s + c.v, 0);
  const income = plan.yieldMaund * plan.pricePerMaund;
  const maxCost = Math.max(...plan.costs.map((c) => c.v));

  return (
    <>
      <PageTitle bn="ফসল পরিকল্পনা" en="Crop Planner · water & cost estimate" />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6 [&>*:nth-child(-n+3)]:lg:col-span-2 [&>*:nth-child(n+4)]:lg:col-span-3">
        <Field icon="leaf" label={<T bn="ফসল" en="Crop" />} value={<T {...plan.crop} />} />
        <Field icon="map" label={<T bn="জমি" en="Land" />} value={<T bn={`${field.name.bn} · ২.৫ বিঘা`} en={`${field.name.en} · ${field.bigha} bigha`} />} />
        <Field icon="pin" label={<T bn="এলাকা" en="Location" />} value={<T bn="কুড়িগ্রাম সদর" en="Kurigram Sadar" />} />
        <Field icon="calendar" label={<T bn="মৌসুম" en="Season" />} value={<T {...plan.season} />} />
        <Field icon="pump" label={<T bn="সেচ পাম্প" en="Pump" />} value={<T {...plan.pump} />} />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2 [&>*]:min-w-0">
        <Card>
          <CardHead bn="কত পানি লাগবে" en="Water needed — full season" right={<IconTile name="drop" tone="river" size={40} />} />
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-display text-5xl font-semibold tracking-tight text-river-500">≈ <N v="1,100" /><span className="ml-1 font-bn text-xl"><T bn="মিমি" en="mm" /></span></div>
              <div className="font-bn text-xs text-ink-500"><T bn="পরিসীমা ১,০০০–১,২০০ মিমি" en={`Range ${plan.waterRange} mm`} /></div>
            </div>
            <div className="text-right">
              <div className="font-bn text-lg font-semibold"><T bn="≈ ৩,৭০০ ঘনমিটার" en="≈ 3,700 m³" /></div>
              <div className="font-bn text-xs text-ink-500"><T bn="≈ ৩৭ লক্ষ লিটার" en="≈ 3.7 million litres" /></div>
            </div>
          </div>
          <div className="mt-5">
            <BarChart values={plan.waterWeeks} labels={plan.waterLabels} highlight={[4, 5]} height={180} />
          </div>
          <div className="mt-1 flex gap-4 font-bn text-xs text-ink-500">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-sun-500" /> <T bn="জমি কাদা করা" en="Puddling" /></span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-river-500" /> <T bn="সাপ্তাহিক সেচ (মিমি)" en="Weekly irrigation (mm)" /></span>
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-2xl bg-river-100 px-4 py-3 font-bn text-sm text-river-600">
            <Icon name="pump" size={22} />
            <span>
              <T
                bn={<>পাম্প চলবে ≈ <b>৬২–৭৪ ঘণ্টা</b> · ডিজেল ≈ <b>৫৬–৬৭ লিটার</b></>}
                en={<>Pump runs ≈ <b>{plan.pumpHours} hours</b> · diesel ≈ <b>{plan.dieselL} litres</b></>}
              />
            </span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink-400">
            Method: FAO-56 — ETc = Kc × ET₀ − effective rain, plus puddling & percolation for rice. ET₀ from historical averages (NASA POWER), refreshed weekly with the Open-Meteo forecast.
          </p>
        </Card>

        <Card>
          <CardHead bn="মোট কত টাকা লাগবে" en="Total cost — land prep to harvest" right={<IconTile name="taka" tone="sun" size={40} />} />
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-display text-5xl font-semibold tracking-tight"><Tk v={total} /></div>
              <div className="font-bn text-xs text-ink-500"><T bn="পরিসীমা ৳৩৪,০০০–৪২,০০০" en="Range ৳34,000–42,000" /></div>
            </div>
            <div className="text-right">
              <div className="font-bn text-lg font-semibold"><Tk v={total / field.bigha} /></div>
              <div className="font-bn text-xs text-ink-500"><T bn="প্রতি বিঘা" en="per bigha" /></div>
            </div>
          </div>
          <div className="mt-4 divide-y divide-cream-200">
            {plan.costs.map((c) => (
              <div key={c.name.en} className="flex items-center gap-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <div className="truncate font-bn text-sm font-semibold"><T {...c.name} /></div>
                  <div className="truncate font-bn text-[11px] text-ink-400"><T bn={c.name.en} en={c.name.bn} /></div>
                </div>
                <Bar pct={(c.v / maxCost) * 100} color={"water" in c ? "bg-river-500" : "bg-leaf-500"} className="w-24 sm:w-32" />
                <div className="w-20 text-right font-bn text-sm font-semibold tabular-nums"><Tk v={c.v} /></div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 font-bn text-sm font-semibold text-leaf-600">
            <Icon name="edit" size={16} /> <T bn="দাম নিজে বদলাতে পারবেন" en="You can edit every price" />
          </div>
        </Card>

        <Card>
          <CardHead bn="কোন মাসে কত টাকা লাগবে" en="Monthly cash needed" />
          <BarChart
            values={plan.cash.map((c) => c.v)}
            labels={Object.fromEntries(plan.cash.map((c, i) => [i, c.m]))}
            highlight={[1]}
            color="#bfe2c3"
            highlightColor="#d9921f"
            height={190}
            valueLabels
            format={(v) => `${v / 1000}k`}
          />
          <div className="mt-4 flex gap-3 rounded-2xl bg-sun-100 px-4 py-3 font-bn text-sm text-sun-600">
            <Icon name="alert" size={20} className="mt-0.5" />
            <span>
              <T
                bn={<><b>জানুয়ারিতে ৳১৪,০০০</b> সবচেয়ে বেশি লাগবে (রোপণ ও সার)। পাসপোর্টসহ সমবায় বা এনজিওতে ঋণের আবেদন করতে পারেন।</>}
                en={<><b>January needs the most — ৳14,000</b> (transplanting & fertiliser). You can apply to a cooperative or NGO for credit with your passport.</>}
              />
            </span>
          </div>
        </Card>

        <div className="flex flex-col gap-5">
          <div className="rounded-[28px] bg-forest-900 p-6 text-cream-50">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-paddy-300"><T bn="Expected income & profit" en="সম্ভাব্য আয় ও লাভ" /></div>
            <div className="mt-1 font-bn text-xl font-semibold"><T bn="সম্ভাব্য আয় ও লাভ" en="Expected income & profit" /></div>
            <div className="mt-6 grid grid-cols-3 gap-3 [&>*]:min-w-0">
              <div>
                <div className="font-display text-xl font-semibold sm:text-3xl">≈<N v={plan.yieldMaund} /></div>
                <div className="font-bn text-xs text-cream-200/70"><T bn="মণ ফলন (১.৭৫ টন)" en={`maund yield (${plan.yieldTon} t)`} /></div>
              </div>
              <div>
                <div className="font-display text-xl font-semibold sm:text-3xl"><Tk v={income} /></div>
                <div className="font-bn text-xs text-cream-200/70"><T bn="বিক্রি @ ৳১,৩০০/মণ" en="sales @ ৳1,300/maund" /></div>
              </div>
              <div>
                <div className="font-display text-xl font-semibold sm:text-3xl text-paddy-400"><Tk v={income - total} /></div>
                <div className="font-bn text-xs text-cream-200/70"><T bn="আনুমানিক লাভ" en="estimated profit" /></div>
              </div>
            </div>
          </div>
          <Card className="flex-1">
            <div className="flex gap-3">
              <Stat value={<><N v={33} />%</>} label={<T bn="খরচের অংশ শ্রমিক" en="of cost is labour" />} />
              <Stat value={<><N v={24} />%</>} label={<T bn="খরচের অংশ সেচ" en="of cost is irrigation" />} tone="river" />
              <Stat value={<N v="1.5×" />} label={<T bn="আয় / খরচ অনুপাত" en="income / cost ratio" />} tone="leaf" />
            </div>
          </Card>
          <Button icon="passport" href="/app/passport/">
            <T bn="বাজেট পাসপোর্টে যোগ করুন" en="Add budget to passport" />
          </Button>
        </div>
      </div>
      <p className="mt-6 text-center font-bn text-xs text-ink-400"><T bn="সব হিসাব আনুমানিক — মাটি, পানির স্তর ও পাম্পভেদে বদলাবে। বাজারদর নমুনা।" en="All figures are estimates — they vary with soil, water table and pump. Market prices are samples." /></p>
    </>
  );
}
