/**
 * SEAT PAIRING LOGIC (from actual bus layout image):
 *
 * Each deck has rows of 3: [col0 | col1 | col2]
 * Lower: [1,2,3], [4,5,6], [7,8,9], [10,11,12], [13,14,15]...
 * Upper: [21,22,23], [24,25,26], [27,28,29], [30,31,32]...
 *
 * Pairs within same deck, same row:
 *   col1 ↔ col2  →  (2,3), (5,6), (8,9), (11,12), (22,23), (25,26), (28,29), (31,32)...
 *   col0 = single window seat, NO pair
 *
 * Gender rules (sleeper/semi-sleeper only):
 *   - Paired seat booked by FEMALE → only FEMALE can book this seat (male blocked)
 *   - Paired seat booked by MALE   → only MALE can book this seat (female blocked)
 *   - Paired seat empty            → anyone can book
 *   - Single window seat (col0)    → anyone can book
 */

export const getGenderIcon = (gender) => {
  if (gender === 'female') return '👩';
  if (gender === 'male') return '👨';
  return '👤';
};

/**
 * Find the paired seat within the same deck, same row.
 * col1 pairs with col2 and vice versa. col0 has no pair.
 */
const findPairedSeat = (seat, allSeats) => {
  if (!seat || !allSeats?.length) return null;

  // Only pair within same deck
  const deckSeats = allSeats.filter(s => s.deckType === seat.deckType);
  const idx = deckSeats.findIndex(s => s.seatNumber === seat.seatNumber);
  if (idx === -1) return null;

  const posInRow = idx % 3; // 0, 1, or 2

  if (posInRow === 0) return null; // single window seat — no pair

  const rowStart = idx - posInRow;
  if (posInRow === 1) return deckSeats[rowStart + 2] || null; // col1 → col2
  if (posInRow === 2) return deckSeats[rowStart + 1] || null; // col2 → col1

  return null;
};

/**
 * Returns seat status with gender compatibility applied.
 */
export const getSeatStatusWithGender = (seat, userGender, allSeats, busType) => {
  const isSleeper = busType && (
    busType.toLowerCase().includes('sleeper') ||
    busType.toLowerCase().includes('semi')
  );

  // Not a sleeper bus — no gender restriction
  if (!isSleeper || seat.deckType === 'single') {
    return { ...seat, canBook: seat.status === 'available', message: '', blocked: false };
  }

  // Already booked — show gender icon only
  if (seat.status === 'booked') {
    return { ...seat, canBook: false, message: '', blocked: false };
  }

  // Selected by current user — allow toggle
  if (seat.status === 'selected') {
    return { ...seat, canBook: true, message: '', blocked: false };
  }

  const pairedSeat = findPairedSeat(seat, allSeats);

  // No pair (single window seat col0) — anyone can book
  if (!pairedSeat) {
    return { ...seat, canBook: true, message: '', blocked: false };
  }

  const pairedBooked = pairedSeat.status === 'booked';
  const pairedGender = pairedSeat.bookedByGender || null;

  // Paired seat booked by FEMALE
  if (pairedBooked && pairedGender === 'female') {
    if (userGender === 'female') {
      return {
        ...seat, canBook: true, blocked: false,
        message: '✅ Suitable — Female passenger area',
      };
    }
    // Male blocked
    return {
      ...seat, canBook: false, blocked: true,
      message: '❌ Not suitable — Only female allowed (female in adjacent berth)',
    };
  }

  // Paired seat booked by MALE
  if (pairedBooked && pairedGender === 'male') {
    if (userGender === 'male') {
      return {
        ...seat, canBook: true, blocked: false,
        message: '✅ Suitable — Male passenger area',
      };
    }
    // Female blocked
    return {
      ...seat, canBook: false, blocked: true,
      message: '❌ Not suitable — Only male allowed (male in adjacent berth)',
    };
  }

  // Paired seat empty or unknown gender — anyone can book
  return { ...seat, canBook: true, message: '', blocked: false };
};

/**
 * Hard validation before proceeding to next booking step.
 * Returns error string or null if all good.
 */
export const checkGenderViolation = (selectedSeats, allSeats, userGender, busType) => {
  const isSleeper = busType && (
    busType.toLowerCase().includes('sleeper') ||
    busType.toLowerCase().includes('semi')
  );
  if (!isSleeper) return null;

  for (const seat of selectedSeats) {
    const fullSeat = allSeats.find(
      s => s.seatNumber === seat.seatNumber && s.deckType === seat.deckType
    );
    if (!fullSeat) continue;
    const result = getSeatStatusWithGender(fullSeat, userGender, allSeats, busType);
    if (result.blocked) {
      return `Seat ${seat.seatNumber} (${seat.deckType} berth): ${result.message}`;
    }
  }
  return null;
};
