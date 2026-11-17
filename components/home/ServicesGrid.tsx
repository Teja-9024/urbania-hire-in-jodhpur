import { services } from "@/data/services";
import { ServiceCard } from "@/components/shared/ServiceCard";

export function ServicesGrid() {
  return (
    <section className="section">
      <div className="container">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="text-2xl md:text-3xl">Urbania Hire for Every Occasion</h2>
          <p className="max-w-2xl text-muted-foreground">
            From destination weddings to corporate offsites, our Urbania fleet is set up for group travel
            across Rajasthan.
          </p>
        </div>
        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
