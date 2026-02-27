import React from "react";
import { FaEye, FaStar } from "react-icons/fa";

const NewsCard = ({ news }) => {
  const {
    title,
    author,
    thumbnail_url,
    details,
    rating,
    total_view,
    others_info,
  } = news;

  return (
    <div className="card bg-base-100 shadow-xl border border-gray-200">
      
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img src={author.img} alt={author.name} />
            </div>
          </div>
          <div>
            <h2 className="font-semibold text-sm">{author.name}</h2>
            <p className="text-xs text-gray-500">
              {new Date(author.published_date).toDateString()}
            </p>
          </div>
        </div>

        {others_info?.is_trending && (
          <div className="badge badge-error badge-sm text-white">
            Trending
          </div>
        )}
      </div>

      {/* Title */}
      <div className="px-4">
        <h2 className="card-title text-lg font-bold leading-snug">
          {title}
        </h2>
      </div>

      {/* Image */}
      <figure className="px-4 pt-4">
        <img
          src={thumbnail_url}
          alt="news"
          className="rounded-xl w-full object-cover"
        />
      </figure>

      {/* Details */}
      <div className="card-body pt-4">
        <p className="text-sm text-gray-600">
          {details.length > 150
            ? details.slice(0, 150) + "..."
            : details}
        </p>

        <button className="text-primary font-semibold text-sm mt-2 text-left">
          Read More
        </button>

        {/* Footer */}
        <div className="flex items-center justify-between mt-4">
          
          {/* Rating */}
          <div className="flex items-center gap-1 text-orange-400">
            {[...Array(Math.round(rating.number))].map((_, i) => (
              <FaStar key={i} />
            ))}
            <span className="text-gray-700 text-sm ml-1">
              {rating.number}
            </span>
          </div>

          {/* Views */}
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <FaEye />
            {total_view}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;