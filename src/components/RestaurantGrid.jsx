import React from 'react';
import RestaurantCard from './RestaurantCard';

export default function RestaurantGrid({ restaurants, favourites, onToggleFavourite, onViewDetails, onQuickSlot, showSlots = true }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {restaurants.map((r) => (
        <RestaurantCard
          key={r.id}
          restaurant={r}
          isFavourite={favourites.includes(r.id)}
          onToggleFavourite={onToggleFavourite}
          onViewDetails={onViewDetails}
          onQuickSlot={onQuickSlot}
          showSlots={showSlots}
        />
      ))}
    </div>
  );
}
