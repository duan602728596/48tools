export default function(): Worker {
  return new Worker(new URL('./Pocket48M3u8Download.worker.ts', import.meta.url));
}