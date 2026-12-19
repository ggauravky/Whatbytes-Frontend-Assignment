import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
}

export function StarRating({ rating }: StarRatingProps) {
  const filledStars = Math.round(rating);

  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`Rated ${rating} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={
            star <= filledStars
              ? "h-3.5 w-3.5 fill-[#14171A] text-[#14171A]"
              : "h-3.5 w-3.5 fill-[#E5E7EB] text-[#E5E7EB]"
          }
          strokeWidth={1.5}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
