import { useOutletContext } from 'react-router'

import Node from '~/components/Node'
import flows from '~/data/flows'
import type { FlowStep } from '~/data/flows'
import nodes from '~/data/nodes'
import type { LayoutContext } from '~/layouts/Layout'

import styles from '~/styles/FlowsPage.module.css'

interface FlowBranchProps extends Pick<LayoutContext, 'selectedNode' | 'selectNode'> {
    steps: FlowStep[]
}

const nodesById = Object.fromEntries(nodes.map((node) => [node.id, node]))

function FlowBranch({ steps, selectedNode, selectNode }: FlowBranchProps) {
    return (
        <div className={styles.children}>
            {steps.map((step, index) => (
                <div key={index} className={styles.step}>
                    <div className={styles.row}>
                        {step.node !== undefined ? (
                            <Node
                                node={nodesById[step.node]}
                                selected={selectedNode?.id === step.node}
                                onClick={() => selectNode(nodesById[step.node!])}
                                compact
                            />
                        ) : (
                            <span className={`${styles.label} font-medium`}>{step.label}</span>
                        )}
                    </div>
                    {step.children && step.children.length > 0 && (
                        <FlowBranch
                            steps={step.children}
                            selectedNode={selectedNode}
                            selectNode={selectNode}
                        />
                    )}
                </div>
            ))}
        </div>
    )
}

export default function FlowsPage() {
    const { selectedNode, selectedFlow, selectNode, selectFlow } =
        useOutletContext<LayoutContext>()

    return (
        <div className="h-full overflow-auto p-4">
            <div className="flex flex-wrap justify-center gap-8">
                {flows
                    .filter((flow) =>
                        selectedFlow
                            ? flow.id === selectedFlow.id
                            : !selectedNode || flow.nodeIds.includes(selectedNode.id),
                    )
                    .map((flow) => (
                        <div key={flow.id} className={styles.flow}>
                            <h2>
                                <button
                                    type="button"
                                    onClick={() => selectFlow(flow)}
                                    className={`w-full cursor-pointer rounded-lg border-2
                                        bg-stone-200 py-2 px-4 text-left font-semibold
                                        ${
                                            selectedFlow?.id === flow.id
                                                ? `relative z-10 border-blue-600
                                                    ring-1 ring-blue-600`
                                                : 'border-stone-400'
                                        }`}
                                >
                                    {flow.name}
                                </button>
                            </h2>
                            <FlowBranch
                                steps={flow.steps}
                                selectedNode={selectedNode}
                                selectNode={selectNode}
                            />
                        </div>
                    ))}
            </div>
        </div>
    )
}
