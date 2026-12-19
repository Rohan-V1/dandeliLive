import { jsonLdHtml, stayJsonLd, stayMetadata } from "../../../components/Seo/site";
import { getStay } from "../../../components/Stays/stayData";
import LuxuryStay from "../../../pages/Resorts/LuxuryStay/luxuryStay";

const stay = getStay("luxury");

export const metadata = stayMetadata(stay);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(stayJsonLd(stay))} />
      <LuxuryStay />
    </>
  );
}
