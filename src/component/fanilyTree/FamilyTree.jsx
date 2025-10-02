import React, { createContext, useState } from 'react';
import Granypa from './Granypa';
import './Family-tree.css';
export const AssetContext = createContext('');
export const moneyContex = createContext(0);

const FamilyTree = () => {
    const [money, setmoney] = useState(0);
    const asset = 'Diamond';
    const newAsset = 'Gold';
    return (
        <div className='family-tree'>
            <h2>Family Tree</h2>
            <h4>Family Total Money: {money}</h4>
             <moneyContex.Provider value = {[money, setmoney]}>
                 <AssetContext.Provider value={newAsset}>
                    <Granypa asset={asset}></Granypa>
                </AssetContext.Provider>
             </moneyContex.Provider>
        </div>
    );
};

export default FamilyTree;