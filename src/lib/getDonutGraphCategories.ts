type GetDonutGraphCategoriesProps = {
  data: { name: string; income: number }[]
}

export function GetDonutGraphCategories(props: GetDonutGraphCategoriesProps): string[] {
  const { data } = props
  return data.map(item => item.name)
}
