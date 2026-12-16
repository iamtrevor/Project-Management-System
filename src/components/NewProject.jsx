import Input from "./Input.jsx";
import {useRef} from "react";
import Modal from "./Modal.jsx";


export default function NewProject({onAdd, onCancel}) {

    const modal = useRef();

    const titleRef = useRef();
    const descriptionRef = useRef();
    const dueDateRef = useRef();


    function handleSave(){
        const enteredTitle = titleRef.current.value;
        const enteredDescription = descriptionRef.current.value;
        const enteredDueDate = dueDateRef.current.value;

        //perform validation
        if(enteredTitle.trim() === '' || enteredDescription.trim() === '' || enteredDueDate.trim() === ''){
            //show the error modal
            modal.current.open();
            return;
        }



        onAdd({
            title : enteredTitle,
            description : enteredDescription,
            dueDate : enteredDueDate
        });

    }

    return (
        <>
            <Modal ref={modal} buttonCaption="Close">
                <h2 className="text-xl font-bold text-stone-500 my-4">Invalid input</h2>
                <p className="text-stone-400 mb-4">Ooops.. looks like you forgot to input the values</p>
                <p className="text-stone-400 mb-4">Please make sure you fill in all input fields</p>
            </Modal>

        <div className="w-[35rem] mt-16 ">
            <menu className="flex items-center justify-end gap-4 my-4">
                <li><button className="text-stone-800 hover:text-stone-950" onClick={onCancel}>Cancel</button></li>
                <li><button className="bg-stone-800 text-stone-50 hover:bg-stone-950 px-6 py-2 rounded-md" onClick={handleSave}>Save</button></li>
            </menu>

            <div>
                <div>
                    <Input type="text" ref={titleRef} label="Title"/>
                    <Input ref={descriptionRef} label="Description" textarea/>
                    <Input type="date" ref={dueDateRef} label="Due Date"/>
                </div>
            </div>

        </div>
            </>
    )
}