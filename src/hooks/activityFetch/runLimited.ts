/** Shared queue state: how many tasks run now and which are waiting. */
const state = { active: 0, queue: [] as Array<() => void> };

/** Most requests allowed in flight at once across the page. */
const MAX_CONCURRENT = 4;

/**
 * Runs an async task, but never more than four at a time across the whole page, so a list of packages does not fire a request per row at once.
 *
 * @param task - Starts the request and returns its promise
 * @returns The task's result
 */
export const runLimited = <T>(task: () => Promise<T>): Promise<T> =>
  new Promise<T>((resolve, reject) => {
    /** Starts the task and, when it settles, lets the next waiting task go. */
    const start = () => {
      state.active += 1;
      task()
        .then(resolve, reject)
        .finally(() => {
          state.active -= 1;
          state.queue.shift()?.();
        });
    };
    if (state.active < MAX_CONCURRENT) start();
    else state.queue.push(start);
  });
