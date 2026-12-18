import { Container } from "@/components/Container";
import { ImageWithFallback } from "@/components/ImageWithFallback";

const services = [
  { day: "Tuesday", name: "Online School of Business & Finance", time: "9:30 PM–10:30 PM WAT" },
  { day: "Wednesday", name: "Online School of Marriage", time: "9:30 PM–10:30 PM WAT" },
  { day: "Thursday", name: "Online School of Leadership", time: "9:30 PM–10:30 PM WAT" },
  { day: "Friday", name: "Vigil with a Difference", time: "11:00 PM–4:00 AM WAT · Online and in person" },
  { day: "Sunday", name: "Prayer Rain", time: "2:00 PM–5:00 PM WAT · Online and in person" },
];

export function RegularServiceSchedule() {
  return (
    <section className="bg-paper-dim py-16 sm:py-20" aria-labelledby="regular-service-schedule">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">Every week</p>
            <h2 id="regular-service-schedule" className="mt-2 font-display text-3xl font-medium text-ink sm:text-4xl">
              Regular service days
            </h2>
            <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
              {services.map((service) => (
                <li key={service.day} className="py-3 sm:flex sm:items-baseline sm:gap-4">
                  <span className="w-24 shrink-0 font-semibold text-forest">{service.day}</span>
                  <span className="text-sm leading-relaxed text-ink/80">
                    {service.name} <span className="text-ink/60">({service.time})</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-ink/65">
              Online meetings are on Telegram at{" "}
              <a href="https://t.me/dbif5" target="_blank" rel="noopener noreferrer" className="font-medium text-forest underline underline-offset-4">
                t.me/dbif5
              </a>
              . In-person meetings take place at DBIF locations.
            </p>
          </div>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden bg-paper">
            <ImageWithFallback
              src="/events/regular-service-days.png"
              alt="DBIF weekly service schedule: Tuesday to Thursday online schools, Friday vigil, and Sunday Prayer Rain"
              fill
              sizes="(max-width: 1024px) 100vw, 448px"
              className="object-contain"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
