const WAIVER_PARAGRAPHS = [
  'I agree, as a (daily) shooting activity member of the Richmond Rod & Gun Club and by placing my name below, that I have received, read, and understand the range rules governing the use of this range.',
  'I understand that firing range facilities, firearms, and ammunition are inherently dangerous and can produce serious bodily injury or death. By using these facilities, I am knowingly exposing myself to all known and unknown risks and accept full responsibility for any injury or damage I may suffer or incur. I waive any and all rights I might have or my representatives might have to sue Richmond Rod & Gun Club or its representatives and I agree to indemnify and hold Richmond Rod & Gun Club harmless from any and all such claims including intentional torts, general negligence, premises liability cases and injuries from firearms.',
];

export function waiverParagraphs() {
  return WAIVER_PARAGRAPHS;
}

export function guestWaiverParagraphs() {
  return WAIVER_PARAGRAPHS;
}

export function recordedWaiverText() {
  return guestWaiverParagraphs().join('\n\n');
}
