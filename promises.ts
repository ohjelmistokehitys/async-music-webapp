
function main() {
    console.log("Starting!");

    asyncLogger("#1  A: Knock knock")
    asyncLogger("#2  B: Who's there?");
    asyncLogger("#3  A: Asynchronous code");
    asyncLogger("#4  B: Asynchronous code who?");
    asyncLogger("#5  A: See? You can't predict the order!");
    asyncLogger("#6  B: Oh, I get it!");
    asyncLogger("#7  A: Yes!");
    asyncLogger("#8  B: Haha!");

    console.log("Done!");
}

function asyncLogger(message: string) {
    const randomDelay = Math.floor(Math.random() * 100);

    setTimeout(() => {
        console.log(message);
    }, randomDelay);
}

main();

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise
