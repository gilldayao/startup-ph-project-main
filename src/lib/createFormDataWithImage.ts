export function createFormDataWithImage(values: any & { image?: File }): FormData {
  const { image, ...formData } = values
  const newFormData = new FormData()
  Object.entries(formData).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      newFormData.append(key, value as string)
    }
  })
  if (image) {
    newFormData.append('image', image)
  }
  return newFormData
}
