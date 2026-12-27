import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Home from './Home'
import { TaskProvider } from '../context/TaskContext'
import { ToastProvider } from '../context/ToastContext'
import ToastContainer from '../components/ToastContainer'

const savedTasks = () => JSON.parse(localStorage.getItem('taskflow-tasks'))

function renderPage() {
  render(
    <ToastProvider>
      <TaskProvider>
        <Home />
        <ToastContainer />
      </TaskProvider>
    </ToastProvider>
  )
}

beforeEach(() => {
  localStorage.setItem(
    'taskflow-tasks',
    JSON.stringify([
      { id: '1', title: 'First', deleted: false, createdAt: '2026-12-20T00:00:00.000Z' },
      { id: '2', title: 'Second', deleted: false, createdAt: '2026-12-20T00:00:00.000Z' },
    ])
  )
})

describe('Home', () => {
  it('restores every task when a bulk delete is undone', () => {
    renderPage()
    fireEvent.click(screen.getByRole('button', { name: 'Select' }))
    fireEvent.click(screen.getByLabelText('Select task: First'))
    fireEvent.click(screen.getByLabelText('Select task: Second'))
    fireEvent.click(screen.getByLabelText('Delete selected tasks'))
    expect(savedTasks().every((task) => task.deleted)).toBe(true)

    fireEvent.click(screen.getByText('Undo'))
    expect(savedTasks().some((task) => task.deleted)).toBe(false)
  })
})
