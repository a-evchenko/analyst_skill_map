import { useMemo } from "react";

import ReactFlow, {
  Controls,
} from "reactflow";

import type { Node, Edge } from "reactflow";

import "reactflow/dist/style.css";

import { skills } from "../data/skills";

import dagre from "@dagrejs/dagre";

import type { SkillLevel } from "../types/skills";

interface SkillGraphProps {
  levelFilter: SkillLevel | "all";
}

export default function SkillGraph({
  levelFilter,
 }: SkillGraphProps) {

  const filteredSkills = skills.filter((skill) => {
     if (levelFilter === "all") {
       return true;
     }

     return skill.levels.includes(levelFilter);
   });  

  const nodes: Node[] = useMemo(() => {
    const dagreGraph = new dagre.graphlib.Graph();

    dagreGraph.setDefaultEdgeLabel(() => ({}));

    dagreGraph.setGraph({
        rankdir: "TB",
        nodesep: 80,
        ranksep: 120,
    });


    skills.forEach((skill) => {
        dagreGraph.setNode(skill.id, {
        width: 180,
        height: 50,
        });
    });


    skills.forEach((skill) => {
        if (skill.parentId) {
        dagreGraph.setEdge(
            skill.parentId,
            skill.id
        );
        }
    });


    dagre.layout(dagreGraph);


    return filteredSkills.map((skill) => {
        const nodeWithPosition = dagreGraph.node(skill.id);

        return {
        id: skill.id,
        position: {
            x: nodeWithPosition.x - 90,
            y: nodeWithPosition.y - 25,
        },
        data: {
         label: skill.name,
        },
        style: {
         background: "transparent",
         color: "#aeb8c5",
         border: "1px solid #0b4d99",
         borderRadius: "6px",
         padding: "12px 20px",
         fontFamily: '"Courier New", monospace',
         fontSize: "14px",
        },
        };
    });

  }, [filteredSkills]);

  const edges: Edge[] = useMemo(() => {
    return filteredSkills
        .filter((skill) => skill.parentId)
        .map((skill) => ({
        id: `${skill.parentId}-${skill.id}`,
        source: skill.parentId!,
        target: skill.id,
        }));
    }, []);


  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <ReactFlow
            nodes={nodes}
            edges={edges}
            fitView
            defaultEdgeOptions={{
                style: {
                stroke: "#0b4d99",
                strokeWidth: 1,
                },
            }}
        >
        <Controls />
      </ReactFlow>
    </div>
  );
}