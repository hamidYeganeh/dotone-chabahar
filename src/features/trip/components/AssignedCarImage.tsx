import Image from "next/image";

import { services, type ServiceId } from "../data/services";

export function AssignedCarImage({ service }: { service: ServiceId }) {
  return (
    <Image
      src={services[service].image}
      width={440}
      height={143}
      sizes="144px"
      alt=""
      className="h-auto w-28 max-w-full object-contain"
    />
  );
}
