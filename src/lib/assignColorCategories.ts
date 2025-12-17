import { colors } from '@/constants/colors'

type AssignColorCategoriesProps = {
  categories: string[]
}

export function AssignColorCategories(props: AssignColorCategoriesProps): string[] {
  const { categories } = props
  const assignedColors: string[] = []

  categories.forEach((_category, index) => {
    assignedColors.push(colors[index % colors.length])
  })

  return assignedColors
}
