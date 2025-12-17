import React from 'react'

export function useForwardedRef<T>(ref: React.ForwardedRef<T>) {
  const innerRef = React.useRef<T>(null)

  React.useEffect(() => {
    const refValue = ref
    if (!refValue) return
    if (typeof refValue === 'function') {
      refValue(innerRef.current)
    } else {
      refValue.current = innerRef.current
    }
  })

  return innerRef
}
