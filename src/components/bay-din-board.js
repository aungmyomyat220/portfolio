// The first four rows of the board from the app, in Burmese numerals.
const NUMBERS = "၃ ၁၀ ၅ ၁၀ ၇ ၂ ၅ ၂ ၇ ၈ ၆ ၄ ၅ ၃ ၁ ၁၀ ၈ ၆ ၇ ၂ ၉ ၄ ၉ ၆ ၉ ၄ ၁ ၈ ၅ ၁၀ ၆ ၃ ၈ ၄ ၁ ၆".split(" ");
const PICKED = 22;

export default function BayDinBoard() {
  return (
    <div className="mt-3 grid grid-cols-9 gap-1">
      {NUMBERS.map((number, i) => (
        <span
          key={i}
          className={`flex aspect-[5/4] items-center justify-center rounded text-[clamp(12px,1.3vw,17px)] leading-none ${i === PICKED ? "bg-peach text-maroon" : "bg-maroon-cell"}`}
        >
          {number}
        </span>
      ))}
    </div>
  );
}
