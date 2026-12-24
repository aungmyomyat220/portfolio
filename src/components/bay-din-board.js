// The 9 by 9 board from the app, in Burmese numerals.
const NUMBERS = "၃ ၁၀ ၅ ၁၀ ၇ ၂ ၅ ၂ ၇ ၈ ၆ ၄ ၅ ၃ ၁ ၁၀ ၈ ၆ ၇ ၂ ၉ ၄ ၉ ၆ ၉ ၄ ၁ ၈ ၅ ၁၀ ၆ ၃ ၈ ၄ ၁ ၆ ၃ ၁ ၉ ၁ ၉ ၇ ၉ ၇ ၅ ၂ ၇ ၄ ၁၀ ၅ ၂ ၈ ၃ ၁၀ ၇ ၄ ၉ ၂ ၉ ၄ ၉ ၆ ၁ ၂ ၁၀ ၈ ၇ ၅ ၃ ၄ ၂ ၁၀ ၁ ၆ ၃ ၆ ၁ ၈ ၃ ၈ ၅".split(" ");
const WIDE_SCREEN_CELLS = 45; // larger screens show five rows
const PICKED = 22;

export default function BayDinBoard() {
  return (
    <div className="mt-3 grid grid-cols-9 gap-1">
      {NUMBERS.map((number, i) => (
        <span
          key={i}
          className={`${i < WIDE_SCREEN_CELLS ? "flex" : "flex md:hidden"} aspect-square items-center justify-center rounded-md text-xl leading-none ${i === PICKED ? "bg-peach text-maroon" : "bg-maroon-cell"}`}
        >
          {number}
        </span>
      ))}
    </div>
  );
}
