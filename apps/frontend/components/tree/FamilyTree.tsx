"use client";
import "reactflow/dist/style.css";

import { useCallback, useMemo } from "react";
import ReactFlow, { Background, Controls, Edge, MarkerType, Node, NodeMouseHandler } from "reactflow";
import dagre from "dagre";

import type { PersonSummary } from "@/lib/api";

const layoutDirection = "LR";

function getLayoutedElements(persons: PersonSummary[], rootId: string) {
  const nodes: Node[] = [];
  const edges: Edge[] = [];

  const nodesById = new Map(persons.map((person) => [person.id, person]));

  const visible = new Set([rootId]);
  persons.forEach((person) => {
    if (!person.fatherId) return;
    visible.add(person.id);
  });

  for (const person of persons) {
    nodes.push({
      id: person.id,
      data: {
        label: (
          <div>
            <strong className="block text-sm">{`${person.firstName} ${person.lastName}`}</strong>
            <span className="text-xs text-slate-400">
              {person.birthYear} • {person.sex === "M" ? "сын" : "дочь"}
            </span>
          </div>
        )
      },
      position: { x: 0, y: 0 },
      style: {
        border: "1px solid rgba(179, 156, 217, 0.4)",
        borderRadius: 12,
        padding: "12px",
        width: 160,
        background: "rgba(15, 23, 42, 0.8)"
      }
    });
  }

  for (const person of persons) {
    if (person.fatherId) {
      if (nodesById.has(person.fatherId)) {
        edges.push({
          id: `${person.fatherId}-${person.id}`,
          source: person.fatherId,
          target: person.id,
          markerEnd: {
            type: MarkerType.Arrow,
            width: 12,
            height: 12,
            color: "#f7b500"
          }
        });
      }
    }
  }

  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));
  dagreGraph.setGraph({ rankdir: layoutDirection });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: 180, height: 70 });
  });
  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    return {
      ...node,
      position: {
        x: (nodeWithPosition.x ?? 0) - 90,
        y: (nodeWithPosition.y ?? 0) - 35
      }
    };
  });

  return { nodes: layoutedNodes, edges };
}

type TreeProps = {
  persons: PersonSummary[];
  rootId: string;
  onSelect?: (person: PersonSummary) => void;
};

export function FamilyTree({ persons, rootId, onSelect }: TreeProps) {
  if (!persons.length) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-slate-500">
        загружаем ветку...
      </div>
    );
  }

  const { nodes, edges } = useMemo(() => getLayoutedElements(persons, rootId), [persons, rootId]);

  const handleNodeClick: NodeMouseHandler = useCallback(
    (_, node) => {
      const person = persons.find((p) => p.id === node.id);
      if (person && onSelect) {
        onSelect(person);
      }
    },
    [onSelect, persons]
  );

  return (
    <div className="h-[600px] rounded-2xl border border-slate-800/70 bg-slate-900/70 p-4">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodeClick={handleNodeClick}
        fitView
        attributionPosition="top-right"
        style={{ background: "#020617" }}
      >
        <Controls showInteractive={false} />
        <Background gap={16} size={1.5} />
      </ReactFlow>
    </div>
  );
}
