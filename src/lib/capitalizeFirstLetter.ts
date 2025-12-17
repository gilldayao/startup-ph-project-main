type CapitalizeLetterProps = {
  str: string
}

export function capitalizeLetter(props: CapitalizeLetterProps) {
  const { str } = props
  return str.charAt(0).toUpperCase() + str.slice(1)
}
