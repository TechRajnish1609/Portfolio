//components/PersonalInfo.js

function PersonalInfo(){
    const name = "Rajnish Kumar";
    const role = "Fronted Developer";
    const location = " Siwan";
    const email = "raj@example.com";
    return(
        <div className="personal-info">
            <h2 className="name">{name}</h2>
            <p className="role">{role}</p>
            <p className="location">{location}</p>
            <p className="email">{email}</p>
        </div>
    )
}
export default PersonalInfo;