import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Trash from './Trash'
import { TaskProvider } from '../context/TaskContext'
import { ToastProvider } from '../context/ToastContext'
import ToastContainer from '../components/ToastContainer'

const savedTasks = () => JSON.parse(localStorage.getItem('taskflow-tasks'))

function renderPage() {
  render(
    <ToastProvider>
      <TaskProvider>
        <Trash />
        <ToastContainer />
      </TaskProvider>
    </ToastProvider>
  )
}

beforeEach(() => {
  localStorage.setItem(
    'taskflow-tasks',
    JSON.stringify([
      { id: '1', title: 'First', deleted: true, createdAt: '2026-12-20T00:00:00.000Z' },
      { id: '2', title: 'Second', deleted: true, createdAt: '2026-12-20T00:00:00.000Z' },
    ])
  )
})

describe('Trash', () => {
  it('asks before deleting a task forever', () => {
    renderPage()
    fireEvent.click(screen.getByLabelText('Permanently delete task: First'))
    expect(savedTasks()).toHaveLength(2)

    const dialog = screen.getByRole('alertdialog')
    expect(dialog).toHaveTextContent('"First" will be permanently deleted')
    fireEvent.click(screen.getByRole('button', { name: 'Delete Forever' }))
    expect(savedTasks().map((task) => task.title)).toEqual(['Second'])
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
  })

  it('keeps every task when Empty Trash is cancelled', () => {
    renderPage()
    fireEvent.click(screen.getByText('Empty Trash'))
    fireEvent.click(screen.getByText('Cancel'))
    expect(savedTasks()).toHaveLength(2)

    fireEvent.click(screen.getByText('Empty Trash'))
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(savedTasks()).toHaveLength(2)
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
  })
})
