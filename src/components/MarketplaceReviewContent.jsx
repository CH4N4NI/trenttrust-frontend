import { useState } from "react";
import { useNavigate } from "react-router-dom";

const serif = { fontFamily: "'EB Garamond', Georgia, serif" };
const sans = { fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" };

// serif on phones, sans on desktop (used for the price)
const priceFont =
  "[font-family:'EB_Garamond',Georgia,serif] lg:[font-family:'Plus_Jakarta_Sans',system-ui,sans-serif]";

// ---- Page data ----
// the preview card should come from the form later, these are the demo values from the design
const steps = [
  { desktop: "Type", mobile: "Type", done: true },
  { desktop: "Details", mobile: "Details", done: true },
  { desktop: "Confirm (Marketplace Variant B)", mobile: "Confirm", n: 3 },
];

const preview = {
  code: "BIOL 1020H",
  kind: "Textbook",
  photo: "Campbell Biology 3rd Ed.",
  photoNote: "Photo 1 of 4 (Hardcover Front)",
  price: "$65",
  currency: "CAD",
  condition: "Condition: Good",
  line: "Condition: Good · Includes online study portal code",
  title: "Campbell Biology 3rd Canadian Edition (Hardcover)",
  pickup: "Pickup: Bata Library Circulation Desk",
  status: "Available now",
};

const checks = [
  "My item description and photos are accurate.",
  "My item is not prohibited or illegal to sell.",
  "I will meet buyers in a public, safe location.",
  "My verified Trent account does not guarantee the item or transaction.",
];

// Step bar: done steps are green pills, the current one is lavender
function Stepper() {
  return (
    <ol className="flex w-full items-center sm:mx-auto sm:w-fit" aria-label="Progress">
      {steps.map((s, i) => (
        <li key={s.desktop} className={`flex items-center ${i > 0 ? "flex-1 sm:flex-none" : ""}`} aria-current={s.n ? "step" : undefined}>
          {i > 0 && (
            <span
              className={`mx-2 h-px flex-1 sm:mx-3 sm:w-8 sm:flex-none sm:bg-[#7fa199] ${
                i === 1 ? "bg-[#1f3b36]" : "bg-[#c9b6dc]"
              }`}
            />
          )}
          <span
            className={`flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-medium sm:text-[12.5px] ${
              s.done
                ? "border-[#02503f] bg-[#02503f] text-white"
                : "border-[#d9bff0] bg-[#ecd9fb] text-neutral-900 sm:border-neutral-900 sm:bg-[#F0D7FF]"
            }`}
          >
            {s.done ? (
              <img src="/img/ListingHousing Check.png" alt="" />
            ) : (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#5b3a7a] text-[10px] text-white sm:bg-neutral-900">
                {s.n}
              </span>
            )}
            <span className="sm:hidden">{s.mobile}</span>
            <span className="hidden sm:inline">{s.desktop}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

export default function MarketplaceReviewContent({ onPublish = () => {}, onSaveDraft = () => {} }) {
  const navigate = useNavigate();
  const [checked, setChecked] = useState(checks.map(() => false));
  const allChecked = checked.every(Boolean);

  const toggle = (i) => setChecked((list) => list.map((v, idx) => (idx === i ? !v : v)));

  const publish = () => {
    if (!allChecked) return; 
    onPublish();
    navigate("/listings");
  };

  return (
    <div className="bg-[#fffff7] px-4 pb-44 pt-0 text-neutral-900 lg:pb-16 lg:pt-12" style={sans}>
      {/* Top bar (phones only) */}
      <div className="-mx-4 mb-4 flex items-center justify-between border-b border-neutral-300 px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2">
          <img src="/img/Logo Circle.png" alt="" />
          <span className="text-[22px] leading-none" style={serif}>TrentTrust</span>
        </div>
        <span className="flex items-center gap-2 rounded-full bg-[#e6ebe0] px-3 py-1.5 text-[13px]">
          <span className="h-2 w-2 rounded-full bg-[#1fa971]" />
          Saved to draft
        </span>
      </div>

      <div className="mx-auto max-w-[1152px]">
        <Stepper />

        <div className="mt-6 flex flex-col gap-5 lg:mt-12 lg:grid lg:grid-cols-[minmax(0,658fr)_minmax(0,461fr)] lg:items-start lg:gap-8">
          {/* ---------- LEFT: acknowledgments (a card on desktop, plain on mobile) ---------- */}
          <div className="contents lg:block lg:rounded-[32px] lg:border-2 lg:border-[#6d6d60] lg:bg-[#fffff7] lg:p-10">
            {/* Heading */}
            <div className="order-1 lg:order-none">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-md bg-[#e9ebdc] px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#02503f] lg:rounded-full lg:bg-[#e3ece6]">
                  Final marketplace acknowledgment
                </span>
                <span className="hidden text-[12.5px] text-neutral-500 lg:inline">Variant B: Marketplace</span>
              </div>
              <h1 className="mt-4 text-[32px] font-normal leading-tight lg:text-[40px]" style={serif}>
                Almost done — read this first.
              </h1>
              <p className="mt-2 text-[15px] leading-snug text-neutral-500">
                Keep campus peer exchanges safe, friendly, and transparent.
              </p>
            </div>

            {/* Checklist */}
            <div className="order-3 lg:order-none lg:mt-7">
              <div className="mb-3 flex items-center justify-between lg:hidden">
                <p className="text-[13px] font-medium uppercase tracking-[0.1em]">Mandatory review</p>
                <p className="text-[12.5px] text-neutral-500">Variant B: Marketplace</p>
              </div>
              <div className="space-y-3">
                {checks.map((text, i) => (
                  <label
                    key={text}
                    className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#e8e6d6] bg-white p-4 lg:items-center lg:rounded-xl lg:border-0 lg:bg-[#fdfdee] lg:px-3 lg:py-3.5"
                  >
                    <input type="checkbox" checked={checked[i]} onChange={() => toggle(i)} className="peer sr-only" />
                    <span className="flex shrink-0 rounded peer-focus-visible:ring-2 peer-focus-visible:ring-[#02503f] peer-focus-visible:ring-offset-2">
                      <img src={checked[i] ? "/img/Checkbox Checked Green.png" : "/img/Checkbox Empty.png"} alt="" />
                    </span>
                    <span className="text-[16px] leading-snug lg:text-[15.5px]">{text}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Buttons (desktop) */}
            <div className="mt-8 hidden border-t border-[#e6e3d0] pt-7 lg:block">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={publish}
                  disabled={!allChecked}
                  className="flex h-[54px] items-center gap-3 rounded-xl border border-neutral-900 bg-[#F0D7FF] px-8 text-[16px] font-bold transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:brightness-100"
                >
                  Publish listing <img src="/img/Rightarrow.png" alt="" />
                </button>
                <button
                  type="button"
                  onClick={onSaveDraft}
                  className="h-[50px] rounded-xl border border-neutral-900 bg-white px-6 text-[15px] hover:bg-neutral-50"
                >
                  Save as draft
                </button>
              </div>
              <p className="mt-4 text-[12.5px] text-neutral-500">
                Listings are reviewed before publication — usually within a few hours.
              </p>
            </div>
          </div>

          {/* ---------- RIGHT: live preview ---------- */}
          <div className="order-2 lg:order-none">
            <div className="mb-3 flex items-center justify-between gap-3 lg:mb-4">
              <p className="text-[13px] font-medium uppercase tracking-[0.1em]">Live preview card</p>
              <p className="text-[12.5px] text-neutral-500 lg:text-[#02503f]">Textbook Listing</p>
            </div>

            <div className="rounded-[28px] border border-[#d9d7c4] bg-white p-4 lg:rounded-[32px] lg:border-2 lg:border-[#e3e1cd] lg:bg-[#fffff7] lg:p-5">
              {/* photo area */}
              <div className="relative flex h-[190px] flex-col items-center justify-center rounded-2xl bg-[#e6e4d6] text-center lg:h-[192px] lg:rounded-3xl lg:bg-[#e4e3d1]">
                <span className="absolute left-3 top-3 rounded-full border border-[#02503f] bg-[#02503f] px-2.5 py-1 text-[11.5px] font-medium text-white lg:border-neutral-900 lg:bg-[#F0D7FF] lg:text-neutral-900">
                  {preview.code}
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-[11.5px] font-medium">{preview.kind}</span>
                <img src="/img/Book Open.png" alt="" className="lg:hidden" />
                <img src="/img/Book Closed.png" alt="" className="hidden lg:block" />
                <p className="mt-3 text-[14px] font-semibold text-[#02503f] lg:font-medium lg:text-neutral-900">{preview.photo}</p>
                <p className="mt-1 text-[12px] text-neutral-500">{preview.photoNote}</p>
              </div>

              {/* price + condition */}
              <div className="mt-5 flex items-center justify-between gap-3">
                <p className="flex items-baseline gap-1.5">
                  <span className={`text-[30px] font-bold leading-none text-[#0F382C] lg:text-[22px] lg:text-neutral-900 ${priceFont}`}>
                    {preview.price}
                  </span>
                  <span className="text-[14px] text-neutral-500 lg:text-[13px]">{preview.currency}</span>
                </p>
                <span className="rounded-full border border-[#bfd5c8] bg-[#e9f0e8] px-3.5 py-1.5 text-[13.5px] text-[#02503f] lg:rounded-lg lg:border-0 lg:bg-[#e0e6dc] lg:px-3 lg:text-[12px]">
                  {preview.condition}
                </span>
              </div>

              <p className="mt-2 text-[14px] text-[#02503f] lg:text-[12.5px]">{preview.line}</p>
              <h2 className="mt-4 text-[20px] font-bold leading-snug lg:text-[16px]">{preview.title}</h2>

              {/* pickup (the pin is phones only) */}
              <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13.5px] text-neutral-500 lg:text-[12.5px]">
                <span className="flex items-center gap-1.5">
                  <img src="/img/Green Location.png" alt="" className="lg:hidden" />
                  {preview.pickup}
                </span>
                <span>·</span>
                <span className="text-neutral-800 lg:text-neutral-500">{preview.status}</span>
              </p>

              {/* tags */}
              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#e6e3d0] pt-4">
                <span className="flex items-center gap-1.5 rounded-full border-2 border-[#02503f] bg-[#e9f0e8] px-3 py-1 text-[12px] font-medium text-[#02503f] lg:border-neutral-900 lg:bg-white">
                  <img src="/img/Single Check.png" alt="" /> Verified
                </span>
                <span className="rounded-full border border-[#d9d7c4] px-3 py-1 text-[12px] text-neutral-500 lg:border-2 lg:border-neutral-900 lg:bg-white lg:font-medium lg:text-neutral-900">
                  Just listed
                </span>
                <span className="rounded-full border border-[#d9d7c4] px-3 py-1 text-[12px] text-neutral-500">Expires in 30 days</span>
              </div>
            </div>

            <p className="mt-4 text-[12px] italic leading-snug text-neutral-500 lg:not-italic">
              Course-code tags (<span className="lg:font-mono">{preview.code}</span>) make textbook discovery seamless for students looking for required reading at orientation.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar (phones only) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-[#fffff7] px-4 pb-4 pt-4 shadow-[0_-8px_24px_rgba(0,0,0,0.06)] lg:hidden">
        <div className="flex gap-3">
          <button
            type="button"
            onClick={publish}
            disabled={!allChecked}
            className="flex h-12 flex-[1.6] items-center justify-center gap-2 rounded-xl border border-[#e0c9f2] bg-[#ecd9fb] text-[15px] font-bold disabled:cursor-not-allowed disabled:opacity-50"
          >
            Publish listing <img src="/img/Rightarrow.png" alt="" />
          </button>
          <button
            type="button"
            onClick={onSaveDraft}
            className="h-12 flex-1 rounded-xl border border-neutral-900 bg-white text-[15px] font-medium"
          >
            Save as draft
          </button>
        </div>
        <p className="mt-3 text-center text-[12px] text-neutral-500">
          Listings are reviewed before publication — usually within a few hours.
        </p>
      </div>
    </div>
  );
}