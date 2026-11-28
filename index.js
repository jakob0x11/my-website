import { registerInfoSection } from "./components/info-section/info-section.js";
import { registerBlankLinkComponent } from "./components/links/blank-link.js";
import { registerTimelineSection } from "./components/timeline/timeline-section.js";

const app = () => {
  registerInfoSection();
  registerTimelineSection();
  registerBlankLinkComponent();
};

document.addEventListener("DOMContentLoaded", app);
