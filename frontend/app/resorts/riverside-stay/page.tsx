import { jsonLdHtml, stayJsonLd, stayMetadata } from "../../../components/Seo/site";
import { getStay } from "../../../components/Stays/stayData";
import RiversideStay from "../../../pages/Resorts/RiversideStay/riversideStay";

const stay = getStay("riverside");

export const metadata = stayMetadata(stay);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(stayJsonLd(stay))} />
      <RiversideStay />
    </>
  );
}
