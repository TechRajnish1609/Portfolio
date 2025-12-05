//components/Bio.js

function Bio(){
    const bioText = "Passionate fronted developer with 3+years of experience creating beatiful, resposive web application. I love truning complex problems into simple, elegant solution.";
    const skills = ["Ract","JavaScript","CSS","Node.js","Git"];

    return(
        <div className="bio-section">
            <h3>About Me</h3>
            <p className="bio-text">{bioText}</p>
            <h3>Skills</h3>
            <div className="skills-container">
                {skills.map((skills,index) =>(
                    <span key={index} className="skill-tag">{skills}</span>
                ))}
            </div>
        </div>
    );
}

export default Bio;