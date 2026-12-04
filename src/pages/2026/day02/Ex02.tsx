import React from "react";
import ExerciseComponent from "../../../components/exercise/ExerciseComponent";
import input from "./input";
import {IInstruction} from "./interfaces/interfaces";
import {
    getCountLeft,
    getLongestDistance,
    getDistinctLetters,
    updateInput,
    getTotalDistance
} from "./helpers/exerciseHelper";

class Ex02 extends React.Component<any, any> {
    state: {
        answer: string,
    }

    execute() {
        let inputParsed: IInstruction[] = getDistinctLetters(input);
        let currentPosition = 'r';
        let countLeft = getCountLeft(inputParsed);
        let nextPosition: string;
        let newInput: string = '';

        while (countLeft > 0) {
            nextPosition = getLongestDistance(currentPosition, inputParsed);
            newInput = updateInput(nextPosition, inputParsed, newInput);
            countLeft = getCountLeft(inputParsed);
        }

        let totalDistance: number = getTotalDistance(newInput);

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
                <h2>Exercise 02 Part 2</h2>
                <ExerciseComponent yearNumber={2026} exerciseNumber={2} answer={this.state.answer} rightAnswer={"5629"} exec={this.execute}/>
            </div>
        );
    }
}

export default Ex02;
