/** Hub-and-spoke geometry shared by the connected-system scenes (cqw units, 100 wide by 94 tall). */
export const hubSlots: ReadonlyArray<readonly [number, number]> = [
  [17, 15],
  [17, 47],
  [17, 79],
  [83, 15],
  [83, 47],
  [83, 79],
]

export const hubTraces = [
  "M32 15 H40 Q44 15 44 19 V38",
  "M32 47 H39",
  "M32 79 H40 Q44 79 44 75 V56",
  "M68 15 H60 Q56 15 56 19 V38",
  "M68 47 H61",
  "M68 79 H60 Q56 79 56 75 V56",
] as const
