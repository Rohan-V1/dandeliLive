import { jsonLdHtml, stayJsonLd, stayMetadata } from "../../../components/Seo/site";
import { getStay } from "../../../components/Stays/stayData";
import BudgetStay from "../../../pages/Resorts/BudgetStay/budgetStay";

const stay = getStay("budget");

export const metadata = stayMetadata(stay);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(stayJsonLd(stay))} />
      <BudgetStay />
    </>
  );
}
