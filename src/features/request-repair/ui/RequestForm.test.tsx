import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { RequestForm } from './RequestForm'
import type { sendRequest } from '../model/send-request'

describe('RequestForm', () => {
  it('requires a name', async () => {
    const send = vi.fn<typeof sendRequest>()
    render(<RequestForm send={send} />)
    await userEvent.type(screen.getByLabelText('Телефон'), '7011234567')
    await userEvent.click(screen.getByRole('button', { name: /Отправить заявку/ }))
    expect(screen.getByText('Укажите, как к вам обращаться')).toBeInTheDocument()
    expect(screen.getByLabelText('Имя')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText('Имя')).toHaveAccessibleDescription('Укажите, как к вам обращаться')

    await userEvent.type(screen.getByLabelText('Имя'), 'Иван2')
    expect(screen.queryByText('Укажите, как к вам обращаться')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /Отправить заявку/ }))
    expect(screen.getByText(/Только буквы/)).toBeInTheDocument()
    expect(send).not.toHaveBeenCalled()
  })

  it('requires a complete phone number', async () => {
    const send = vi.fn<typeof sendRequest>()
    render(<RequestForm send={send} />)
    await userEvent.type(screen.getByLabelText('Имя'), 'Данияр')
    await userEvent.click(screen.getByRole('button', { name: /Отправить заявку/ }))
    expect(screen.getByText('Укажите номер телефона')).toBeInTheDocument()

    await userEvent.type(screen.getByLabelText('Телефон'), '70112')
    await userEvent.click(screen.getByRole('button', { name: /Отправить заявку/ }))
    expect(screen.getByText(/нужно 10 цифр/)).toBeInTheDocument()
    expect(screen.getByLabelText('Телефон')).toHaveAttribute('aria-invalid', 'true')
    expect(send).not.toHaveBeenCalled()
  })

  it('formats the phone and sends the request', async () => {
    const send = vi.fn<typeof sendRequest>().mockResolvedValue('sent')
    render(<RequestForm send={send} />)
    await userEvent.type(screen.getByLabelText('Имя'), 'Данияр')
    await userEvent.type(screen.getByLabelText('Телефон'), '7011234567')
    expect(screen.getByLabelText('Телефон')).toHaveValue('+7 (701) 123-45-67')
    await userEvent.type(screen.getByLabelText('Что случилось с техникой?'), 'Не заряжается')
    await userEvent.click(screen.getByRole('button', { name: /Отправить заявку/ }))

    expect(send).toHaveBeenCalledWith({ name: 'Данияр', phone: '+7 (701) 123-45-67', problem: 'Не заряжается' }, { locale: 'ru' })
    expect(await screen.findByText('Заявка отправлена')).toBeInTheDocument()
  })

  it('tells the user when WhatsApp was opened instead', async () => {
    render(<RequestForm send={vi.fn<typeof sendRequest>().mockResolvedValue('whatsapp')} />)
    await userEvent.type(screen.getByLabelText('Имя'), 'Данияр')
    await userEvent.type(screen.getByLabelText('Телефон'), '7011234567')
    await userEvent.click(screen.getByRole('button', { name: /Отправить заявку/ }))
    expect(await screen.findByText(/открыли WhatsApp/)).toBeInTheDocument()
  })

  it('shows an error when sending fails', async () => {
    render(<RequestForm send={vi.fn<typeof sendRequest>().mockRejectedValue(new Error('down'))} />)
    await userEvent.type(screen.getByLabelText('Имя'), 'Данияр')
    await userEvent.type(screen.getByLabelText('Телефон'), '7011234567')
    await userEvent.click(screen.getByRole('button', { name: /Отправить заявку/ }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Не получилось отправить заявку')
  })

  it('puts a picked service into the problem field', () => {
    const { rerender } = render(<RequestForm topic={{ value: 'Пылесосы', key: 1 }} />)
    expect(screen.getByLabelText('Что случилось с техникой?')).toHaveValue('Пылесосы: ')
    rerender(<RequestForm topic={{ value: 'Кухонная техника', key: 2 }} />)
    expect(screen.getByLabelText('Что случилось с техникой?')).toHaveValue('Кухонная техника: ')
  })
})
