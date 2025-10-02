import React from 'react';
import Dad from './Dad';
import Uncel from './Uncel';
import Unty from './Unty';

const Granypa = ({asset}) => {
    return (
        <div>
            <h2>Granypa</h2>
            <section className='flex'>
                <Dad asset={asset}></Dad>
                <Uncel></Uncel>
                <Unty asset={asset}></Unty>
            </section>
        </div>
    );
};

export default Granypa;