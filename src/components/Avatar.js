//components/Avatar.js
import MyImage from './MyImage.jpg';

function Avatar(){
    return(
        <div className="avatar-container">
            <img src={MyImage} alt="profile" className="avatar-image"/>
            <div className="avatar-border"></div>
        </div>
    )
}

export default Avatar;