export const projects = [
  {
    id: 1,
    title: "Inferring Dark Matter Halo Mass with Graph Neural Networks",
    thumbnail: "/images/projects/capstone/thumbnail.jpg",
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
    thumbnail: "/images/projects/feynstein/thumbnail.png",
    description:
      "An intelligent physics tutoring platform combining conversational AI with retrieval-augmented generation (RAG) to provide step-by-step solutions. Users ask physics questions via text or upload equation images for analysis. Built with Flask, LangChain, and Google Gemini 2.0 Flash, using a Pinecone vector database of physics textbooks for context-aware responses. Features Firebase authentication, persistent chat history, and LaTeX rendering with MathJax.",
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
            "The platform is built on a Flask backend orchestrated by LangChain, which manages the conversational pipeline and retrieval logic. At its core, Google Gemini 2.0 Flash serves as the reasoning engine, chosen for its strong performance on scientific and mathematical content, fast inference speed, and multimodal capabilities that enable equation image analysis.\n\nThe retrieval-augmented generation pipeline centers on a Pinecone vector database that stores dense embeddings computed from physics textbooks. When a student submits a question, the system embeds the query and retrieves the most semantically relevant passages from the textbook corpus. These passages are injected into the prompt context alongside the student's question, grounding the model's response in verified physics content rather than relying solely on parametric knowledge.\n\nFirebase handles user authentication and session management, allowing students to create accounts, log in securely, and access their conversation history across devices. Chat persistence is implemented through LangGraph checkpoints, which serialize the full conversation state — including retrieved context and intermediate reasoning steps — enabling seamless session resumption. LaTeX rendering via MathJax ensures that mathematical expressions are displayed clearly and correctly in the browser.",
          figure: {
            src: "feynstein_image_question",
            caption:
              "Feynstein's image upload interface: a student submits a photo of a physics problem and receives a step-by-step solution.",
          },
        },
        {
          title: "Peer-Teacher Mode",
          content:
            "One of Feynstein's most innovative features is its Peer-Teacher Mode, which provides an observational learning experience inspired by educational research on vicarious learning. In this mode, the user selects a physics topic of interest, and two AI agents engage in a structured dialogue — one playing the role of a curious student and another acting as a knowledgeable teacher.\n\nThe student agent asks questions, makes deliberate mistakes, and expresses common misconceptions that real physics students often hold. The teacher agent responds by identifying these misconceptions, providing corrections with clear explanations, and guiding the student through problem-solving step by step. The conversation unfolds naturally, with the student agent occasionally pushing back or asking follow-up questions, creating a realistic and engaging learning dialogue.\n\nThis feature allows users to learn by observing a well-structured tutoring interaction without the pressure of being the one asking questions. Research in educational psychology suggests that observing expert-novice interactions can be highly effective for learning, particularly when the novice's mistakes mirror the observer's own misunderstandings. The Peer-Teacher Mode makes this pedagogical technique accessible at scale, with AI agents that can cover any physics topic on demand.",
          figure: {
            src: "feynstein_peer",
            caption:
              "Peer-Teacher Mode: two AI agents (student and teacher) engage in a live dialogue on Angular Momentum, letting the user learn by observation.",
          },
        },
      ],
      stats: [
        { label: "LLM", value: "Gemini 2.0" },
        { label: "Vector DB", value: "Pinecone" },
        { label: "Framework", value: "LangChain" },
        { label: "Auth", value: "Firebase" },
      ],
    },
  },
  {
    id: 3,
    title: "Multi-modal GNN for Neutrino Event Reconstruction",
    thumbnail: "/images/projects/nugraph/thumbnail.png",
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
  {
    id: 4,
    title: "Transformers and Interpretability",
    thumbnail: "/images/projects/transformers/thumbnail.png",
    description:
      "Built a small GPT-2 from scratch in PyTorch (same architecture, 2 layers instead of 12) and trained it on personal essays. Then used transformer_lens and circuitsvis to open the black box: visualizing attention patterns across layers and heads, identifying self-attention vs. previous-token heads, and discovering induction circuits responsible for in-context learning.",
    tags: ["PyTorch", "Transformers", "Interpretability", "NLP"],
    link: "https://github.com/abdelrahmanhelal",
    detail: {
      sections: [
        {
          title: "Overview",
          content:
            "The Transformer architecture (Vaswani et al., 2017) revolutionized the field of artificial intelligence and set the basis for language models. One of the first attempts to make LMs was GPT-2 (Radford et al., 2019). In this project, I implement a smaller version of GPT-2 with the same architecture but 2 layers instead of 12, and train it on a dataset comprising all my personal essays and academic statements for graduate school admission. The model was able to generate full sentences, but due to the limited training data, it tends to repeat full sentences, which is an expected behavior.\n\nIn the second part, I investigate the model's attention scores at different attention heads and spot interesting patterns, using transformer_lens and circuitsvis. Some of these patterns include which heads focus on the current token and which ones focus on the previous token. I also discuss induction circuits, which are responsible for in-context learning.",
        },
        {
          title: "Building the Model",
          content:
            "The model uses 12 layers of the transformer blocks used in GPT-2 (Radford et al., 2018). Since I only use a small training dataset and have limited computing resources, I implemented the model with 2 layers. The block has three components: Masked Multi Self Attention, Layer Norm, and Feed Forward, along with an initial embedding layer.\n\nThe transformer block defines a query, key, and value for each token. The query specifies what the token searches for in other tokens; the key indicates what the token itself contains; and the value specifies what the token returns to other queries. These three are learned by matrices Q = XW^Q, K = XW^K, V = XW^V. The Scaled-Dot Product Attention is then calculated as Attention(Q, K, V) = Softmax(QK^T / sqrt(d)) V, where we scale by sqrt(d) to preserve the variance. Before applying the Softmax, we mask the upper triangular part of the matrix by setting its values to -inf, ensuring that each query can only receive responses from the tokens preceding it.\n\nThe Layer Normalization transforms the embedding vectors to keep their mean at 0 and variance at 1, using LN(x) = (x - E(x)) / sqrt(Var(x) + epsilon). The MLP layer applies a linear transformation using learnable parameters: MLP(x) = Wx + b.",
          figure: {
            src: "attention_viz",
            caption:
              "Visualization of the Self-Attention Mechanism showing the role of Query, Key, and Value vectors in the Scaled Dot-Product Attention workflow.",
          },
        },
        {
          title: "Residual Stream and Training",
          content:
            "The full model wraps everything into a TransformerBlock class and introduces the residual stream, a core concept in interpretability. At the very beginning, we generate an embedding x from the input as x = W_E[token] + W_E[pos]. After it passes the first attention layer, the result is neither a pure embedding nor a final output, but an intermediate step. The residual stream is the vector that gets updated after each attention and MLP layer: x_L = x_0 + sum(a_i + m_i) for i = 1 to L, where a_i and m_i are the attention and MLP outputs from layer i.\n\nI trained the model with my essays (around 30,000 characters), achieving a loss of ~0.011 after 4 epochs. The model generates coherent text when given prompts related to the essays' content, though it is highly overfitting due to the limited data. For example, given the prompt 'I want to do a PhD because', the model generated text about teachers fostering critical thinking, astrophysics research, and pivoting to Human-Centered AI for social impact, reflecting the content of my actual essays.",
        },
        {
          title: "Opening the Black Box",
          content:
            "Using transformer_lens, I fed the pre-trained GPT-2 (12 layers, 12 heads each = 144 attention matrices) a text sequence and visualized the attention matrices calculated at each head. The first layer (heads 1-5) shows a strong activation along the diagonal, but the activations become noisier as we move to layer 5. For layer 10, the highest activations are for the first token ('end of text'), which corresponds to the first column of the matrix.\n\nFocusing on individual heads of layer 1, heads 1, 3, and 5 have most of the attention weights along the diagonal, meaning that each token attends to itself the most. Head 10, however, has most of the activations on the second diagonal (one below the main diagonal), meaning each token attends to its preceding token the most, which adds a sense of locality to the model.",
          figures: [
            {
              src: "layer0",
              caption: "Attention patterns of Layer 0: strong diagonal activation across most heads.",
            },
            {
              src: "layer5",
              caption: "Attention patterns of Layer 5: noisier activations with more distributed attention.",
            },
            {
              src: "layer10",
              caption: "Attention patterns of Layer 10: highest activations shift to the first token (end of text).",
            },
          ],
        },
        {
          title: "Induction Circuits",
          content:
            "Another interesting behavior that appears when investigating the attention patterns is called induction circuits. When there is repeated text in the prompt, the model learns this pattern regardless of the training data. For example, if the prompt has 'Data Science' twice, the model will predict 'Science' after the second 'Data' since it had seen it before in the prompt.\n\nI tested this by using the repeated text 'My name is Abdelrahman and I study Data Science. My name is Abdelrahman and I study Data Science.' The induction circuits can be activated by an activation on a diagonal corresponding to the length of the sequence. This pattern appeared in several heads across different layers, including Layer 1 Head 3, Layer 5 Head 1, and Layer 5 Head 5, confirming the presence of induction heads that enable in-context learning in the model.",
          figures: [
            {
              src: "induction_31",
              caption: "Layer 1 Head 3: induction pattern showing attention along the sequence-length diagonal.",
            },
            {
              src: "induction_51",
              caption: "Layer 5 Head 1: induction pattern with concentrated activations at repeated token positions.",
            },
            {
              src: "induction_55",
              caption: "Layer 5 Head 5: induction pattern confirming in-context learning across multiple heads.",
            },
          ],
        },
      ],
      stats: [
        { label: "Layers", value: "2" },
        { label: "Attn Heads", value: "12" },
        { label: "Final Loss", value: "0.011" },
        { label: "Patterns Found", value: "3" },
      ],
    },
  },
];
