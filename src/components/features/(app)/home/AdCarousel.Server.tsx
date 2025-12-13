import { createStaticClient } from "@/lib/supabase/static";
import { AdCarouselClient } from "./AdCarousel.Client";

export async function AdCarousel() {
  const supabase = await createStaticClient();

  const { data } = await supabase
    .from("ad_carousel_items") // snake_case
    .select("id, title, image_urls, link_url")
    .order("display_order");

  const items = (data || []).map((item) => ({
    id: item.id,
    title: item.title,
    imageUrls: item.image_urls,
    linkUrl: item.link_url,
  }));

  return <AdCarouselClient items={items} />;
}
