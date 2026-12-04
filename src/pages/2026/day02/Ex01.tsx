import React from "react";
import ExerciseComponent from "../../../components/exercise/ExerciseComponent";
import input from "./input";
import {getDistance, getTotalDistance} from "./helpers/exerciseHelper";


class Ex01 extends React.Component<any, any> {
    state: {
        answer: string
    }

    execute() {
        let totalDistance: number = getTotalDistance(input);

        // tadam
        this.setState({
            answer: totalDistance.toString()
        });
    }

    constructor(props: null) {
        super(props);

        this.state = {
            answer: ""
        }

        this.execute = this.execute.bind(this);
    }

    render() {
        return (
            <div>
                <h2>Exercise 02 Part 1</h2>
                <ExerciseComponent yearNumber={2026} exerciseNumber={2} answer={this.state.answer} rightAnswer={"3368"} exec={this.execute}/>
            </div>
        );
    }
}

export default Ex01;
