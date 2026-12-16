import ProjectsSidebar from "./components/ProjectsSidebar.jsx";
import NewProject from "./components/NewProject.jsx";
import NoProjectSelected from "./components/NoProjectSelected.jsx";
import {useState} from "react";
import SelectedProject from "./components/SelectedProject.jsx";

function App() {

    const [projectsState, setProjectsState] = useState({
        selectedProjectId : undefined, //undefined - not adding a project
        projects: [],
        tasks: []
    });


    function handleAddTasks(text) {

        setProjectsState((prevState) => {
            const taskId = Math.random();
            const newTask = {
                text : text,
                projectId : prevState.selectedProjectId,
                id : taskId,
            };

                return {
                    ...prevState,
                    tasks: [...prevState.tasks, newTask]
                }

        })


    }

    function handleDeleteTask(id) {
        setProjectsState((prevState) => {
            return {
                ...prevState,
                tasks: prevState.tasks.filter((task) => task.id !== id)
            }
        })
    }


    //function to handle how to select a single project
    function handleSelectProject(id) {
        setProjectsState((prevState) => {
            return {
                ...prevState,
                selectedProjectId: id, //null - adding a project
            }
        })
    }

    //handleStartAddProject - manage starting the adding project
    function handleStartAddProject() {
        setProjectsState((prevState) => {
            return {
                ...prevState,
                selectedProjectId: null, //null - adding a project
            }
        })
    }

    function handleCancelAddProject() {
        setProjectsState((prevState) => {
            return {
                ...prevState,
                selectedProjectId: undefined, //null - adding a project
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


    function handleDeleteProject() {
        setProjectsState((prevState) => {
            return {
                ...prevState,
                selectedProjectId: undefined,
                projects: prevState.projects.filter((project) => project.id !== prevState.selectedProjectId)
            }
        })
    }


    const selectedProject = projectsState.projects.find(project => project.id === projectsState.selectedProjectId)

    let content = <SelectedProject project={selectedProject} onDelete={handleDeleteProject} onAddTasks={handleAddTasks} onDeleteTask={handleDeleteTask} tasks={projectsState.tasks}/>;

    if(projectsState.selectedProjectId === undefined) {
        content = <NoProjectSelected onStartAddProject={handleStartAddProject}/>
    } else if(projectsState.selectedProjectId === null) {
        content = <NewProject onAdd={handleAddProject} onCancel={handleCancelAddProject}/>
    }

  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectsSidebar onStartAddProject={handleStartAddProject}
                       projectsList={projectsState.projects}
                       onSelectProject={handleSelectProject}
                        selectedProjectId={projectsState.selectedProjectId}/>
        {content}
    </main>
  );
}

export default App;
