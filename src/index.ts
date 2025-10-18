import colors from "colors";
import server from "./server";
const PORT = process.env.PORT;

server.listen(PORT, () => {
  console.log(
    colors.bgBlue.italic("Server working on Port:"),
    colors.bgWhite.blue.bold.italic(PORT)
  );
});
