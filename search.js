export function normalize(value) {
  return value.normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '')
    .replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/ß/g, 'ss').replace(/ł/g, 'l')
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/[\u200c\u200d\u0640]/g, '').replace(/[^\p{L}\p{N}\s]/gu, '')
    .replace(/\s+/g, ' ').trim();
}
export function filterCards(cards, edition, type) {
  return cards.filter((card) => (edition === 'both' || card.edition === edition)
    && (type === 'all' || card.type === type));
}
export function searchCards(cards, translations, query) {
  const words = normalize(query).split(' ').filter(Boolean);
  return cards.filter((card) => {
    // Localized names and powers are optional; the English originals always stay searchable.
    const { name = '', power = '', description, notes } = translations[card.id];
    const searchable = normalize(`${card.name} ${name} ${card.power} ${power} ${description} ${notes}`);
    return words.every((word) => searchable.includes(word));
  });
}
