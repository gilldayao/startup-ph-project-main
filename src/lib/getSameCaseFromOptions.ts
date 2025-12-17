type GetSameCaseFromOptionsProps = {
  queryValue: string
  options: string[]
}

export function getSameCaseFromOptions(props: GetSameCaseFromOptionsProps) {
  const { queryValue, options } = props

  const matchingOption = options.find(option => option.toLowerCase() === queryValue.toLowerCase())
  return matchingOption || ''
}
