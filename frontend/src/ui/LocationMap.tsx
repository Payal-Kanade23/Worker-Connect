import { MapPin, ExternalLink } from "lucide-react";
type LocationMapProps = {
  latitude?: number | string | null;
  longitude?: number | string | null;
};

export function LocationMap({ latitude, longitude }: LocationMapProps) {
  if (latitude == null || longitude == null) {
    return <p>Location not available</p>;
  }

  const coords = `${Number(latitude)},${Number(longitude)}`;

  return (
    <div>
      <iframe
        title="User location"
        src={`https://maps.google.com/maps?q=${coords}&z=17&output=embed`}
        width="100%"
        height="350"
        style={{ border: 0, borderRadius: 12 }}
        loading="lazy"
        allowFullScreen
      />
     <a
  href={`https://www.google.com/maps/search/?api=1&query=${coords}`}
  target="_blank"
  rel="noopener noreferrer"
  className="group mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:translate-y-0"
>
  <MapPin className="h-4 w-4" />
  Open in Google Maps
  <ExternalLink className="h-4 w-4 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
</a>
    </div>
  );
}