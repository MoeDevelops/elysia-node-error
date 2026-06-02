import { defineConfig } from "rolldown"


export default defineConfig({
  input: "index.ts",
  output: {
    file: "build/rolldown.js",
    codeSplitting: false
  }
})