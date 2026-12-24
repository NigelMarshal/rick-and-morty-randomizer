import React, { useState, useEffect } from 'react'
import { fetchCharacter, fetchCharacterCount, Character } from './API'
import CharacterCard from './Components/CharacterCard/CharacterCard'

// Used until the API says how many characters it has, and when it does not
const FALLBACK_CHARACTER_COUNT = 826

const drawCharacterId = (characterCount: number) =>
  Math.floor(Math.random() * characterCount) + 1

function App() {
  const [character, setCharacter] = useState<Character | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [characterCount, setCharacterCount] = useState(FALLBACK_CHARACTER_COUNT)
  // An object, so a click loads again even when it draws the same number
  const [request, setRequest] = useState(() => ({
    characterId: drawCharacterId(FALLBACK_CHARACTER_COUNT)
  }))

  useEffect(() => {
    fetchCharacterCount()
      .then(setCharacterCount)
      .catch(() => {})
  }, [])

  useEffect(() => {
    // A click while loading starts a new request: the answer to the older one no longer counts
    let isLatest = true
    const fetchFromApi = async () => {
      const result = await fetchCharacter(request.characterId).catch(() => null)
      if (!isLatest) return
      setCharacter(result)
      setIsLoading(false)
    }
    fetchFromApi()
    return () => {
      isLatest = false
    }
  }, [request])

  const loadNextCharacter = () => {
    setIsLoading(true)
    setRequest({ characterId: drawCharacterId(characterCount) })
  }

  return (
    <main className="mt-7 bg-white">
      <h1 className="mt-0 mb-2 text-center text-xl leading-normal font-semibold text-pink-800">
        Click the button to generate a random character from the show!
      </h1>
      <div className="container mx-auto max-w-screen-sm">
        <div className="text-center">
          {/* As high as a card, so the button stays in place without one */}
          <div className="min-h-[541px]">
            {character && (
              <CharacterCard
                key={character.id}
                name={character.name}
                image={character.image}
                species={character.species}
                type={character.type}
                gender={character.gender}
              />
            )}
            {!character && !isLoading && (
              <p role="alert">Could not load a character. Please try again.</p>
            )}
          </div>
          <button
            className="mt-7 inline-flex h-10 items-center rounded-lg bg-indigo-700 px-5 text-indigo-100 transition-colors duration-150 hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 motion-safe:animate-bounce"
            onClick={loadNextCharacter}
          >
            <span>Click to randomize!</span>
          </button>
          <p role="status" className="mt-2 h-6">
            {isLoading
              ? 'Loading...'
              : character && (
                  <span className="sr-only">
                    New character: {character.name}
                  </span>
                )}
          </p>
        </div>
      </div>
    </main>
  )
}

export default App
