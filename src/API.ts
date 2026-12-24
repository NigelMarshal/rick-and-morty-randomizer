const CHARACTERS_URL = 'https://rickandmortyapi.com/api/character'

export interface Character {
  id: number
  name: string
  species: string
  type: string
  gender: string
  origin: object
  image: string
  episode: string[]
  url: string
  created: string
}

export const fetchCharacter = async (id: number): Promise<Character> => {
  const result: Response = await fetch(`${CHARACTERS_URL}/${id}`)

  if (!result.ok) {
    throw new Error('Something went wrong!')
  }

  return await result.json()
}

export const fetchCharacterCount = async (): Promise<number> => {
  const result: Response = await fetch(CHARACTERS_URL)

  if (!result.ok) {
    throw new Error('Something went wrong!')
  }

  const { info } = await result.json()
  if (!(info.count > 0)) {
    throw new Error('The API gave no number of characters')
  }

  return info.count
}
