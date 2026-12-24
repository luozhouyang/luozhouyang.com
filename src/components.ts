/**
 * MDX globals registry — components available inside MDX without `import`.
 * Wired via `<Content components={components} />` in `[...slug].astro`.
 * Add new components here as you build (or install) them.
 */

import { Aside } from "./components/ui/aside";
import { Card } from "./components/ui/card";
import { CardGrid } from "./components/ui/card-grid";
import { PackageManagers } from "./components/ui/package-managers";
import { Step, Steps } from "./components/ui/steps";
import { Tabs, TabItem } from "./components/ui/tabs";

import LarklineLogo from "./components/LarklineLogo.astro";
import PluginArchitecture from "./components/diagrams/PluginArchitecture.astro";
import PluginAsyncSequence from "./components/diagrams/PluginAsyncSequence.astro";
import PluginInvocationSequence from "./components/diagrams/PluginInvocationSequence.astro";
import PluginLifecycle from "./components/diagrams/PluginLifecycle.astro";
import SsrDeploySequence from "./components/diagrams/SsrDeploySequence.astro";
import SsrRequestFlow from "./components/diagrams/SsrRequestFlow.astro";
import SsrRequestSequence from "./components/diagrams/SsrRequestSequence.astro";
import SsrTopology from "./components/diagrams/SsrTopology.astro";
import SystemRequestSequence from "./components/diagrams/SystemRequestSequence.astro";
import SystemTopology from "./components/diagrams/SystemTopology.astro";

export const components = {
  Aside,
  Card,
  CardGrid,
  PluginArchitecture,
  PluginAsyncSequence,
  PluginInvocationSequence,
  PluginLifecycle,
  SsrDeploySequence,
  SsrRequestFlow,
  SsrRequestSequence,
  SsrTopology,
  SystemRequestSequence,
  SystemTopology,
  LarklineLogo,
  PackageManagers,
  Step,
  Steps,
  TabItem,
  Tabs,
};
