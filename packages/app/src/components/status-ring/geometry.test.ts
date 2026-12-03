import { readFileSync } from "node:fs";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import {
  STATUS_INDICATOR_DOT_SIZE,
  STATUS_INDICATOR_FILLED_DOT_SIZE,
} from "@/utils/status-indicator-geometry";
import { rotatorStyles, styles } from "./frame";
import {
  STATUS_RING_FRAME_SIZE,
  STATUS_RING_GAP,
  STATUS_RING_HALO_INSET,
  STATUS_RING_PERIOD_MS,
  STATUS_RING_SIZE,
  STATUS_RING_STEPS,
  STATUS_RING_STROKE,
  getStatusRingOffset,
} from "./geometry";

describe("status ring geometry and native indicator", () => {
  it("sizes the ring and knockout frame outward from the filled status dot", () => {
    expect(STATUS_RING_SIZE).toBe(
      STATUS_INDICATOR_FILLED_DOT_SIZE + (STATUS_RING_GAP + STATUS_RING_STROKE) * 2,
    );
    expect(STATUS_RING_FRAME_SIZE).toBe(STATUS_RING_SIZE + STATUS_RING_HALO_INSET * 2);
    expect(rotatorStyles.rotator).toEqual({
      position: "absolute",
      width: STATUS_RING_SIZE,
      height: STATUS_RING_SIZE,
    });
    expect(styles.frame.width).toBe(STATUS_RING_FRAME_SIZE);
    expect(styles.frame.height).toBe(STATUS_RING_FRAME_SIZE);
    expect(getStatusRingOffset(-2, STATUS_INDICATOR_DOT_SIZE)).toBe(-5);
    expect(STATUS_RING_PERIOD_MS).toBe(900);
    expect(STATUS_RING_STEPS).toBe(27);
  });

  it("keeps the native status ring off Reanimated so it cannot starve resize commits", () => {
    const source = ts.createSourceFile(
      "index.tsx",
      readFileSync(new URL("./index.tsx", import.meta.url), "utf8"),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );
    const imports: string[] = [];
    source.forEachChild((node) => {
      if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
        imports.push(node.moduleSpecifier.text);
      }
    });

    expect(imports).not.toContain("react-native-reanimated");
  });
});
