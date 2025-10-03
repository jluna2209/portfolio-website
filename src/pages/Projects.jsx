function Projects() {
    return (
        <div className="projects">
            <h2 className="projects-title">My Projects</h2>
            <div className="projects-list">
                <div className="project-item">
                    <h3 className="project-name">Project One</h3>
                    <p className="project-description">A web application built with React and Node.js.</p>
                    <a className="project-link" href="https://github.com/user/project-one">View Project</a>
                </div>
                <div className="project-item">
                    <h3 className="project-name">Project Two</h3>
                    <p className="project-description">A mobile app developed using React Native.</p>
                    <a className="project-link" href="https://github.com/user/project-two">View Project</a>
                </div>
                <div className="project-item">
                    <h3 className="project-name">Project Three</h3>
                    <p className="project-description">A machine learning project using Python and TensorFlow.</p>
                    <a className="project-link" href="https://github.com/user/project-three">View Project</a>
                </div>
            </div>
        </div>
    );
}
export default Projects;