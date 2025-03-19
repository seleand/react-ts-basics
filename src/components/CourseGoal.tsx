import { PropsWithChildren} from "react";

type CourseGoalProps = PropsWithChildren<
    {
        title: string;
        onDeleteGoal: (id: number) => void;
        id: number;
    }
    >;

export default function CourseGoal({title, onDeleteGoal, id, children}: CourseGoalProps) {
    return (
        <article>
            <div>
                <h2>{title}</h2>
                {children}
            </div>
            <button onClick={() => onDeleteGoal(id)} >Delete</button>
        </article>
    );
}