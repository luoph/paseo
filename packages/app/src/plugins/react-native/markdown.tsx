import { useMemo } from "react";
import type { MarkdownProps } from "@getpaseo/plugin/client/ui";
import { MermaidColorsContext } from "@/components/markdown/fence/mermaid";
import { mergeMermaidOptions } from "@/components/markdown/fence/mermaid/options";
import { MarkdownRenderer } from "@/components/markdown/renderer";
import { useHostRuntimeClient } from "@/runtime/host-runtime";
import { usePluginInstallationServerId } from "../installation-provider";

export function Markdown({ children, math, mermaid, mermaidColors }: MarkdownProps) {
  const serverId = usePluginInstallationServerId();
  const runtimeClient = useHostRuntimeClient(serverId ?? "");
  const options = useMemo(
    () => mergeMermaidOptions(mermaidColors, mermaid),
    [mermaid, mermaidColors],
  );
  if (!children) return null;

  const client = runtimeClient?.readFile ? runtimeClient : null;
  return (
    <MermaidColorsContext.Provider value={options}>
      <MarkdownRenderer text={children} math={math} {...(serverId ? { serverId, client } : {})} />
    </MermaidColorsContext.Provider>
  );
}
