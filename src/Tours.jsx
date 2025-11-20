
import React from 'react';
import Tour from './singletour';

const Tours = ({tours, removeTour, refreshTours}) => {
  return (

  <section className='section'>

    <div className='title'>

      <h2>Our Tours</h2>
      <div className='title-underline'></div>
      <div className='controls'>
        <button className='btn refresh' onClick={refreshTours}>Refresh</button>
        <span className='count'>{tours.length} {tours.length === 1 ? 'tour' : 'tours'}</span>
      </div>
      <div className='tours'>{tours.map((tour) => (
        <Tour key={tour.id} {...tour} removeTour={removeTour} />
      ))}</div>

    </div>

  </section>
  )
}

export default Tours