import { useEffect, useRef } from "react";
import { Priority, useTaskFormContext } from "../../Window/TasksWindow";

export default function PriorityListComponents() {
  const {
    priorityListObject: { priorityList },
    openTaskDropDownObject: { setOpenTaskDropDown, openTaskDropDown },
  } = useTaskFormContext();

  const taskDropDownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        taskDropDownRef.current &&
        !taskDropDownRef.current.contains(event.target as Node)
      ) {
        setOpenTaskDropDown(false);
      }
    }

    function handleResize() {
      setOpenTaskDropDown(false);
    }

    if (openTaskDropDown) {
      document.addEventListener("mousedown", handleClickOutside);
      window.addEventListener("resize", handleResize);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("resize", handleResize);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("resize", handleResize);
    };
  }, [openTaskDropDown, setOpenTaskDropDown]);

  return (
    <div
      ref={taskDropDownRef}
      className="text-slate-600 bg-white w-[200px] rounded-md shadow-lg absolute z-90 p-2"
    >
      {priorityList.map((singlePriority, index) => (
        <SingleProject
          key={index}
          singlePriority={singlePriority}
          index={index}
        />
      ))}
    </div>
  );
}

function SingleProject({
  singlePriority,
  index,
}: {
  singlePriority: Priority;
  index: number;
}) {
  const {
    priorityObject: { setPriority },
    priorityListObject: { setPriorityList },
    openTaskDropDownObject: { setOpenTaskDropDown },
  } = useTaskFormContext();

  function updateThePriority(index: number) {
    setPriority(singlePriority);

    setPriorityList((prevState) =>
      prevState.map((sPriority, i) => ({
        ...sPriority,
        isSelected: index === i,
      })),
    );

    setOpenTaskDropDown(false);
  }
  return (
    <div
      onClick={() => updateThePriority(index)}
      className={`${singlePriority.isSelected && "bg-orange-100 border border-orange-200"} flex flex-row items-center p-2 rounded-md cursor-pointer gap-2 hover:bg-orange-50`}
    >
      <div>{singlePriority.icon}</div>
      <p>{singlePriority.name}</p>
    </div>
  );
}
