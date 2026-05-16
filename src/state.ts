import fs from "fs"
import path from "path"

export function getFilesState(folder: string) {
  const state = new Map<string, number>()

  function walk(currentFolder: string) {
    const entries = fs.readdirSync(currentFolder)

    for (const entry of entries) {
      const fullPath = path.join(currentFolder, entry)

      const stats = fs.statSync(fullPath)

      if (stats.isDirectory()) {
        walk(fullPath)
      } else {
        state.set(fullPath, stats.mtimeMs)
      }
    }
  }

  walk(folder)

  return state
}