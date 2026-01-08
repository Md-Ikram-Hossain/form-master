

const SimpleFrom = () => {
    const handleSubmit= e =>{
        e.preventDefault();
        console.log(e.target.name.value);
        console.log(e.target.phone.value);
        console.log(e.target.email.value);
        console.log('form submitted')
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" name="name"></input>
                <br/>
                <input type="email" name="email"></input>
                <br/>
                <input type="password" name="password"></input>
                <br />
               <input type="submit"  value="submit"/>
            </form>
        </div>
    );
};

export default SimpleFrom;