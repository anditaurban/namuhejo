"use client";

import { useState } from "react";
import { BookingBuilder } from "@/components/BookingBuilder";
import { ServicesBento } from "@/components/ServicesBento";
import type { ServiceCategory } from "@/types/landing";

interface ExperienceAndBookingProps {
  categories: ServiceCategory[];
  whatsappNumber: string;
}

export function ExperienceAndBooking({
  categories,
  whatsappNumber,
}: ExperienceAndBookingProps) {
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);

  const handleToggleService = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId],
    );
  };

  return (
    <>
      <ServicesBento
        categories={categories}
        selectedServiceIds={selectedServiceIds}
        onToggleService={handleToggleService}
      />
      <BookingBuilder
        categories={categories}
        whatsappNumber={whatsappNumber}
        selectedServiceIds={selectedServiceIds}
        onToggleService={handleToggleService}
      />
    </>
  );
}
