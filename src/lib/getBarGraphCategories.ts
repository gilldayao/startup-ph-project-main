type GetBarGraphCategoriesProps = {
  data: any[]
}

export function GetBarGraphCategories(props: GetBarGraphCategoriesProps): any[] {
  const { data } = props
  if (!data || !data.length) return []
  const serviceNames = data.flatMap(obj => Object.keys(obj).filter(key => key !== 'interval'))
  return [...new Set(serviceNames)]
}
