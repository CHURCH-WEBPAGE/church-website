'use client'

import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { site, STATIC_FORMS_ACCESS_KEY } from '@/lib/site'
import { cn } from '@/lib/utils'

type Field = {
  name: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'textarea' | 'select'
  required?: boolean
  half?: boolean
}

type FormConfig = { title: string; subject?: string; fields: Field[] }

const personFields: Field[] = [
  { name: '$firstname', label: 'First Name', required: true, half: true },
  { name: '$lastname', label: 'Last Name', required: true, half: true },
  { name: 'email', label: 'Email', type: 'email', required: true, half: true },
  { name: 'phone', label: 'Phone Number', type: 'tel', half: true }
]

export const forms = {
  contact: {
    title: 'Contact Us',
    fields: [
      { name: 'name', label: 'Full Name', required: true, half: true },
      {
        name: 'email',
        label: 'Email Address',
        type: 'email',
        required: true,
        half: true
      },
      { name: 'subject', label: 'Subject', required: true },
      { name: 'message', label: 'Message', type: 'textarea', required: true }
    ]
  },
  volunteer: {
    title: 'Join a ministry',
    subject: 'Want to Volunteer',
    fields: [
      { name: '$firstname', label: 'First Name', required: true, half: true },
      { name: '$lastname', label: 'Last Name', required: true, half: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      {
        name: '$department',
        label: 'What department would you like to join?',
        type: 'select',
        required: true
      },
      {
        name: 'message',
        label: 'Any questions or comments',
        type: 'textarea'
      }
    ]
  },
  newMember: {
    title: 'Newcomer Welcome Form',
    subject: 'New Member',
    fields: [
      ...personFields,
      {
        name: 'message',
        label: 'Comments / Prayer Requests',
        type: 'textarea'
      }
    ]
  },
  newConvert: {
    title: 'New Convert Form',
    subject: 'New Convert',
    fields: [
      ...personFields,
      {
        name: 'message',
        label: 'Comments / Prayer Requests',
        type: 'textarea'
      }
    ]
  },
  prayerRequest: {
    title: 'Prayer Request Form',
    subject: 'Prayer Request',
    fields: [
      ...personFields,
      { name: 'message', label: 'Prayer Requests', type: 'textarea' }
    ]
  },
  testimony: {
    title: 'Share your testimony',
    subject: 'Testimony',
    fields: [
      ...personFields,
      {
        name: 'message',
        label: 'Tell us what God has done',
        type: 'textarea',
        required: true
      }
    ]
  }
} satisfies Record<string, FormConfig>

export type FormName = keyof typeof forms

const inputClass =
  'w-full rounded-none border border-stone-300 bg-white px-3 py-2.5 text-stone-900 shadow-xs outline-none focus:border-brand focus:ring-2 focus:ring-brand/30'

export function StaticForm({
  form,
  selectOptions = [],
  onDone
}: {
  form: FormName
  /** Choices for the form's select field (passed in to keep content server-side). */
  selectOptions?: string[]
  onDone?: () => void
}) {
  const config: FormConfig = forms[form]
  const [status, setStatus] = useState<
    'idle' | 'sending' | 'sent' | { error: string }
  >('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formEl = e.currentTarget
    const data = Object.fromEntries(new FormData(formEl))
    setStatus('sending')
    try {
      const res = await fetch('https://api.staticforms.xyz/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...(config.subject ? { subject: config.subject } : {}),
          ...data,
          replyTo: site.email,
          accessKey: STATIC_FORMS_ACCESS_KEY
        })
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.message || 'Submission failed')
      formEl.reset()
      setStatus('sent')
    } catch (err) {
      setStatus({
        error:
          err instanceof Error && err.message
            ? err.message
            : 'Please try submitting the form again.'
      })
    }
  }

  if (status === 'sent') {
    return (
      <div className='py-8 text-center' role='status'>
        <CheckCircle2 className='mx-auto size-12 text-green-600' />
        <p className='mt-4 text-lg font-semibold'>
          Form successfully submitted!
        </p>
        <p className='mt-1 text-stone-600'>Thank you for reaching out to us.</p>
        <button
          type='button'
          className='btn-primary mt-6'
          onClick={() => (onDone ? onDone() : setStatus('idle'))}
        >
          {onDone ? 'Close' : 'Send another message'}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className='grid gap-4 sm:grid-cols-2'>
      {/* Spam trap: staticforms ignores submissions where this is filled in. */}
      <input
        type='text'
        name='honeypot'
        tabIndex={-1}
        autoComplete='off'
        className='hidden'
        aria-hidden='true'
      />
      {config.fields.map(field => {
        const id = `${form}-${field.name.replace('$', '')}`
        return (
          <div
            key={field.name}
            className={cn(
              'flex flex-col gap-1.5',
              !field.half && 'sm:col-span-2'
            )}
          >
            <label htmlFor={id} className='text-sm font-medium text-stone-800'>
              {field.label}
              {field.required && <span className='text-red-600'> *</span>}
            </label>
            {field.type === 'textarea' ? (
              <textarea
                id={id}
                name={field.name}
                rows={4}
                required={field.required}
                className={inputClass}
              />
            ) : field.type === 'select' ? (
              <select
                id={id}
                name={field.name}
                required={field.required}
                className={inputClass}
                defaultValue=''
              >
                <option value='' disabled>
                  Please select
                </option>
                {selectOptions.map(o => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={id}
                name={field.name}
                type={field.type ?? 'text'}
                required={field.required}
                className={inputClass}
              />
            )}
          </div>
        )
      })}
      {typeof status === 'object' && (
        <p role='alert' className='text-sm text-red-700 sm:col-span-2'>
          An error occurred: {status.error}
        </p>
      )}
      <div className='sm:col-span-2'>
        <button
          type='submit'
          className='btn-primary w-full sm:w-auto'
          disabled={status === 'sending'}
        >
          {status === 'sending' ? 'Sending…' : 'Submit'}
        </button>
      </div>
    </form>
  )
}

/** A button that opens one of the site forms in a modal dialog. */
export function FormDialogButton({
  form,
  selectOptions,
  className,
  children
}: {
  form: FormName
  selectOptions?: string[]
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const [key, setKey] = useState(0)
  const close = () => ref.current?.close()

  return (
    <>
      <button
        type='button'
        className={className}
        onClick={() => {
          setKey(k => k + 1) // fresh form each time it opens
          ref.current?.showModal()
        }}
      >
        {children}
      </button>
      <dialog
        ref={ref}
        aria-labelledby={`${form}-title`}
        className='m-auto w-[min(36rem,calc(100%-2rem))] rounded-xl p-0 shadow-2xl backdrop:bg-black/60'
        onClick={e => e.target === ref.current && close()}
      >
        <div className='p-6 sm:p-8'>
          <div className='mb-6 flex items-start justify-between gap-4'>
            <h2
              id={`${form}-title`}
              className='font-display text-2xl font-bold'
            >
              {forms[form].title}
            </h2>
            <button
              type='button'
              onClick={close}
              aria-label='Close'
              className='rounded p-1 text-stone-500 hover:text-stone-900'
            >
              <X className='size-5' />
            </button>
          </div>
          <StaticForm
            key={key}
            form={form}
            selectOptions={selectOptions}
            onDone={close}
          />
        </div>
      </dialog>
    </>
  )
}
