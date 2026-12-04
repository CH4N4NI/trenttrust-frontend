import { useState } from "react";
import { useNavigate } from "react-router-dom";

const serif = { fontFamily: "'EB Garamond', Georgia, serif" };
const sans = { fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" };

// ---- Page data ----//
const steps = [
  { desktop: "Type", mobile: "Type", done: true },
  { desktop: "Details", mobile: "Details", done: true },
  { desktop: "Confirm (Housing Variant A)", mobile: "Confirm", n: 3 },
];

const preview = {
  type: "Sublet",
  price: "$780",
  per: "/ month",
  pill: "Private room · Furnished",
  area: "Riverdale area · ~12 min walk to Symons Campus",
  title: "Bright furnished bedroom near Trent Symons Campus",
  meta: ["May 1 – Aug 31", "Wi-Fi & Heat incl.", "Shared bath"],
};

// the 7 acknowledgments from the PRD (FR-2.1)
const checks = [
  "I am responsible for providing accurate information.",
  "I will comply with applicable tenancy laws and my lease.",
  "Any required landlord or property-owner consent is my responsibility.",
  "TrentTrust does not determine whether a sublet is legally authorized.",
  "TrentTrust does not process rent or deposits.",
  "I will independently verify the property and tenancy arrangement.",
  "My verified Trent account does not verify property ownership.",
];

// Step bar: done steps are green pills, the current one is lavender
function Stepper() {
  return (
    <ol className="flex w-full items-center sm:mx-auto sm:w-fit" aria-label="Progress">
      {steps.map((s, i) => (
        <li key={s.desktop} className={`flex items-center ${i > 0 ? "flex-1 sm:flex-none" : ""}`} aria-current={s.n ? "step" : undefined}>
          {i > 0 && <span className="mx-2 h-px flex-1 bg-[#7fa199] sm:mx-3 sm:w-8 sm:flex-none" />}
          <span
            className={`flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-[12.5px] font-medium ${
              s.done ? "border-[#02503f] bg-[#02503f] text-white" : "border-neutral-900 bg-[#F0D7FF] text-neutral-900"
            }`}
          >
            {s.done ? (
              <img src="/img/ListingHousing Check.png" alt="" />
            ) : (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-neutral-900 text-[10px] text-white">{s.n}</span>
            )}
            <span className="sm:hidden">{s.mobile}</span>
            <span className="hidden sm:inline">{s.desktop}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

export default function HousingReviewContent({ onPublish = () => {}, onSaveDraft = () => {} }) {
  const navigate = useNavigate();
  const [checked, setChecked] = useState(checks.map(() => false));
  const allChecked = checked.every(Boolean);

  const toggle = (i) => setChecked((list) => list.map((v, idx) => (idx === i ? !v : v)));

  const publish = () => {
    if (!allChecked) return; // all 7 boxes have to be ticked first
    onPublish();
    navigate("/listings"); // change to your My Listings route
  };

  return (
    <div className="bg-[#fffff7] px-4 pb-44 pt-6 text-neutral-900 lg:pb-16 lg:pt-12" style={sans}>
      <div className="mx-auto max-w-[1152px]">
        <Stepper />

        <div className="mt-8 flex flex-col gap-5 lg:mt-12 lg:grid lg:grid-cols-[minmax(0,658fr)_minmax(0,461fr)] lg:items-start lg:gap-8">
          {/* ---------- LEFT: acknowledgments (a card on desktop, plain on mobile) ---------- */}
          <div className="contents lg:block lg:rounded-[32px] lg:border-2 lg:border-[#6d6d60] lg:bg-[#fffff7] lg:p-10">
            {/* Heading */}
            <div className="order-1 lg:order-none">
              <div className="hidden items-center justify-between gap-3 lg:flex">
                <span className="rounded-full bg-[#e3ece6] px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#02503f]">
                  Final safety &amp; legal acknowledgment
                </span>
                <span className="text-[12.5px] text-neutral-500">Variant A: Housing</span>
              </div>
              <h1 className="text-[30px] font-semibold leading-tight sm:text-[34px] lg:mt-4 lg:text-[40px] lg:font-normal" style={serif}>
                Almost done — read this first.
              </h1>
              <p className="mt-2 text-[15px] leading-snug text-neutral-500">
                TrentTrust enforces institutional community trust while keeping all members honest and protected.
              </p>
            </div>

            {/* Checklist */}
            <div className="order-3 lg:order-none lg:mt-7">
              <p className="mb-3 text-[13px] font-medium uppercase tracking-[0.1em] lg:hidden">Mandatory safety checklist</p>
              <div className="space-y-3">
                {checks.map((text, i) => (
                  <label
                    key={text}
                    className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#e8e6d6] bg-white p-4 lg:items-center lg:rounded-xl lg:border-0 lg:bg-[#fdfdee] lg:px-3 lg:py-3.5"
                  >
                    <input type="checkbox" checked={checked[i]} onChange={() => toggle(i)} className="peer sr-only" />
                    <span className="flex shrink-0 rounded peer-focus-visible:ring-2 peer-focus-visible:ring-[#02503f] peer-focus-visible:ring-offset-2">
                      <img src={checked[i] ? "/img/Checkbox Checked.png" : "/img/Checkbox Empty.png"} alt="" />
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
              <p className="flex items-center gap-1.5 text-[12.5px] text-[#0f7a55] lg:text-[#02503f]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1fa971] lg:hidden" />
                Updated from Form
              </p>
            </div>

            <div className="rounded-[28px] border-[1.5px] border-[#8d8b78] bg-[#fffff7] p-4 lg:rounded-[32px] lg:border-2 lg:border-[#b8b6a0] lg:p-5">
              {/* photo area */}
              <div className="relative flex h-[190px] flex-col items-center justify-center rounded-2xl border border-[#d6d4c0] bg-[#e4e3d1] text-center lg:h-[192px] lg:rounded-3xl lg:border-0">
                <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-[#02503f] px-2.5 py-1 text-[11.5px] font-medium text-white">
                  <img src="/img/Play White.png" alt="" />Walkthrough Video
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-[11.5px] font-medium">{preview.type}</span>
                <img src="/img/Image Placeholder.png" alt="" />
                <p className="mt-3 text-[14px] font-medium">Photo 1 of 5 (Bedroom View)</p>
                <p className="mt-1 text-[12px] text-neutral-500">High-res verified upload</p>
              </div>

              {/* price + type */}
              <div className="mt-5 flex items-center justify-between gap-3">
                <p className="flex items-baseline gap-1.5">
                  <span className="text-[28px] font-bold leading-none lg:text-[22px]">{preview.price}</span>
                  <span className="text-[14px] text-neutral-500 lg:text-[13px]">{preview.per}</span>
                </p>
                <span className="rounded-lg border border-[#c7dccf] bg-[#e3efe9] px-3 py-1.5 text-[13px] text-[#02503f] lg:border-0 lg:text-[12px]">
                  {preview.pill}
                </span>
              </div>

              {/* area (the pin is mobile only) */}
              <p className="mt-2 flex items-center gap-1.5 text-[13.5px] text-[#02503f] lg:text-[12.5px]">
                <img src="/img/Green Location Pin.png" alt="" className="lg:hidden" />
                {preview.area}
              </p>

              <h2 className="mt-4 text-[19px] font-bold leading-snug lg:text-[16px]">{preview.title}</h2>
              <p className="mt-2 flex flex-wrap items-center gap-x-2 text-[13px] text-neutral-500">
                {preview.meta.map((m, i) => (
                  <span key={m} className="flex items-center gap-2">
                    {i > 0 && <span>·</span>}
                    {m}
                  </span>
                ))}
              </p>

              {/* tags */}
              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#e6e3d0] pt-4">
                <span className="flex items-center gap-1.5 rounded-full border-2 border-[#02503f] bg-[#e3efe9] px-3 py-1 text-[12px] font-medium text-[#02503f] lg:border-neutral-900 lg:bg-white">
                  <img src="/img/Single Check.png" alt="" /> Verified Trent Student
                </span>
                <span className="rounded-full border-2 border-neutral-900 bg-white px-3 py-1 text-[12px] font-medium">Just listed</span>
                <span className="rounded-full border border-[#d9d7c4] px-3 py-1 text-[12px] text-neutral-500">Traill / Symons direct</span>
              </div>
            </div>

            <p className="mt-4 text-[12px] leading-snug text-neutral-500">
              This preview demonstrates exactly how your structured form fields translate into the marketplace listing card seen by verified student peers.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar (phones only) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white px-4 pb-4 pt-4 shadow-[0_-8px_24px_rgba(0,0,0,0.06)] lg:hidden">
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onSaveDraft}
            className="h-12 flex-1 rounded-full border border-neutral-900 bg-white text-[15px] font-medium"
          >
            Save as draft
          </button>
          <button
            type="button"
            onClick={publish}
            disabled={!allChecked}
            className="flex h-12 flex-[1.5] items-center justify-center gap-2 rounded-full border border-[#e0c9f2] bg-[#F0D7FF] text-[15px] font-bold text-[#02503f] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Continue to review <img src="/img/Rightarrow.png" alt="" />
          </button>
        </div>
        <button
          type="button"
          onClick={() => navigate("/listings")}
          className="mx-auto mt-3 flex items-center gap-1.5 text-[13px] text-neutral-500"
        >
          <img src="/img/Back Arrow.png" alt="" className="opacity-60" />
          Back to category select
        </button>
      </div>
    </div>
  );
}