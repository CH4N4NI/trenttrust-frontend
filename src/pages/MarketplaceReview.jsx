import Layout from "../components/Layout";
import MarketplaceReviewContent from "../components/MarketplaceReviewContent";

export default function ListingReviewMarketplace() {
  return (
    <div className="[&_header]:hidden lg:[&_header]:block">
      <Layout>
        <MarketplaceReviewContent />
      </Layout>
    </div>
  );
}
