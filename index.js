

const {app, mongodbConnected} = require("./app");
const PORT = 3001;

app.listen(PORT, () => {
    console.log("Server is running on port 3000");
    mongodbConnected()
});

