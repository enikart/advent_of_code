import {EOrderType, ICountId} from "../interfaces/interfaces";

function reorderIds(maxIds: ICountId[], count: number, id: number, orderType: EOrderType): ICountId[] {
    let newMaxIds: ICountId[] = [];
    let keyChange: number = -1;

    for (let j = 0; j < maxIds.length; j++) {
        if (orderType === EOrderType.MAX) {
            if (maxIds[j].count < count) {
                keyChange = j;
                break;
            }
        } else {
            if (maxIds[j].count > count) {
                keyChange = j;
                break;
            }
        }
    }

    if (keyChange >= 0 && keyChange < maxIds.length) {
        let next: ICountId = maxIds[0];
        let length: number = maxIds.length;
        for (let i = 0; i < length; i++) {
            if (i < keyChange) {
                newMaxIds.push(maxIds[i]);
            } else {
                if (i === keyChange) {
                    newMaxIds.push({count:count, id:id});
                } else {
                    newMaxIds.push(next);
                }
                next = maxIds[i];
            }
        }
    } else {
        newMaxIds = maxIds;
        if (keyChange === -1 && maxIds.length < 3) {
            newMaxIds.push({count:count, id:id});
        }
    }

    return newMaxIds;
}

export function reorderMaxIds(maxIds: ICountId[], count: number, id: number): ICountId[] {
    return reorderIds(maxIds, count, id, EOrderType.MAX);
}

export function reorderMinIds(maxIds: ICountId[], count: number, id: number): ICountId[] {
    return reorderIds(maxIds, count, id, EOrderType.MIN);
}