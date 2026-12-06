import type { ReactNode } from 'react'
import { FormDialogButton } from '@/components/forms'
import { volunteerOptions } from '@/lib/content/ministries'

/** Opens the "Join a ministry" form, with every ministry and department to choose from. */
export function VolunteerButton({
  className = 'btn-primary',
  children
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <FormDialogButton
      form='volunteer'
      selectOptions={volunteerOptions}
      className={className}
    >
      {children}
    </FormDialogButton>
  )
}
