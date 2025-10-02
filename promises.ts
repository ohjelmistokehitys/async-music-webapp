
async function main() {
    console.log("Starting!");

    const p1 = asyncMessage("#1  A: Knock knock");
    const p2 = asyncMessage("#2  B: Who's there?");
    const p3 = asyncMessage("#3  A: Asynchronous code");
    const p4 = asyncMessage("#4  B: Asynchronous code who?");
    const p5 = asyncMessage("#5  A: See? You can predict the order!");
    const p6 = asyncMessage("#6  B: Oh, I get it!");
    const p7 = asyncMessage("#7  A: Yes!");
    const p8 = asyncMessage("#8  B: Haha!");

    const all = await Promise.all([p1, p2, p3, p4, p5, p6, p7, p8]);

    all.forEach(message => console.log(message));
    console.log("Done!");
}

function asyncMessage(message: string): Promise<string> {
    return new Promise(function (resolve) {
        const randomDelay = Math.floor(Math.random() * 1000);
        setTimeout(() => {
            resolve(message);
        }, randomDelay);
    });
}

main();

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise
