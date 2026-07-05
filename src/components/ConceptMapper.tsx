import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { useApp } from '../context/AppContext';
import { HelpCircle, Network, Info, Eye, Sparkles } from 'lucide-react';

interface ConceptNode extends d3.SimulationNodeDatum {
  id: string;
  label: string;
  group: string;
  details: string;
  clinicalSignificance: string;
  boardHotTopics: string[];
}

interface ConceptLink extends d3.SimulationLinkDatum<ConceptNode> {
  source: string | ConceptNode;
  target: string | ConceptNode;
  relation: string;
}

const conceptsData: { nodes: ConceptNode[]; links: ConceptLink[] } = {
  nodes: [
    {
      id: 'hematology',
      label: 'Hematology',
      group: 'Hematology',
      details: 'The medical science focusing on blood, blood-forming organs, and blood disorders.',
      clinicalSignificance: 'Formulates basic blood count indicators (CBC) to screen for infection, leukemia, and coagulopathy.',
      boardHotTopics: ['Hemopoiesis stages', 'Manual Neubauer chamber calculations', 'Wintrobe vs Westergren ESR']
    },
    {
      id: 'anemia',
      label: 'Anemia Evaluation',
      group: 'Hematology',
      details: 'A critical medical condition characterized by a deficit in red blood cells or hemoglobin concentrations.',
      clinicalSignificance: 'Classified morphologically into Microcytic, Normocytic, or Macrocytic classes using red cell parameters.',
      boardHotTopics: ['Iron deficiency anemia smears', 'Megaloblastic anemia hypersegmented neutrophils', 'Sickle cell HbS electrophoresis']
    },
    {
      id: 'wbc_diff',
      label: 'WBC Differential',
      group: 'Hematology',
      details: 'Quantitative assessment of the percentages of distinct leucocyte types in peripheral smears.',
      clinicalSignificance: 'Neutrophilia indicates bacterial infection; Eosinophilia alerts to parasite invasions or allergic responses.',
      boardHotTopics: ['Leukemoid reaction vs CML', 'Romanowsky staining variables', 'Toxic granulations']
    },
    {
      id: 'hemoglobin',
      label: 'Hemoglobin (Hb)',
      group: 'Hematology',
      details: 'Oxygen-carrying metalloprotein conjugated inside red blood cell membranes.',
      clinicalSignificance: 'Measured routinely via Sahli’s acid hematin or Cyanmethemoglobin (HiCN) reference methods.',
      boardHotTopics: ['Cyanmethemoglobin spectrophotometry wavelength', 'Sahli’s diluting fluid 0.1 N HCl', 'Fetal Hemoglobin HbF resistance']
    },
    {
      id: 'rbc_indices',
      label: 'RBC Indices',
      group: 'Hematology',
      details: 'Derived calculations establishing average volume and hemoglobin loading of cells (MCV, MCH, MCHC).',
      clinicalSignificance: 'MCV measures size; MCH/MCHC establishes chromatin color/saturation density.',
      boardHotTopics: ['MCV, MCH, MCHC calculation formulas', 'Microcytic hypochromic parameters', 'Packed Cell Volume (PCV) centrifuge speed']
    },
    {
      id: 'biochemistry',
      label: 'Biochemistry',
      group: 'Biochemistry',
      details: 'Clinical chemical investigation of biomolecules, enzymes, and electrolytes in serum or plasma.',
      clinicalSignificance: 'Establishes metabolic activity, organ clearance thresholds, and endocrine profiles.',
      boardHotTopics: ['Enzymatic assay wavelengths', 'Beer-Lambert law applications', 'Quality control Levey-Jennings charts']
    },
    {
      id: 'lft',
      label: 'Liver Function Tests (LFT)',
      group: 'Biochemistry',
      details: 'A biochemical assay panel evaluating liver cell integrity, excretion kinetics, and protein synthesis.',
      clinicalSignificance: 'Evaluates SGOT, SGPT, Bilirubin fractions, and Alkaline Phosphatase to isolate jaundice causes.',
      boardHotTopics: ['Diazo reaction for Bilirubin fraction measurement', 'SGOT/SGPT normal limits', 'Alkaline Phosphatase bone vs liver source']
    },
    {
      id: 'rft',
      label: 'Renal Function Tests (RFT)',
      group: 'Biochemistry',
      details: 'Panel assessing kidney glomerular filtration rate and nitrogenous waste excretion capacities.',
      clinicalSignificance: 'Tracks blood urea, serum creatinine, and uric acid metrics to classify nephropathy phases.',
      boardHotTopics: ['Jaffe’s picric acid reaction for Creatinine', 'Urease Berthelot method', 'Uric acid phosphotungstate mechanism']
    },
    {
      id: 'lipid_profile',
      label: 'Lipid Profile',
      group: 'Biochemistry',
      details: 'Lipoprotein and cholesterol assays measuring cardiovascular atherogenic parameters.',
      clinicalSignificance: 'Monitors Total Cholesterol, HDL, LDL, and Triglycerides to manage coronary risks.',
      boardHotTopics: ['Friedewald formula for LDL calculation', 'Triglycerides enzymatic glycerol kinase assay', 'Pre-beta vs beta lipoproteins']
    },
    {
      id: 'glucose',
      label: 'Blood Glucose',
      group: 'Biochemistry',
      details: 'Serum carbohydrate monitoring representing active endocrine control of insulin and glucagon.',
      clinicalSignificance: 'Used to diagnose and screen for diabetes mellitus, gestational glucose, and acute hypoglycemic states.',
      boardHotTopics: ['GOD-POD colorimetric enzyme technique', 'Fluoride oxalate vial action', 'HbA1c chromatography targets']
    },
    {
      id: 'microbiology',
      label: 'Microbiology',
      group: 'Microbiology',
      details: 'The study and isolation of pathogens including bacteria, fungi, viruses, and human parasites.',
      clinicalSignificance: 'Guides antimicrobial therapy selections through culture growth profiles and stains.',
      boardHotTopics: ['Sterilization autoclave temperatures', 'Culture media classification', 'Inoculation loop sterilization']
    },
    {
      id: 'gram_stain',
      label: 'Gram Staining',
      group: 'Microbiology',
      details: 'Primary differential staining technique based on bacterial peptidoglycan wall density.',
      clinicalSignificance: 'Gram-positive bacteria retain crystal violet (purple); Gram-negatives stain pink with safranin counterstain.',
      boardHotTopics: ['Primary stain iodine complexing', 'Acetone alcohol decolorization speed', 'Peptidoglycan crosslink differences']
    },
    {
      id: 'culture_sens',
      label: 'Culture & Sensitivity (AST)',
      group: 'Microbiology',
      details: 'Agar plate inoculations testing bacterial susceptibility profiles to chemical antibiotics.',
      clinicalSignificance: 'Evaluates Zones of Inhibition to classify antibiotics as Sensitive, Intermediate, or Resistant.',
      boardHotTopics: ['Mueller-Hinton agar specifications', 'Kirby-Bauer disc diffusion rules', 'MacFarland standards 0.5 turbidity']
    },
    {
      id: 'parasitology',
      label: 'Parasitology',
      group: 'Microbiology',
      details: 'Identification of protozoans and helminths infecting biological organs.',
      clinicalSignificance: 'Wet mount stool inspections identify trophozoites, cysts, ova, or larva segments.',
      boardHotTopics: ['Entamoeba histolytica 4-nucleated cysts', 'Plasmodium malaria smear ring forms', 'LD bodies in Leishmaniasis']
    },
    {
      id: 'blood_banking',
      label: 'Blood Banking',
      group: 'Blood Banking',
      details: 'Immunohematological processing ensuring safe storage, testing, and compatibility of blood products.',
      clinicalSignificance: 'Prevents acute intravascular hemolytic transfusion reactions by mapping antigen match compatibility.',
      boardHotTopics: ['Blood bag anticoagulant CPDA-1 shelf-life', 'Apheresis protocols', 'Major vs Minor crossmatching types']
    },
    {
      id: 'abo_grouping',
      label: 'ABO & Rh Grouping',
      group: 'Blood Banking',
      details: 'Antigen typing of erythrocyte membranes using forward cell and reverse serum agglutination assays.',
      clinicalSignificance: 'Identifies major blood groups (A, B, AB, O) and Rh Factor (D Antigen) compatibility.',
      boardHotTopics: ['Forward vs Reverse grouping controls', 'Du variants in weak D antigens', 'Bombay Blood Group H antigen lack']
    },
    {
      id: 'crossmatch',
      label: 'Crossmatching',
      group: 'Blood Banking',
      details: 'Direct compatibility validation matching recipient serum against donor red cells before release.',
      clinicalSignificance: 'Final safety step confirming absence of pre-formed immune antibodies.',
      boardHotTopics: ['Immediate spin phase', 'AHG Coombs phase crossmatch', 'LISS and albumin enhancement reagents']
    },
    {
      id: 'coombs_test',
      label: 'Coombs Test',
      group: 'Blood Banking',
      details: 'Antiglobulin validation used to detect incomplete antibodies coating red blood cells.',
      clinicalSignificance: 'Direct test assesses hemolytic disease of newborn; Indirect test screens maternal serum antibody titers.',
      boardHotTopics: ['Antihuman Globulin (AHG) preparation', 'Autoimmune hemolytic anemia (AIHA)', 'False negatives in Coombs washing errors']
    },
    {
      id: 'histopathology',
      label: 'Histopathology',
      group: 'Histopathology',
      details: 'The study of diseased tissue sections using specialized staining and light microscopy.',
      clinicalSignificance: 'Diagnoses cancerous tumors, dysplasias, and structural cellular degenerative pathologies.',
      boardHotTopics: ['Formalin fixative concentration 10%', 'Decalcification agents', 'Frozen section rapid biopsy processing']
    },
    {
      id: 'tissue_proc',
      label: 'Tissue Processing',
      group: 'Histopathology',
      details: 'Multi-step tissue preparation dehydration, clearing, infiltration, and paraffin wax embedding.',
      clinicalSignificance: 'Converts fragile biopsies into solid blocks for uniform microscopic ribbon micrometer sectioning.',
      boardHotTopics: ['Dehydration graded alcohol series', 'Clearing xylene hazards', 'Microtome blade angle adjustments']
    },
    {
      id: 'he_staining',
      label: 'H&E Staining',
      group: 'Histopathology',
      details: 'Differential coloring method using Hematoxylin (basic) and Eosin (acidic) staining dye sets.',
      clinicalSignificance: 'Hematoxylin colors nuclei blue/violet; Eosin stains cytoplasm, collagen, and connective tissues red/pink.',
      boardHotTopics: ['Regressive vs Progressive staining', 'Acid alcohol differentiation steps', 'DPX mounting media refractive index']
    }
  ],
  links: [
    { source: 'hematology', target: 'anemia', relation: 'diagnoses' },
    { source: 'hematology', target: 'wbc_diff', relation: 'analyzes' },
    { source: 'hematology', target: 'hemoglobin', relation: 'measures' },
    { source: 'hematology', target: 'rbc_indices', relation: 'calculates' },
    { source: 'anemia', target: 'rbc_indices', relation: 'guided by' },
    { source: 'anemia', target: 'hemoglobin', relation: 'triggered by low' },
    { source: 'biochemistry', target: 'lft', relation: 'profiles' },
    { source: 'biochemistry', target: 'rft', relation: 'profiles' },
    { source: 'biochemistry', target: 'lipid_profile', relation: 'screens' },
    { source: 'biochemistry', target: 'glucose', relation: 'monitors' },
    { source: 'microbiology', target: 'gram_stain', relation: 'classifies' },
    { source: 'microbiology', target: 'culture_sens', relation: 'grows' },
    { source: 'microbiology', target: 'parasitology', relation: 'encompasses' },
    { source: 'blood_banking', target: 'abo_grouping', relation: 'tests' },
    { source: 'blood_banking', target: 'crossmatch', relation: 'validates' },
    { source: 'blood_banking', target: 'coombs_test', relation: 'assays' },
    { source: 'abo_grouping', target: 'crossmatch', relation: 'determines' },
    { source: 'histopathology', target: 'tissue_proc', relation: 'requires' },
    { source: 'histopathology', target: 'he_staining', relation: 'visualizes' },
    { source: 'tissue_proc', target: 'he_staining', relation: 'prepares for' }
  ]
};

export const ConceptMapper: React.FC = () => {
  const { isDarkMode, addXp, triggerNotification } = useApp();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedNode, setSelectedNode] = useState<ConceptNode | null>(conceptsData.nodes[0]);
  const [activeGroupFilter, setActiveGroupFilter] = useState<string>('All');

  // Group colors mapping
  const groupColors: Record<string, string> = {
    'Hematology': '#3b82f6', // blue
    'Biochemistry': '#10b981', // emerald
    'Microbiology': '#8b5cf6', // purple
    'Blood Banking': '#f43f5e', // rose
    'Histopathology': '#f59e0b' // amber
  };

  const groupsList = ['All', 'Hematology', 'Biochemistry', 'Microbiology', 'Blood Banking', 'Histopathology'];

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    // Clear previous elements
    d3.select(svgRef.current).selectAll('*').remove();

    // Get parent container dimensions
    const width = containerRef.current.clientWidth || 600;
    const height = 480;

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', [0, 0, width, height]);

    // Create a container group for zooming
    const zoomGroup = svg.append('g');

    // Zoom behavior
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.5, 3])
      .on('zoom', (event) => {
        zoomGroup.attr('transform', event.transform);
      });

    svg.call(zoom);

    // Filter nodes based on state
    const filteredNodes = activeGroupFilter === 'All'
      ? [...conceptsData.nodes]
      : conceptsData.nodes.filter(n => n.group === activeGroupFilter);

    const filteredNodeIds = new Set(filteredNodes.map(n => n.id));

    const filteredLinks = conceptsData.links.filter(l => {
      const sourceId = typeof l.source === 'string' ? l.source : (l.source as ConceptNode).id;
      const targetId = typeof l.target === 'string' ? l.target : (l.target as ConceptNode).id;
      return filteredNodeIds.has(sourceId) && filteredNodeIds.has(targetId);
    }).map(l => ({ ...l })); // Clone link data for simulation safety

    // Marker for directional arrows on lines
    zoomGroup.append('defs').append('marker')
      .attr('id', 'arrow')
      .attr('viewBox', '0 -5 10 10')
      .attr('refX', 22) // Place slightly behind node boundary
      .attr('refY', 0)
      .attr('markerWidth', 5)
      .attr('markerHeight', 5)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M0,-5L10,0L0,5')
      .attr('fill', isDarkMode ? '#475569' : '#cbd5e1');

    // Simulation setup
    const simulation = d3.forceSimulation<ConceptNode>(filteredNodes)
      .force('link', d3.forceLink<ConceptNode, ConceptLink>(filteredLinks)
        .id(d => d.id)
        .distance(110)
      )
      .force('charge', d3.forceManyBody().strength(-200))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collide', d3.forceCollide().radius(32));

    // Render links (lines)
    const link = zoomGroup.append('g')
      .selectAll('line')
      .data(filteredLinks)
      .enter()
      .append('line')
      .attr('stroke', isDarkMode ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)')
      .attr('stroke-width', 2)
      .attr('marker-end', 'url(#arrow)');

    // Render link relationship labels
    const linkLabel = zoomGroup.append('g')
      .selectAll('text')
      .data(filteredLinks)
      .enter()
      .append('text')
      .attr('font-size', '8px')
      .attr('font-family', 'var(--font-mono)')
      .attr('font-weight', '500')
      .attr('fill', isDarkMode ? '#64748b' : '#94a3b8')
      .attr('text-anchor', 'middle')
      .text(d => d.relation);

    // Render node groups (circles)
    const node = zoomGroup.append('g')
      .selectAll('.node')
      .data(filteredNodes)
      .enter()
      .append('g')
      .attr('class', 'node')
      .style('cursor', 'pointer')
      .on('click', (event, d) => {
        setSelectedNode(d);
        addXp(5);
        triggerNotification('Concept Selected 🔍', `${d.label} study review active.`);
      })
      .call(d3.drag<SVGGElement, ConceptNode>()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended)
      );

    // Add node base circle
    node.append('circle')
      .attr('r', d => d.id === selectedNode?.id ? 16 : 12)
      .attr('fill', d => groupColors[d.group] || '#3b82f6')
      .attr('stroke', d => d.id === selectedNode?.id ? (isDarkMode ? '#ffffff' : '#0f172a') : 'none')
      .attr('stroke-width', d => d.id === selectedNode?.id ? 3 : 0)
      .attr('filter', d => d.id === selectedNode?.id ? 'drop-shadow(0 0 6px rgba(37,99,235,0.4))' : 'none')
      .attr('class', 'transition-all duration-200');

    // Add glowing visual layer for selected node
    node.filter(d => d.id === selectedNode?.id)
      .append('circle')
      .attr('r', 22)
      .attr('fill', 'none')
      .attr('stroke', d => groupColors[d.group])
      .attr('stroke-opacity', 0.4)
      .attr('stroke-width', 1.5)
      .attr('class', 'animate-pulse');

    // Node labels
    node.append('text')
      .attr('dy', 26)
      .attr('text-anchor', 'middle')
      .attr('font-size', '9.5px')
      .attr('font-weight', d => d.id === selectedNode?.id ? 'bold' : '600')
      .attr('font-family', 'var(--font-sans)')
      .attr('fill', isDarkMode ? '#e2e8f0' : '#334155')
      .text(d => d.label);

    // Simulation tick callback
    simulation.on('tick', () => {
      link
        .attr('x1', d => (d.source as ConceptNode).x || 0)
        .attr('y1', d => (d.source as ConceptNode).y || 0)
        .attr('x2', d => (d.target as ConceptNode).x || 0)
        .attr('y2', d => (d.target as ConceptNode).y || 0);

      linkLabel
        .attr('x', d => {
          const s = d.source as ConceptNode;
          const t = d.target as ConceptNode;
          return ((s.x || 0) + (t.x || 0)) / 2;
        })
        .attr('y', d => {
          const s = d.source as ConceptNode;
          const t = d.target as ConceptNode;
          return ((s.y || 0) + (t.y || 0)) / 2 - 4;
        });

      node.attr('transform', d => `translate(${d.x || 0},${d.y || 0})`);
    });

    // Drag helpers
    function dragstarted(event: d3.D3DragEvent<SVGGElement, ConceptNode, ConceptNode>, d: ConceptNode) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event: d3.D3DragEvent<SVGGElement, ConceptNode, ConceptNode>, d: ConceptNode) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event: d3.D3DragEvent<SVGGElement, ConceptNode, ConceptNode>, d: ConceptNode) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

    return () => {
      simulation.stop();
    };
  }, [isDarkMode, activeGroupFilter, selectedNode?.id]);

  return (
    <div className="space-y-6 max-w-5xl mx-auto printable-study-area">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <span className="px-2.5 py-1 bg-blue-500/10 text-blue-600 dark:text-sky-400 text-[10px] font-mono font-bold uppercase rounded-md tracking-wider flex items-center gap-1.5 w-max">
            <Network size={12} />
            D3 Core Concept Engine
          </span>
          <h2 className="font-display text-2xl font-bold text-slate-800 dark:text-white mt-1">
            DMLT Interactive Concept Mapper
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Click, drag, and explore relationships between key laboratory sciences to map your syllabus specifications.
          </p>
        </div>
      </div>

      {/* Segment filters */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100/60 dark:bg-slate-950/40 rounded-xl w-max">
        {groupsList.map((g) => (
          <button
            key={g}
            onClick={() => {
              setActiveGroupFilter(g);
              setSelectedNode(null);
            }}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${
              activeGroupFilter === g
                ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Network Graph Container */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xl relative">
          <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 bg-slate-900/10 dark:bg-white/5 backdrop-blur-xs px-2.5 py-1.5 rounded-xl text-[10px] font-mono text-slate-500 dark:text-slate-400 pointer-events-none select-none font-bold">
            <Eye size={12} />
            Scroll to zoom • Drag nodes
          </div>
          <div ref={containerRef} className="w-full h-[480px] bg-slate-50/50 dark:bg-slate-950/20">
            <svg ref={svgRef} className="w-full h-full block" />
          </div>
        </div>

        {/* Selected Concept Panel details */}
        <div className="lg:col-span-5 space-y-4">
          {selectedNode ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl space-y-5 animate-fade-in">
              <div className="space-y-1">
                <span
                  style={{
                    backgroundColor: `${groupColors[selectedNode.group]}12`,
                    color: groupColors[selectedNode.group]
                  }}
                  className="px-2.5 py-0.5 text-[10px] font-bold rounded-md uppercase"
                >
                  {selectedNode.group} Sector
                </span>
                <h3 className="font-display text-lg font-bold text-slate-800 dark:text-white pt-1">
                  {selectedNode.label}
                </h3>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                    Concept Definition & Scope
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-medium">
                    {selectedNode.details}
                  </p>
                </div>

                <div className="p-4 bg-blue-50/30 dark:bg-blue-950/10 rounded-2xl border border-blue-100/40 dark:border-blue-900/30 space-y-1">
                  <span className="text-[10px] font-mono font-bold text-blue-500 uppercase tracking-widest block flex items-center gap-1">
                    <Info size={10} /> Clinical Diagnostic Significance
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                    {selectedNode.clinicalSignificance}
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold text-amber-600 dark:text-amber-500 uppercase tracking-widest block flex items-center gap-1">
                    <Sparkles size={10} /> Board Exam High-Yield Points
                  </span>
                  <ul className="space-y-1.5 pl-1.5">
                    {selectedNode.boardHotTopics.map((topic, i) => (
                      <li key={i} className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold flex items-start gap-1.5">
                        <span className="text-amber-500 mt-0.5">•</span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center text-xs text-slate-400 space-y-3 h-[480px] flex flex-col justify-center items-center">
              <HelpCircle size={32} className="text-slate-300 dark:text-slate-700" />
              <div className="space-y-1 max-w-xs mx-auto">
                <p className="font-bold text-slate-700 dark:text-slate-300">No Concept Inspected</p>
                <p className="leading-relaxed">Click any colored circular node in the network graph to inspect dynamic biological summaries and high-yield board recall specs.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
