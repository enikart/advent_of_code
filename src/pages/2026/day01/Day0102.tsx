import React from "react";
import ExerciseComponent from "../../../components/exercise/ExerciseComponent";
import input from "./input";
import {ICountId} from "./interfaces/interfaces";
import {reorderMinIds} from "./helpers/exerciseHelper";


class Day0102 extends React.Component<any, any> {
    state: {
        answer: string
    }

    execute() {
        // First, we need to split the input
        let inputParsed = input.split("\n");

        let unorderedMinIds: number[] = [];
        let minIds: ICountId[] = [];

        // For each line
        inputParsed.forEach(item =>  {
            if (! unorderedMinIds[parseInt(item)]) {
                unorderedMinIds[parseInt(item)] = 0;
            }

            unorderedMinIds[parseInt(item)]++;
        });
        console.log(unorderedMinIds);

        unorderedMinIds.forEach((count, id) => {
            minIds = reorderMinIds(minIds, count, id);
        });

        console.log(minIds);

        let product = minIds[0].id * minIds[1].id * minIds[2].id;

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
                <h2>Exercise 01 Part 2</h2>
                <ExerciseComponent yearNumber={2026} exerciseNumber={1} answer={this.state.answer} rightAnswer={"53868"} exec={this.execute}/>
            </div>
        );
    }
}

export default Day0102;
