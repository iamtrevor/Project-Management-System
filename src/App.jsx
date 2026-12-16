import ProjectsSidebar from "./components/ProjectsSidebar.jsx";
import NewProject from "./components/NewProject.jsx";
import NoProjectSelected from "./components/NoProjectSelected.jsx";
import {useState} from "react";

function App() {

    const [projectsState, setProjectsState] = useState({
        selectedProjectId : undefined, //undefined - not adding a project
        projects: [],
    });

    //handleStartAddProject - manage starting the adding project
    function handleStartAddProject() {
        setProjectsState((prevState) => {
            return {
                ...prevState,
                selectedProjectId: null, //null - adding a project
            }
        })
    }


    //handleAddProject - finish the process of actually adding the project
    //projectData - contains [title, description, due date]
    function handleAddProject(projectData) {

        const projectId = Math.random();

        const newProject = {
            ...projectData,
            id : projectId,
        }

        setProjectsState((prevState) => {
            return {
                ...prevState,
                selectedProjectId: undefined, //added
                projects: [...prevState.projects, newProject]
            }
        })
    }



    let content;

    if(projectsState.selectedProjectId === undefined) {
        content = <NoProjectSelected onStartAddProject={handleStartAddProject}/>
    } else if(projectsState.selectedProjectId === null) {
        content = <NewProject onAdd={handleAddProject}/>
    }

  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectsSidebar onStartAddProject={handleStartAddProject}
                       projectsList={projectsState.projects}/>
        {content}
    </main>
  );
}

export default App;
