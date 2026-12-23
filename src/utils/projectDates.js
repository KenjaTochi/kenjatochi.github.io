const monthNames = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

const formatMonth = (value) => {
  const [year, month] = value.split('-')
  return `${monthNames[Number(month) - 1]} ${year}`
}

export const formatProjectDateRange = (project) => {
  const startLabel = formatMonth(project.start)
  if (!project.end) return `${startLabel} – Present`
  const endLabel = formatMonth(project.end)
  return project.start === project.end
    ? startLabel
    : `${startLabel} – ${endLabel}`
}
