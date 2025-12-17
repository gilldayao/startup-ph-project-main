export const checkSlugAgainstEnv = (secret: string) => {
  if (secret !== process.env.NEXT_PUBLIC_STAFF_URL) {
    return {
      notFound: true,
      props: {},
    }
  }
  return {
    props: {},
  }
}
