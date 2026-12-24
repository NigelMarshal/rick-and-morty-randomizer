// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App'

const LIST_URL = 'https://rickandmortyapi.com/api/character'

const respond = async (url: string) => {
  if (url === LIST_URL) return Response.json({ info: { count: 900 } })
  const id = Number(url.replace(`${LIST_URL}/`, ''))
  return Response.json({ id, name: `Person ${id}`, image: `${id}.jpeg` })
}

const fetchMock = vi.fn(respond)
const clickButton = () => fireEvent.click(screen.getByRole('button'))

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  fetchMock.mockReset()
})

test('shows a message when a character cannot load, and loads one on the next click', async () => {
  fetchMock.mockResolvedValue(new Response(null, { status: 500 }))
  render(<App />)
  expect((await screen.findByRole('alert')).textContent).toContain(
    'Could not load a character'
  )

  fetchMock.mockImplementation(respond)
  clickButton()
  expect(await screen.findByRole('heading', { name: /^Person/ })).toBeTruthy()
  expect(screen.queryByRole('alert')).toBeNull()
})

test('shows the message when the network is down', async () => {
  fetchMock.mockRejectedValue(new TypeError('Failed to fetch'))
  render(<App />)
  expect(await screen.findByRole('alert')).toBeTruthy()
  expect(screen.getByRole('button')).toBeTruthy()
})
