import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/data/site";
import { TestimonialsCarousel } from "./TestimonialsCarousel";

export function Testimonials() {
  return (
    <section className="section bg-muted/40">
      <div className="container">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="text-2xl md:text-3xl">What Our Customers Say</h2>
          <p className="max-w-2xl text-muted-foreground">Real reviews from our customers on Google.</p>
        </div>
        <div className="mt-7">
          <TestimonialsCarousel items={testimonials} reviewUrl={siteConfig.googleReviewUrl} />
        </div>
      </div>
    </section>
  );
}
