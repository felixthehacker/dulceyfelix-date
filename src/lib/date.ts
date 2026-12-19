import { format, parseISO, startOfDay, differenceInCalendarDays } from 'date-fns'
import { es } from 'date-fns/locale'

export function fromDateInput(value: string) {
  return parseISO(`${value}T12:00:00`)
}

export function longDate(value: string) {
  return format(fromDateInput(value), "d 'de' MMMM 'de' yyyy", { locale: es })
}

export function shortDate(value: string) {
  return format(fromDateInput(value), "d MMM yyyy", { locale: es }).replace('.', '')
}

export function monthYear(value: string) {
  return format(fromDateInput(value), 'MMMM yyyy', { locale: es })
}

export function daysUntil(value: string) {
  return differenceInCalendarDays(
    startOfDay(fromDateInput(value)),
    startOfDay(new Date()),
  )
}
