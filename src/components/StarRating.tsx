import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
}

export function StarRating({ rating }: StarRatingProps) {
  const filledStars = Math.round(rating);

  return (
    <div
      className="flex items-center gap-1"
      aria-label={`Rated ${rating} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={
            star <= filledStars
              ? "h-4 w-4 fill-[#1C4166] text-[#1C4166]"
              : "h-4 w-4 fill-slate-200 text-slate-200"
          }
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
