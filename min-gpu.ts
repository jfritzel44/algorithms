/*
    This calculates the minimum number of GPUs required to run all tasks without overlap.
    It's a brute force solution on purpose. 
*/

const startTimes = [1, 3, 3, 6];
const endTimes = [3, 6, 6, 8];

interface Task {
    endTime: number;
}

function getMinGPU(startTimes: number[], endTimes: number[]): number {
    if (startTimes.length === 0 || endTimes.length === 0) {
        return 0;
    }

    const prevTasks: Task[] = [];

    let maxGPU = 0;
    for (let i = 0; i < startTimes.length; i++) { 
        let currGPU = 1;       
        for (const task of prevTasks) {
            if (startTimes[i] <= task.endTime)
                currGPU += 1;
           
        }

        prevTasks.push({
            endTime: endTimes[i]
        })

        maxGPU = Math.max(maxGPU, currGPU);
    }

    return maxGPU;
}

const answer = getMinGPU(startTimes, endTimes);