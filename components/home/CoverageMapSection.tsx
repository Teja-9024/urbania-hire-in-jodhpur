import Image from "next/image";
import { CoverageStops } from "@/components/home/CoverageStops";

export function CoverageMapSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="text-2xl md:text-3xl">Where We Operate in Rajasthan</h2>
          <p className="max-w-2xl text-muted-foreground">
            From Jaisalmer to Jaipur, Bikaner to Udaipur — our Urbania fleet covers every major city and
            tourist circuit across the state.
          </p>
        </div>
        <div className="mt-8 grid items-center gap-10 md:grid-cols-2">
          <Image
            src="/images/maprajcity.png"
            alt="Map of Rajasthan showing Urbania Hire coverage across Jaisalmer, Bikaner, Jodhpur, Jaipur and Udaipur"
            width={612}
            height={408}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="mx-auto h-auto w-full"
          />
          <CoverageStops />
        </div>
      </div>
    </section>
  );
}
