import { vehicleGroups, vehicles } from "@/data/vehicles";
import { FleetCard } from "@/components/shared/FleetCard";

export function FleetSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="text-2xl md:text-3xl">Our Fleet</h2>
          <p className="max-w-2xl text-muted-foreground">
            Force Urbania vans, mini buses, coaches and cars — matched to your group size.
          </p>
        </div>

        {vehicleGroups.map((group) => {
          const items = vehicles.filter((v) => v.category === group.category);
          if (items.length === 0) return null;
          return (
            <div key={group.category} className="mt-8">
              <div className="mb-5 border-l-4 border-primary pl-3">
                <h3 className="text-xl font-semibold">{group.title}</h3>
                <p className="text-sm text-muted-foreground">{group.blurb}</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((vehicle) => (
                  <FleetCard key={vehicle.slug} vehicle={vehicle} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
