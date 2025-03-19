import {FC} from "react";
import type { CourseGoalType} from "../App";
import CourseGoal from "./CourseGoal";

type CourseGoalListProps = {
    goals: Array<CourseGoalType>;
    onDeleteGoal: (id: number) => void;
};

const CourseGoalList: FC<CourseGoalListProps> = ({goals, onDeleteGoal}) => {
    return (
        <ul>
            {goals.map((goal) => (
                <li key={goal.id}>
                    <CourseGoal
                        title={goal.title}
                        onDeleteGoal={onDeleteGoal}
                        id={goal.id}
                    >
                        <p>{goal.description}</p>
                    </CourseGoal>
                </li>
            ))}
        </ul>

    );
}

export default CourseGoalList;