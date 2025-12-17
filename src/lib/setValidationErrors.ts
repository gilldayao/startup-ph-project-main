type FormErrors = {
  [fieldName: string]: string[]
}

type SetErrorFunction<T> = (fieldName: keyof T, error: any) => void

export function setValidationErrors<T>(
  setErrorFunction: SetErrorFunction<T>,
  errorsArray: FormErrors = {},
) {
  Object.entries(errorsArray).forEach(([fieldName, errorMessages]) => {
    errorMessages.forEach(message => {
      setErrorFunction(fieldName as keyof T, {
        type: 'server',
        message,
      })
    })
  })
}
