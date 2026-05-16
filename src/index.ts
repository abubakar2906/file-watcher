import { startWatcher } from "./watcher"

const targetFolder = process.argv[2] || "./"

startWatcher(targetFolder);