declare module "dagre" {
  export const graphlib: {
    Graph: new () => {
      setDefaultEdgeLabel: (fn: () => any) => void;
      setGraph: (graph: Record<string, any>) => void;
      setNode: (id: string, dimensions: { width: number; height: number }) => void;
      setEdge: (source: string, target: string) => void;
      node: (id: string) => { x?: number; y?: number };
    };
  };

  export function layout(graph: InstanceType<typeof graphlib.Graph>): void;
}
