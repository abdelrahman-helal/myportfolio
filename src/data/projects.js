export const projects = [
  {
    id: 1,
    title: "Inferring Dark Matter Halo Mass with Graph Neural Networks",
    description:
      "Applied Graph Neural Networks to predict dark matter halo masses from the FIREbox cosmological simulation. Constructed three graph topologies — KD-Tree radius-based, Watts-Strogatz small-world, and Barabási-Albert scale-free — from 6,213 filtered halos using 3D position, velocity, stellar mass, and halo radius as node features. A GraphSAGE regressor with two SAGEConv layers achieved R² = 0.92. Cross-dataset experiments tested generalization to the IllustrisTNG300-1 simulation.",
    tags: ["PyTorch", "GNN", "Astrophysics", "Docker", "W&B"],
    link: "https://github.com/abdelrahmanhelal",
    detail: {
      sections: [
        {
          title: "Introduction",
          content:
            "Dark matter constitutes roughly 27% of the total mass-energy content of the universe, yet it cannot be directly observed — its presence is inferred through gravitational effects on visible matter, radiation, and the large-scale structure of the cosmos. In cosmological simulations, dark matter organizes itself into halos: gravitationally bound structures that host galaxies and galaxy clusters. These halos form hierarchically, with smaller halos merging over cosmic time to build larger ones, creating a rich web of structure that underpins the observable universe.\n\nPredicting the mass of a dark matter halo from the properties of its constituent galaxies and gas is a fundamental challenge in astrophysics. Traditional approaches rely on scaling relations or analytical models, but these often fail to capture the complex, non-linear relationships between halo properties. Graph Neural Networks (GNNs) offer a compelling alternative: by representing halos as nodes in a graph — connected by edges that encode spatial or structural relationships — GNNs can learn to aggregate information across neighborhoods in a way that mirrors the physical processes governing halo formation.\n\nThis project applies GNNs to predict halo mass from the FIREbox cosmological simulation, exploring how different graph topologies affect model performance and whether models trained on one simulation can generalize to another.",
        },
        {
          title: "Methods",
          content:
            "The FIREbox cosmological simulation provided 6,213 filtered halos, each characterized by a set of physical features including 3D position, velocity, stellar mass, gas mass, and halo radius. These features were used as node attributes in the graph representation.\n\nThree distinct graph topologies were constructed to explore how connectivity patterns influence the model's ability to learn halo mass. The first topology used KD-Tree radius-based graphs, where halos within a specified spatial radius are connected by edges — this approach naturally captures spatial locality and the physical clustering of halos. The second topology employed Watts-Strogatz small-world networks, which combine local clustering with occasional long-range connections, potentially encoding both neighborhood structure and large-scale cosmic web features. The third topology used Barabási-Albert scale-free graphs, which model preferential attachment — highly connected hub halos attract more connections, reflecting the hierarchical nature of halo formation.\n\nThe backbone model was a GraphSAGE regressor with two SAGEConv layers, chosen for its inductive learning capability and its ability to generate embeddings by sampling and aggregating features from a node's local neighborhood. The model was trained to minimize mean squared error on log-transformed halo masses, with Weights & Biases used for experiment tracking and hyperparameter sweeps.",
          figure: {
            src: "pipeline",
            caption:
              "End-to-end pipeline: from simulation data to graph construction, GNN training, and evaluation.",
          },
        },
        {
          title: "Results",
          content:
            "The KD-Tree radius-based topology achieved the strongest performance with an R² of 0.92, significantly outperforming the Watts-Strogatz small-world topology (R² = 0.82) and the Barabási-Albert scale-free topology (R² = 0.61). This result suggests that spatial locality — the physical proximity of halos — is the most informative structural prior for predicting halo mass. The KD-Tree graphs encode precisely this information, connecting halos that are physically close and therefore likely to share similar formation histories and environments.\n\nThe Watts-Strogatz topology's moderate performance indicates that while long-range connections can add useful information, the random rewiring introduces noise that dilutes the spatial signal. The Barabási-Albert topology performed worst, likely because its preferential attachment mechanism creates hub structures that don't align with the physical processes governing halo mass.\n\nCross-dataset experiments between FIREbox and IllustrisTNG300-1 revealed a critical limitation: zero-shot transfer from one simulation to another yields an R² of -1.24, indicating that the model performs worse than a simple mean predictor. This dramatic failure suggests that the two simulations encode different sub-grid physics, resolution effects, and calibration choices that create fundamentally different halo property distributions. Fine-tuning on even a small subset of the target simulation's data substantially improved performance, pointing toward domain adaptation as a necessary step for cross-simulation generalization.",
          figures: [
            {
              src: "gnn_eval",
              caption:
                "GNN evaluation: predicted vs. true halo mass for the KD-Tree topology (R² = 0.92).",
            },
            {
              src: "graph_var",
              caption:
                "Performance comparison across graph topologies: KD-Tree, Watts-Strogatz, and Barabási-Albert.",
            },
            {
              src: "cross_dataset",
              caption:
                "Cross-dataset transfer: FIREbox-trained model evaluated on IllustrisTNG300-1.",
            },
          ],
        },
      ],
      stats: [
        { label: "R² Score", value: "0.92" },
        { label: "Halos", value: "6,213" },
        { label: "Topologies", value: "3" },
        { label: "Cross-sim R²", value: "-1.24" },
      ],
    },
  },
  {
    id: 2,
    title: "Feynstein: AI Physics Tutor",
    description:
      "An intelligent physics tutoring platform combining conversational AI with retrieval-augmented generation (RAG) to provide step-by-step solutions. Users ask physics questions via text or upload equation images for analysis. Built with Flask, LangChain, and Google Gemini 2.0 Flash, using a Chroma vector database of physics textbooks for context-aware responses. Features Firebase authentication, persistent chat history, and LaTeX rendering with MathJax.",
    tags: ["Flask", "LangChain", "RAG", "Gemini", "Firebase"],
    link: "https://github.com/abdelrahmanhelal",
    detail: {
      sections: [
        {
          title: "Overview",
          content:
            "Feynstein is an intelligent physics tutoring platform that combines conversational AI with retrieval-augmented generation to help students learn physics more effectively. Named after the legendary physicist Richard Feynman — with a playful nod to Einstein — the platform allows students to ask physics questions via natural language text or by uploading images of equations and problem sets. The system processes these inputs and provides detailed, step-by-step solutions grounded in physics textbook knowledge.\n\nUnlike generic chatbots, Feynstein's responses are anchored in authoritative physics content. When a student asks a question, the system retrieves relevant passages from a curated collection of physics textbooks before generating its answer, ensuring that explanations are accurate, pedagogically sound, and contextualized within established physics curriculum. The platform supports persistent conversations, allowing students to build on previous questions and develop deeper understanding over multiple sessions.",
        },
        {
          title: "Architecture",
          content:
            "The platform is built on a Flask backend orchestrated by LangChain, which manages the conversational pipeline and retrieval logic. At its core, Google Gemini 2.0 Flash serves as the reasoning engine, chosen for its strong performance on scientific and mathematical content, fast inference speed, and multimodal capabilities that enable equation image analysis.\n\nThe retrieval-augmented generation pipeline centers on a Chroma vector database that stores dense embeddings computed from physics textbooks. When a student submits a question, the system embeds the query and retrieves the most semantically relevant passages from the textbook corpus. These passages are injected into the prompt context alongside the student's question, grounding the model's response in verified physics content rather than relying solely on parametric knowledge.\n\nFirebase handles user authentication and session management, allowing students to create accounts, log in securely, and access their conversation history across devices. Chat persistence is implemented through LangGraph checkpoints, which serialize the full conversation state — including retrieved context and intermediate reasoning steps — enabling seamless session resumption. LaTeX rendering via MathJax ensures that mathematical expressions are displayed clearly and correctly in the browser.",
        },
        {
          title: "Peer-Teacher Mode",
          content:
            "One of Feynstein's most innovative features is its Peer-Teacher Mode, which provides an observational learning experience inspired by educational research on vicarious learning. In this mode, the user selects a physics topic of interest, and two AI agents engage in a structured dialogue — one playing the role of a curious student and another acting as a knowledgeable teacher.\n\nThe student agent asks questions, makes deliberate mistakes, and expresses common misconceptions that real physics students often hold. The teacher agent responds by identifying these misconceptions, providing corrections with clear explanations, and guiding the student through problem-solving step by step. The conversation unfolds naturally, with the student agent occasionally pushing back or asking follow-up questions, creating a realistic and engaging learning dialogue.\n\nThis feature allows users to learn by observing a well-structured tutoring interaction without the pressure of being the one asking questions. Research in educational psychology suggests that observing expert-novice interactions can be highly effective for learning, particularly when the novice's mistakes mirror the observer's own misunderstandings. The Peer-Teacher Mode makes this pedagogical technique accessible at scale, with AI agents that can cover any physics topic on demand.",
        },
      ],
      stats: [
        { label: "LLM", value: "Gemini 2.0" },
        { label: "Vector DB", value: "Chroma" },
        { label: "Framework", value: "LangChain" },
        { label: "Auth", value: "Firebase" },
      ],
    },
  },
  {
    id: 3,
    title: "Multi-modal GNN for Neutrino Event Reconstruction",
    description:
      "Extended NuGraph2 by incorporating optical photomultiplier tube (PMT) data alongside wire-plane TPC data for neutrino interaction reconstruction in Fermilab's MicroBooNE detector. Designed two graph architectures for integrating optical hits using PyTorch Geometric heterogeneous data objects, with MLP encoders and attention-based message passing. The model trained successfully with comparable filter recall to the original.",
    tags: ["PyTorch", "GNN", "Physics", "HPC"],
    link: "https://github.com/abdelrahmanhelal",
    detail: {
      sections: [
        {
          title: "Introduction",
          content:
            "In high-energy physics, reconstructing the products of particle interactions is one of the most computationally challenging tasks facing modern experiments. When a neutrino interacts with an argon nucleus inside a detector, it produces a cascade of secondary particles — muons, pions, protons, and electromagnetic showers — that must be identified, separated, and classified. Graph Neural Networks have emerged as a powerful tool for this reconstruction task, leveraging their ability to process irregular, sparse data with complex relational structure.\n\nThe Exa.TrkX collaboration developed NuGraph2, a GNN architecture designed specifically for neutrino event reconstruction in Liquid Argon Time Projection Chambers (LArTPCs). NuGraph2 operates on graph representations of particle hits recorded by the detector's wire planes, performing two key tasks: filtering signal hits from background noise, and semantically labeling each hit with its parent particle type. The model demonstrated strong performance on data from Fermilab's MicroBooNE detector.\n\nThis project extends NuGraph2 toward NuGraph3 by incorporating a complementary data modality: optical photomultiplier tube (PMT) data. While the wire-plane TPC data provides precise spatial information about particle trajectories, the optical PMTs capture the scintillation light produced during interactions with nanosecond-level time precision. By fusing these two data streams, we hypothesized that the model could achieve improved reconstruction performance, particularly for events where spatial information alone is ambiguous.",
        },
        {
          title: "Experimental Setup",
          content:
            "The MicroBooNE detector at Fermilab uses a Liquid Argon Time Projection Chamber (LArTPC) with three sense wire planes — labeled U, V, and Y — oriented at different angles to provide stereoscopic views of particle trajectories. When charged particles traverse the liquid argon, they ionize argon atoms along their path. The resulting electrons drift toward the wire planes under an applied electric field, producing waveform signals on each wire that encode the spatial position and energy deposition of the particle.\n\nThe original NuGraph2 model operates exclusively on this wire-plane data, constructing graphs where nodes represent individual wire hits and edges encode spatial relationships between hits across the three planes. Our extension incorporates data from the detector's 32 optical photomultiplier tubes (PMTs), which are positioned behind the wire planes and detect the vacuum ultraviolet scintillation light produced when argon atoms are excited by passing particles. This optical data provides complementary information: while wire signals give precise spatial coordinates, PMT signals offer nanosecond-level timing information and a global view of the energy deposited in the event.",
          figure: {
            src: "tpc_wires",
            caption:
              "MicroBooNE TPC wire plane readout: three wire planes (U, V, Y) capture particle hit waveforms for spatial reconstruction.",
          },
        },
        {
          title: "Graph Architectures",
          content:
            "Two distinct graph architectures were designed to integrate the optical PMT data into the existing NuGraph2 framework, both implemented as PyTorch Geometric heterogeneous data objects to handle the different node and edge types.\n\nArchitecture A takes a hierarchical aggregation approach. Individual optical hits are first aggregated to their parent PMT (one of 32 tubes), using a learned attention-weighted pooling operation. The 32 PMT-level representations are then further aggregated to a single flash node representing the entire optical signature of the neutrino interaction. This flash node connects to the existing graph structure through nexus nodes — high-level summary nodes that NuGraph2 already uses to facilitate information flow between the three wire planes. This architecture is conservative, introducing the optical data at a high level of abstraction and letting the existing message-passing layers determine how to integrate it.\n\nArchitecture B takes a more direct approach, bypassing the intermediate PMT aggregation step. Instead, individual PMT hit nodes connect directly to a single event-level node through learned edges. This event node then connects to the nexus nodes, providing a more direct pathway for optical information to influence the reconstruction. Both architectures use MLP encoders to project the raw optical features (timing, amplitude, width) into the same embedding space as the wire-plane features, and attention-based message passing to learn the optimal weighting of optical versus spatial information.",
        },
        {
          title: "Results",
          content:
            "After incorporating the optical data through both architectures, the extended model trained successfully and converged to stable performance metrics. The model achieved 98% signal recall and 95% noise rejection on the filter task — performance that is comparable to the original NuGraph2 model operating on wire-plane data alone.\n\nWhile the addition of optical data did not produce a dramatic improvement in filter performance, this result is itself significant for several reasons. First, it demonstrates that optical PMT data can be successfully integrated into the GNN framework without degrading performance, validating the heterogeneous graph approach for multi-modal particle physics data. Second, the filter task may not be the optimal benchmark for evaluating the contribution of optical data — the timing precision offered by PMTs is likely more valuable for tasks like vertex finding and event timing, which are not evaluated here.\n\nThe successful integration opens the door for several avenues of further exploration: tuning the graph connectivity hyperparameters, experimenting with different message-passing schemes for the optical-to-wire information flow, and evaluating the model on tasks where timing information is expected to provide a larger advantage. This work represents a concrete step toward NuGraph3, a fully multi-modal GNN for comprehensive neutrino event reconstruction.",
          figure: {
            src: "confusion_matrix",
            caption:
              "Filter performance confusion matrix: 98% signal recall and 95% noise rejection after incorporating optical PMT data.",
          },
        },
      ],
      stats: [
        { label: "Signal Recall", value: "98%" },
        { label: "Noise Rejection", value: "95%" },
        { label: "PMTs", value: "32" },
        { label: "Architectures", value: "2" },
      ],
    },
  },
];
