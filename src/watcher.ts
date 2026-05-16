import fs from "fs"
import path from "path"

import { getFilesState } from "./state"
import { logEvent } from "./logger"

export function startWatcher(folder: string) {
  let previousState = getFilesState(folder)

  let timeout: NodeJS.Timeout

  fs.watch(folder, { recursive: true }, () => {
    clearTimeout(timeout)

    timeout = setTimeout(() => {
      const currentState = getFilesState(folder)

      for (const [file, modifiedTime] of currentState) {
        const relativePath = path.relative(folder, file)

        if (!previousState.has(file)) {
          logEvent("CREATED", relativePath)
        } else {
          const oldModifiedTime = previousState.get(file)

          if (oldModifiedTime !== modifiedTime) {
            logEvent("MODIFIED", relativePath)
          }
        }
      }

      for (const file of previousState.keys()) {
        const relativePath = path.relative(folder, file)

        if (!currentState.has(file)) {
          logEvent("DELETED", relativePath)
        }
      }

      previousState = currentState
    }, 100)
  })

  console.log(`Watching folder: ${folder}`)
}