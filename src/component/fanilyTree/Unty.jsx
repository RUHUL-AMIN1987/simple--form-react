import React from 'react';
import Cousion from './Cousion';

const Unty = ({asset}) => {
    return (
        <div>
            <h2>Anty</h2>
            <section className='flex'>
                <Cousion asset={asset} name='Jomal Pasha'></Cousion>
                <Cousion name='Jamal Hasa'></Cousion>
            </section>
        </div>
    );
};

export default Unty;