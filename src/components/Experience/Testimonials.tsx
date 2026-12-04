"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { Testimonial } from "@/data/experience";
import Image from "next/image";

function Testimonials({ items }: { items: Testimonial[] }) {
  if (items.length === 1) {
    const item = items[0];
    return (
      <div className="w-full max-w-md mx-auto">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg">
          <Image
            src={item.src}
            alt={item.alt}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 90vw, 448px"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      <Carousel className="w-full">
        <CarouselContent>
          {items.map((item) => (
            <CarouselItem key={item.src}>
              <div className="relative aspect-4/3 md:aspect-[2/1] w-full overflow-hidden rounded-lg">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious />
        <CarouselNext />
      </Carousel>

      <div className="flex justify-center space-x-2 sm:hidden">
        {items.map((item, i) => (
          <div
            key={item.src}
            className={`h-2 w-2 rounded-full ${i === 0 ? "bg-gray-300" : "bg-gray-600"}`}
          />
        ))}
      </div>

      <p className="text-center text-xs text-gray-500 mt-2 sm:hidden">
        Swipe to view more
      </p>
    </div>
  );
}

export default Testimonials;
