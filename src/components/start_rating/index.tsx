import React from "react"
import { Star, StarHalf, StarOff } from "lucide-react"

interface StarRatingProps {
  rating: number
  maxRating?: number
  size?: number
  className?: string
}

const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxRating = 5,
  size = 16,
  className = ""
}) => {
  const stars = []
  const roundedRating = Math.round(rating * 2) / 2

  for (let i = 1; i <= maxRating; i++) {
    if (i <= roundedRating) {
      // Full star
      stars.push(
        <Star key={i} size={size} className="fill-yellow-400 text-yellow-400" />
      )
    } else if (i - 0.5 === roundedRating) {
      // Half star
      stars.push(
        <StarHalf
          key={i}
          size={size}
          className="fill-yellow-400 text-yellow-400"
        />
      )
    } else {
      // Empty star
      stars.push(<StarOff key={i} size={size} className="text-gray-300" />)
    }
  }

  return <div className={`flex ${className}`}>{stars}</div>
}

export default StarRating
