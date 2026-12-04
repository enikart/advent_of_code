import {ITree} from "../interfaces/interfaces";

export function getTrees(inputParsed: string[], rotated_authorized: boolean = false): number {
    let totalSquares: number = 0;

    inputParsed.forEach((line, line_index) => {
        for (let column_index = 0; column_index < line.length; column_index++) {
            if (line[column_index] === "#") {//Tree
                totalSquares += getSquaresFromTree(inputParsed, line_index, column_index, rotated_authorized);
            }
        }
    });

    return totalSquares;
}

function getSquaresFromTree(inputParsed: string[], line_index: number, column_index: number, rotated_authorized: boolean): number {
    let squares: number = 0;

    let tree: ITree = {
        line: line_index,
        column: column_index
    };

    if (tree.line === inputParsed[0].length - 1 || tree.column === inputParsed.length - 1) {
        return 0;
    }

    //We take the lower one
    let maxSquareSize: number = (inputParsed.length - tree.column > inputParsed[0].length - tree.line) ? inputParsed.length - tree.column : inputParsed[0].length - tree.line;
    maxSquareSize--;// - 1 for the .length method

    // la taille est pas linéaire : on  aune maxSquareSizeX et maxSquareSizeY : on doit boucler sur chaque
    for (let i = 1; i <= maxSquareSize; i++) {
        let y = 0;
        for (let x = i; x > 0; x--) {
            if (y > 0 && ! rotated_authorized) {
                break;
            }

            //2,0 avec tree l:0 c:0
            // first corner -> l+second; c+first : l:0 c:4
            // second corner : l+first+second; c+first+second l:2 c:4
            // third corner : l+first; c-second: c-first: l:2 c:2
            //1,1 avec tree l:0 c:2
            // first corner -> l+second; c+first : l:1 c:3
            // second corner : l+first+second; c+first-second l:2 c:2
            // third corner : l+first; c-second: l:1 c:1
            // first corner
            if (tree.column + x - y < 0 || tree.column + x - y >= inputParsed[0].length || tree.column + x >= inputParsed[0].length || tree.column - y < 0 || tree.line + y >= inputParsed.length || tree.line + y + x >= inputParsed.length || tree.line + x >= inputParsed.length
            ) {
                y++;
                continue;//out of bounds
            }


            if (inputParsed[tree.line + y][tree.column + x] === "#"
                && inputParsed[tree.line + x + y][tree.column + x - y] === "#"
                && inputParsed[tree.line + x][tree.column - y] === "#") {
                squares++;
            }

            y++;
        }
    }

    return squares;
}