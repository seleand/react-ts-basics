import type {FC, ReactNode} from "react";
import type { CourseGoalType} from "../App";
import CourseGoal from "./CourseGoal";
import InfoBox from "./InfoBox";

type CourseGoalListProps = {
    goals: Array<CourseGoalType>;
    onDeleteGoal: (id: number) => void;
};

const CourseGoalList: FC<CourseGoalListProps> = ({goals, onDeleteGoal}) => {
    if (goals.length === 0) {
        return (
            <InfoBox mode="hint">
                You have no course goals yet. Start adding some!
            </InfoBox>
        );
    }
    let warningBox: ReactNode;
    if (goals.length >= 4) {
        warningBox = (
            <InfoBox mode="warning" severity="high">
                You're collecting a lot of goals. Don't put too much on your plate!
            </InfoBox>
        );
    }

    return (
        <>
            {warningBox}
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
        </>
    );
}

export default CourseGoalList;