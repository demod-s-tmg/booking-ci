export function isRoomFree(bookedNights: number[], night: number): boolean {
  return !bookedNights.includes(night);
}
