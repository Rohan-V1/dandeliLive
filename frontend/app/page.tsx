import Home from "../pages/Home/home";
import { businessJsonLd, jsonLdHtml } from "../components/Seo/site";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(businessJsonLd)} />
      <Home />
    </>
  );
}
