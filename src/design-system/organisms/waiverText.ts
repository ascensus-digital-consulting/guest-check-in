const WAIVER_BODY = [
  'I understand that participating in shooting sports and being present on club ranges involves inherent risks, including serious bodily injury and death. I voluntarily assume those risks.',
  'I will obey all range rules, posted notices, and directions from club staff, range officers, and the rangemaster. I will handle firearms, bows, airguns, and other equipment safely at all times, and I will wear required eye and ear protection.',
  "I will behave courteously, and I will not act in a way that interferes with another person's safe use of the facilities.",
  'I will keep firearms unloaded and cased until I am on the firing line, and I will treat every firearm as if it is loaded. I will not handle a firearm while anyone is downrange.',
  'I understand that the club may refuse service or remove anyone whose conduct is unsafe, disorderly, or in breach of club rules.',
  'I waive any claim against Richmond Rod and Gun Club and its staff, officers, directors, volunteers, and agents for loss, liability, injury, or damages arising from my use of club facilities or my participation in club activities, except where a waiver is prohibited by law.',
  'This waiver remains in effect for twelve months from the date I agree to it. After that date, or if I have never signed before, I must agree again before I may check in as a guest.',
  'I have read this waiver, I understand it, and I agree to its terms.',
];

export function waiverParagraphs(guestName: string) {
  return [
    `I, ${guestName}, agree to the following terms as a guest of Richmond Rod and Gun Club.`,
    ...WAIVER_BODY,
  ];
}

export function guestWaiverParagraphs() {
  return [
    'I agree to the following terms as a guest of Richmond Rod and Gun Club.',
    ...WAIVER_BODY,
  ];
}

export function recordedWaiverText() {
  return guestWaiverParagraphs().join('\n\n');
}
