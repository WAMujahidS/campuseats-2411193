
export function toggleFavourite(favourites, item) {
  const exists = favourites.some(
    (favourite) =>
      favourite.itemId === item.itemId &&
      favourite.vendorId === item.vendorId
  )

  if (exists) {
    return favourites.filter(
      (favourite) =>
        !(
          favourite.itemId === item.itemId &&
          favourite.vendorId === item.vendorId
        )
    )
  }

  return [...favourites, item]
}
