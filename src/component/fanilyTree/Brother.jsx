import React from 'react';
import { moneyContex } from './FamilyTree';
import { useContext } from 'react';

const Brother = () => {
    const [money, setmoney] = useContext(moneyContex);
    return (
        <div>
            <h3>Brother</h3>
            <button onClick={() => setmoney(money +1000)}>Add Money 1000 Tk</button>
        </div>
    );
};

export default Brother;