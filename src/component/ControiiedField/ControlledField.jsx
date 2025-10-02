import React, { useState } from 'react';

const ControlledField = () => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const handelControlledField = (e) =>{
            e.preventDefault();
            console.log('Typing');
        if(password.length < 6){
            setError('Password must be 6 characters')
        }
        else{
            setError('');
        }
    }
    const handelPasswordOnChange = e =>{
        console.log(e.target.value)
        setPassword(e.target.value);
        //  if(password.length < 6){
        //     setError('Password must be 6 characters')
        // }
        // else{
        //     setError('');
        // }
    }
    return (
        <div>
            <form onSubmit={handelControlledField}>
                <input type="text" name='email' placeholder='Your Email'required/>
                <br />
                <input type="password" onChange={handelPasswordOnChange} defaultValue={password} name="password" id="" placeholder='Your Password' required/>
                <br />
                <input type="submit" value="Submit" />
            </form>
            <p style={{color: "red"}}>
                <small>{error}</small>
            </p>
        </div>
    );
};

export default ControlledField;