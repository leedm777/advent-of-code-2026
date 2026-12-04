import { parentPort, Worker } from "node:worker_threads";
import crypto from "node:crypto";

if (parentPort) {
  // child worker
  const port = parentPort;
  port.on("message", (data) => {
    const hash = crypto.createHash("md5").update(data).digest("hex");
    port.postMessage(hash);
  });
}

const workers: Worker[] = [];

export function md5Async(data: string): Promise<string> {
  if (workers.length === 0) {
    workers.push(new Worker(new URL(import.meta.url)));
  }
  const w = workers.pop();
  if (!w) {
    throw new Error("CANNOT HAPPEN"); // TODO: impossible; can we avoid this?
  }
  return new Promise((resolve, reject) => {
    const errorListener = (err: Error) => {
      reject(err);
    };

    const exitListener = (code: number) => {
      reject(new Error(`Worker exited with code: ${code}`));
    };

    w.once("error", errorListener);
    w.once("exit", exitListener);

    w.once("message", (hash: string) => {
      w.removeListener("error", errorListener);
      w.removeListener("exit", exitListener);
      resolve(hash);
      workers.push(w);
    });

    w.postMessage(data);
  });
}
