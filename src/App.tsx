import React, { useState, useEffect } from 'react'
import { fetchCharacter, fetchCharacterCount, Character } from './API'
import CharacterCard from './Components/CharacterCard/CharacterCard'

// Used until the API says how many characters it has, and when it does not
const FALLBACK_CHARACTER_COUNT = 826

const drawCharacterId = (characterCount: number) =>
  Math.floor(Math.random() * characterCount) + 1

function App() {
  const [characterData, setCharacterData] = useState<Character>({} as Character)
  const [isLoading, setIsLoading] = useState(false)
  const [hasError, setHasError] = useState(false)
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
    const fetchFromApi = async () => {
      setIsLoading(true)
      setHasError(false)
      try {
        setCharacterData(await fetchCharacter(request.characterId))
      } catch {
        setHasError(true)
      } finally {
        setIsLoading(false)
      }
    }
    fetchFromApi()
  }, [request])

  return (
    <div className="mt-7 bg-white">
      <h1 className="mt-0 mb-2 text-center text-xl leading-normal font-semibold text-pink-800">
        Click the button to generate a random character from the show!
      </h1>
      <div className="container mx-auto max-w-screen-sm">
        <div className="text-center">
          {isLoading ? (
            <p>Loading...</p>
          ) : (
            <>
              {hasError ? (
                <p role="alert">
                  Could not load a character. Please try again.
                </p>
              ) : (
                <CharacterCard
                  name={characterData.name}
                  image={characterData.image}
                  species={characterData.species}
                  type={characterData.type}
                  gender={characterData.gender}
                />
              )}
              <button
                className="focus:shadow-outline mt-7 inline-flex h-10 animate-bounce items-center rounded-lg bg-indigo-700 px-5 text-indigo-100 transition-colors duration-150 hover:bg-indigo-800"
                onClick={() =>
                  setRequest({ characterId: drawCharacterId(characterCount) })
                }
              >
                <span>Click to randomize!</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
