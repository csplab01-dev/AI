const { CSVLoader } = require('@langchain/community/document_loaders/fs/csv');
const path = require('path');

async function test() {
    const csvPath = path.join(process.cwd(), 'sample', 'review.csv');
    const loader = new CSVLoader(csvPath, {
        column: 'content',
    });
    const docs = await loader.load();
    console.log('Total docs:', docs.length);
    if (docs.length > 0) {
        console.log('First doc metadata:', docs[0].metadata);
        console.log('First doc content prefix:', docs[0].pageContent.substring(0, 50));
    }
}

test();
