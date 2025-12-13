const Header = ({ userName, setUser}) => {
    const changeUser = () => {
        setUser("Ali Changed");
    };
    return (
        <div>
            <h1>Hello  {userName}</h1>
            Header I am from Header Component working fine
            <button onClick={changeUser}>Change</button>
        </div>
    );
};

export default Header;