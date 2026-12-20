import type { PrizePool } from "@/data/recursion-2027";
import styles from "./chapters.module.css";

export function ThroneHall() {
  return (
    <picture className={styles.vault}>
      <source media="(max-width: 767px) and (orientation: portrait)" type="image/avif"
        srcSet="/recursion-2027/environments/royal-treasury-mobile.avif" width={768} height={1220} />
      <source media="(max-width: 767px) and (orientation: portrait)" type="image/webp"
        srcSet="/recursion-2027/environments/royal-treasury-mobile.webp" width={768} height={1220} />
      <source type="image/avif"
        srcSet="/recursion-2027/environments/royal-treasury-desktop.avif" width={2000} height={1220} />
      <img src="/recursion-2027/environments/royal-treasury-desktop.webp" alt="" width={2000}
        height={1220} loading="lazy" decoding="async" />
    </picture>
  );
}

export default function Prize({ prize }: { prize: PrizePool }) {
  const confirmed = prize.status === "confirmed";
  return (
    <div className={styles.treasury}>
      <p className={styles.amount}><span>₹</span>{prize.amountINR.toLocaleString("en-IN")}</p>
      {prize.status === "artwork" && (
        <p>Prize Pool · Provisional · Awaiting organizer confirmation.</p>
      )}
      {confirmed && prize.cashAmountINR !== undefined && (
        <p>Total Prize Pool · ₹{prize.cashAmountINR.toLocaleString("en-IN")} cash{prize.inKindNotes ? ` · ${prize.inKindNotes}` : ""}</p>
      )}
      {confirmed && prize.conditions && <p>{prize.conditions}</p>}
    </div>
  );
}
