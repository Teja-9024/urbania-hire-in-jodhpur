import Image from "next/image";
import { Check } from "lucide-react";
import { Vehicle } from "@/types";
import { Card } from "@/components/ui/card";

export function FleetCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Card className="flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3] w-full bg-muted">
        <Image
          src={vehicle.image}
          alt={`${vehicle.name} exterior`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
          style={{ objectPosition: vehicle.imagePosition }}
        />
        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {vehicle.seatingCapacity} seats
        </span>
      </div>

      {vehicle.gallery.length > 0 && (
        <div className="grid grid-cols-2 gap-1 bg-muted p-1">
          {vehicle.gallery.map((src, i) => (
            <div key={src} className="relative aspect-video overflow-hidden rounded-sm">
              <Image
                src={src}
                alt={`${vehicle.name} interior ${i + 1}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 17vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold">{vehicle.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">Seats up to {vehicle.seatingCapacity} passengers</p>
        <p className="mt-3 text-sm text-muted-foreground">{vehicle.description}</p>
        <ul className="mt-4 space-y-1.5">
          {vehicle.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
