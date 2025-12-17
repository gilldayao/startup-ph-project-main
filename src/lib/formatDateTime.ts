import moment from 'moment'

type FormatDateProps = {
  datetime: string
}

export default function formatDateTime(props: FormatDateProps) {
  const { datetime } = props

  if (datetime === 'No transactions yet') {
    return datetime
  }
  return moment(datetime).format('MMMM D, YYYY hh:mm A')
}
