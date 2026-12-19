import { jsonLdHtml, stayJsonLd, stayMetadata } from "../../../components/Seo/site";
import { getStay } from "../../../components/Stays/stayData";
import PremiumStay from "../../../pages/Resorts/PremiumStay/premiumStay";

const stay = getStay("premium");

export const metadata = stayMetadata(stay);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(stayJsonLd(stay))} />
      <PremiumStay />
    </>
  );
}
