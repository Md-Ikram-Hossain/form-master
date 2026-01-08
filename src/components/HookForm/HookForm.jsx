import useInputState from "../../Hooks/useInputState";


const HookForm = () => {

    // const [name, handleNameChange] = useInputState('Rojoni')

    const emailState = useInputState('rojoni@sojoni.go')

    const handleSubmit = e =>{
        console.log('form data', emailState.value)
        e.preventDefaulf();
    }
    return (
        <div>
             <form onSubmit={handleSubmit}>
                {/* <input value={name} onChange={handleNameChange} type="text" name="name"></input> */}
                <br/>
                <input {...emailState} type="email" name="email"></input>
                <br/>
                <input type="password" name="password"></input>
                <br />
               <input type="submit"  value="submit"/>
            </form>
        </div>
    );
};

export default HookForm;