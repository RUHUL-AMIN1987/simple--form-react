import React from 'react';
import useInputField from '../SetInputField/SetImportFile';


const HookFiield = () => {
    const [name, nameOnChange] = useInputField('');
    const [email, emailOnChange] = useInputField('');
    const [password, passwordOnChange] = useInputField('');

    const handelSubmit = e =>{
        e.preventDefault();
        console.log('Submit', name, email, password);
    }
    return (
        <div>
            <form onSubmit={handelSubmit}>
                <input defaultValue={name} type="text" onChange={nameOnChange} placeholder='Your Name'/>
                <br />
                <input defaultValue={email} type="email" onChange={emailOnChange} name="" placeholder='Your Email' />
                <br />
                <input type="password" name="" onChange={passwordOnChange} placeholder='Your Password'/>
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default HookFiield;