import React from "react";
import ExerciseComponent from "../../../components/exercise/ExerciseComponent";
import {starterInputParser} from "./helpers/inputParser";
import {getTrees} from "./helpers/exerciseHelper";


class Ex02 extends React.Component<any, any> {
    state: {
        answer: string
    }

    execute() {
        let inputParsed: string[] = starterInputParser();

        let totalTrees: number = getTrees(inputParsed, true);
        // tadam
        this.setState({
            answer: totalTrees.toString()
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
                <h2>Exercise 03 Part 2</h2>
                <ExerciseComponent yearNumber={2026} exerciseNumber={3} answer={this.state.answer} rightAnswer={"941"} exec={this.execute}/>
            </div>
        );
    }
}

export default Ex02;
