import React from 'react'
import FaceExpression from '../../Expression/components/FaceExpression'
import Player from '../components/Player'

const Home = () => {
  return (
    <main className="mx-auto grid min-h-screen w-full max-w-6xl items-center gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
        <Player/>
        <FaceExpression/>
    </main>
  )
}

export default Home