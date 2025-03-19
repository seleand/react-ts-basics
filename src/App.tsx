import CourseGoal from "./components/CourseGoal";
import goalsImg from './assets/goals.jpg';
import Header from "./components/Header";
import {useState} from "react";
import CourseGoalList from "./components/CourseGoalList";
import NewGoal from "./components/NewGoal";

export type CourseGoalType = {
    title: string;
    description: string;
    id: number;
}
export default function App() {
    const [goals, setGoals] = useState<Array<CourseGoalType>>([]);

    function handleAddGoal(goal: string, summary: string) {
        setGoals((prevState) => {
            const newGoal: CourseGoalType = {
                id: Math.random(),
                title: goal,
                description: summary
            }
            return [...prevState, newGoal];
        });
    }

    const handleDeleteGoal: (id: number) => void = (id) => {
        setGoals((prevState) => {
            return prevState.filter((goal) => (id !== goal.id));
        })
    }

    return (
        <main>
            <Header image={{src: goalsImg, alt: 'A list of goals'}}>
                <h1>Your Course Goals</h1>
            </Header>
            {/*<button onClick={handleAddGoal}>Add goal</button>*/}
            <NewGoal onAddGoal={handleAddGoal} />
            <CourseGoalList goals={goals} onDeleteGoal={handleDeleteGoal}/>
        </main>
    );
}
