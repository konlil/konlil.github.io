import { spawn } from "node:child_process";

const input = process.argv.slice(2);
const forwarded = [];

for (let index = 0; index < input.length; index += 1) {
  const argument = input[index];

  if (argument === "--host") {
    forwarded.push("--bind", input[index + 1] || "0.0.0.0");
    index += 1;
  } else if (argument.startsWith("--host=")) {
    forwarded.push("--bind", argument.slice("--host=".length));
  } else {
    forwarded.push(argument);
  }
}

const server = spawn(
  "hugo",
  ["server", "--buildDrafts", "--buildFuture", "--disableFastRender", ...forwarded],
  { stdio: "inherit" },
);

server.on("error", (error) => {
  console.error(`Unable to start Hugo: ${error.message}`);
  process.exitCode = 1;
});

server.on("exit", (code) => {
  process.exitCode = code ?? 0;
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => server.kill(signal));
}
