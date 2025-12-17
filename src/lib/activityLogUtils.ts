function transformColumnName(columnName: string) {
  if (columnName.toLowerCase() === 'modeofpayment.name') {
    return 'Mode of Payment' // Return the key as is without splitting
  }
  return columnName
    .split(/[_.]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function formatAttributes(value: any) {
  if (
    typeof value === 'string' &&
    value.includes('T') &&
    value.includes(':') &&
    value.includes('Z')
  ) {
    const date = new Date(value)
    return `${date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })} ${date.toLocaleTimeString('en-US')}`
  }
  return value
}

export function parseProperties(properties: any) {
  const changes: string[] = []

  if (properties) {
    const { attributes, old } = properties

    if (attributes && old) {
      Object.keys(attributes).forEach(key => {
        const oldValue = old[key] || 'N/A'
        const transformedKey = transformColumnName(key)
        changes.push(
          `Changed ${transformedKey} from ${formatAttributes(oldValue)} to ${formatAttributes(attributes[key])}`,
        )
      })
    } else if (attributes && !old) {
      Object.keys(attributes).forEach(key => {
        const transformedKey = transformColumnName(key)
        changes.push(`${transformedKey}: ${formatAttributes(attributes[key])}`)
      })
    } else if (!attributes && old) {
      Object.keys(old).forEach(key => {
        const oldValue = old[key] || 'N/A'
        const transformedKey = transformColumnName(key)
        changes.push(`${transformedKey}: ${formatAttributes(oldValue)}`)
      })
    }
  }

  return changes
}
