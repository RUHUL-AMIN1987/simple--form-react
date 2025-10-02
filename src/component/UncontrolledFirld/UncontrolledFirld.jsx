import React, { useRef } from 'react';

const UncontrolledFirld = () => {
    const emailRef = useRef('');
    const passwordRef = useRef('')

    const handelSubmit = e =>{
        e.preventDefault();
        // console.log(emailRef.current.value);
        // console.log(passwordRef.current.value);
        const email = emailRef.current.value;
        const password = passwordRef.current.value;
        console.log(email, password);
    } 

    return (
        <div>
            <form onSubmit={handelSubmit}>
                <input ref={emailRef} type="email" name=""  placeholder='Your Email'/>
                <br />
                <input ref={passwordRef} type="password" name=""  placeholder='Your Password'/>
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default UncontrolledFirld;