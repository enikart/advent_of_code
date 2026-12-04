import React from "react";
import ExerciseComponent from "../../../components/exercise/ExerciseComponent";
import { reorderMaxIds } from "./helpers/exerciseHelper";
import {ICountId} from "./interfaces/interfaces";
import input from "./input";

class Day0101 extends React.Component<any, any> {
    state: {
        answer: string
    }

    execute() {
        // First, we need to split the input
        let inputParsed = input.split("\n");

        let unorderedMaxIds: number[] = [];
        let maxIds: ICountId[] = [];

        // For each line
        inputParsed.forEach(item =>  {
            if (! unorderedMaxIds[parseInt(item)]) {
                unorderedMaxIds[parseInt(item)] = 0;
            }

            unorderedMaxIds[parseInt(item)]++;
        });
        console.log(unorderedMaxIds);

        unorderedMaxIds.forEach((count, id) => {
            maxIds = reorderMaxIds(maxIds, count, id);
        });

        let product = maxIds[0].id * maxIds[1].id * maxIds[2].id;

        // tadam
        this.setState({
            answer: product.toString()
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
                <h2>Exercise 01 Part 1</h2>
                <ExerciseComponent yearNumber={2026} exerciseNumber={1} answer={this.state.answer} rightAnswer={"609261609"} exec={this.execute}/>
            </div>
        );
    }
}

export default Day0101;
