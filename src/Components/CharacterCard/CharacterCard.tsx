import React from 'react'

type Props = {
  name: string
  image: string
  species: string
  type: string
  gender: string
}

const CharacterCard = ({ name, image, species, type, gender }: Props) => (
  <div className="wrapper rounded bg-gray-100 py-10 text-gray-900 antialiased">
    <div>
      <img
        src={image}
        alt={`${name} image`}
        width={300}
        height={300}
        className="mx-auto rounded-lg object-cover object-center shadow-md"
      />
      <div className="relative mt-10 px-4  ">
        <div className="rounded-lg bg-white p-6 shadow-lg">
          <h4 className="text-xl leading-tight font-semibold">{name}</h4>
          <p className="font-bold text-gray-600">Species: {species}</p>
          {!type ? null : (
            <p className="font-bold text-gray-600">Type: {type}</p>
          )}
          <p className="font-bold text-gray-600">Gender: {gender}</p>
        </div>
      </div>
    </div>
  </div>
)

export default CharacterCard
