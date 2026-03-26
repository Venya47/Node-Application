// simulate async I/O
function readFile(file) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`Read ${file}`);
            resolve(`${file} content`);
        }, 1000);
        console.log("i am from read");
    });
}

// simulate async processing
function processData(data) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`Processed ${data}`);
            resolve(`${data} processed`);
        }, 500);
        console.log("i am from process");
    });
}

// simulate async save
function saveData(data) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`Saved ${data}`);
            resolve(`Saved ${data}`);
        }, 700);
        console.log('i am from save');
    });
}

// main async function
async function run() {
    console.log("Start run");

    const file1 = await readFile("file1.txt");
    const file2 = await readFile("file2.txt");

    const processed1 = await processData(file1);
    const processed2 = await processData(file2);

    const saved1 = await saveData(processed1);
    const saved2 = await saveData(processed2);

    console.log("All done");
}

console.log("Before run");
run();
console.log("After run");