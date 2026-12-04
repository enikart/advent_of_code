import {IDistanceLetter, IInstruction} from "../interfaces/interfaces";
import input from "../input";

export const pattern: string = "roygbv";

export function getDistance(startPosition: string, finishPosition: string): number {
    let startKey: number = pattern.search(startPosition);
    let finishKey: number = pattern.search(finishPosition);

    if (startKey < finishKey) {
        return finishKey - startKey;
    } else {
        return 6 + (finishKey - startKey);
    }
}

export function getTotalDistance(input: string): number {
    let totalDistance: number = 0;
    for (let i = 0; i < input.length; i++) {
        let start: string = 'r';
        if (i > 0) {
            start = input[i-1];
        }
        totalDistance += getDistance(start, input[i]);
    }
    return totalDistance;
}

export function updateInput(nextPosition: string, inputParsed: IInstruction[], newInput: string): string {
    let indexLetter = inputParsed.findIndex(x => x.letter === nextPosition);
    inputParsed[indexLetter].count--;
    newInput += inputParsed[indexLetter].letter;
    return newInput;
}

export function getLongestDistance(currentPosition: string, inputParsed: IInstruction[]): string {
    let indexLetter = inputParsed.findIndex(x => x.letter === currentPosition);
    if (indexLetter !== -1 && inputParsed[indexLetter].count > 0) {
        return currentPosition;
    }

    let longestDistance: IDistanceLetter = {
        letter: '',
        distance: 0
    };

    inputParsed.forEach((x, i) => {
        if (x.count > 0) {
            let distance = getDistance(currentPosition, x.letter);
            if (longestDistance.distance < distance) {
                longestDistance.distance = distance;
                longestDistance.letter = x.letter;
            }
        }
    });

    return longestDistance.letter;
}

export function getCountLeft(inputParsed: IInstruction[]): number {
    let countLeft: number = 0;

    inputParsed.forEach((item) => {
        countLeft += item.count;
    })

    return countLeft;
}

export function getDistinctLetters(input:string): IInstruction[] {
    let inputParsed: IInstruction[] = [];

    for (let i = 0; i < input.length; i++) {
        let indexLetter = inputParsed.findIndex(x => x.letter === input[i]);
        if (indexLetter === -1) {
            inputParsed.push({
                letter: input[i],
                count: 0
            });
            indexLetter = inputParsed.length-1;
        }

        inputParsed[indexLetter].count++;
    }

    return inputParsed;
}