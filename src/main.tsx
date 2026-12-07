import { render } from "preact";
import { App } from "./App";
import "./style.css";
import "./lab-bench.css";
const study = import.meta.env.DEV ? new URLSearchParams(location.search).get("seedStudy") : null;
if (study === "groups" || study === "filter") {
  import("./SeedPickerStudy").then(({SeedPickerStudy}) => render(<SeedPickerStudy layout={study}/>, document.getElementById("app")!));
} else if (import.meta.env.DEV && ["cross2", "debrief", "honors", "rf", "transitions", "collection", "custom"].includes(new URLSearchParams(location.search).get("checkpointStudy") ?? "") &&
  /^checkpoint-[a-z0-9-]+$/i.test(new URLSearchParams(location.search).get("trial") ?? "")) {
  import("./Cross2Study").then(({Cross2Study, DebriefStudy, HonorsStudy, RFStudy, TransitionStudy, CollectionStudy, CustomStudy}) => {
    const checkpoint = new URLSearchParams(location.search).get("checkpointStudy");
    render(checkpoint === "custom" ? <CustomStudy /> : checkpoint === "collection" ? <CollectionStudy /> : checkpoint === "transitions" ? <TransitionStudy /> : checkpoint === "rf" ? <RFStudy /> : checkpoint === "honors" ? <HonorsStudy /> : checkpoint === "debrief" ? <DebriefStudy /> : <Cross2Study />, document.getElementById("app")!);
  });
} else render(<App />, document.getElementById("app")!);
