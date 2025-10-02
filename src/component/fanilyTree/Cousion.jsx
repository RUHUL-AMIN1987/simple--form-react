import React from 'react';
import Speatiol from './Speatiol';

const Cousion = ({name, asset}) => {
    return (
        <div>
           <h3>{name}</h3> 
           {
                name === 'Jomal Pasha' && <Speatiol asset={asset}></Speatiol>
           }
        </div>
    );
};

export default Cousion;