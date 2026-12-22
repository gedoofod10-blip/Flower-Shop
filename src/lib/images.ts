/**
 * مساعد لصور Pexels بأحجام مُحسّنة للويب.
 * يمكنك استبدال أي استدعاء photo(...) برابط مباشر لصورتك.
 */
export function photo(id: number, w = 900, h = 1125): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
}
