import { render } from "preact";
import { App } from "./App";
import "./style.css";
const study = import.meta.env.DEV ? new URLSearchParams(location.search).get("seedStudy") : null;
if (study === "groups" || study === "filter") {
  import("./SeedPickerStudy").then(({SeedPickerStudy}) => render(<SeedPickerStudy layout={study}/>, document.getElementById("app")!));
} else if (import.meta.env.DEV && ["cross2", "debrief"].includes(new URLSearchParams(location.search).get("checkpointStudy") ?? "") &&
  /^checkpoint-[a-z0-9-]+$/i.test(new URLSearchParams(location.search).get("trial") ?? "")) {
  import("./Cross2Study").then(({Cross2Study, DebriefStudy}) => render(new URLSearchParams(location.search).get("checkpointStudy") === "debrief" ? <DebriefStudy /> : <Cross2Study />, document.getElementById("app")!));
} else render(<App />, document.getElementById("app")!);
