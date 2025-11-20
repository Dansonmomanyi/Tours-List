import React, { useState } from 'react';

const Tour = ({ id, image, info, name, price, removeTour }) => {
    const [readMore, setReadMore] = useState(false);

    const toggleRead = () => setReadMore(prev => !prev);

    const shortInfo = info.length > 100 ? info.slice(0, 100) + '...' : info;

    return (
        <article className='single-tour'>
            <div className='img-wrap'>
                <img src={image} alt={name} className='img' />
                <span className='tour-price'>${price}</span>
            </div>
            <div className='tour-info'>
                <h5>{name}</h5>
                <p>
                    {readMore ? info : shortInfo}
                    {info.length > 100 && (
                        <button className='read-more' onClick={toggleRead}>
                            {readMore ? ' Show less' : ' Read more'}
                        </button>
                    )}
                </p>
                <div className='tour-actions'>
                    <button className='btn remove' onClick={() => removeTour(id)}>Remove</button>
                </div>
            </div>
        </article>
    );
};

export default Tour;