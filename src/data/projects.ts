import type { ArchiveRepo, Project } from "./types";

const GH = "https://github.com/riagupta345";

export const projects: Project[] = [
  {
    slug: "cancer-metastases-detection",
    title: "Cancer Metastases Detection in Gigapixel Pathology Slides",
    short: "Multi-zoom InceptionV3 model that turns gigapixel lymph-node slides into tumor heatmaps.",
    dates: "Fall 2022",
    context: "Columbia · course final project",
    category: "ml",
    art: "pathology",
    repo: `${GH}/cancer-metastases-detection-gigapixel-pathology-images`,
    featured: true,
    highlights: [
      { value: "0.99+", label: "AUC on held-out tumor slides" },
      { value: "2", label: "zoom levels fused per patch" },
      { value: "6", label: "slides evaluated end-to-end" },
    ],
    bullets: [
      "Built a patch-extraction pipeline over CAMELYON16 whole-slide images with OpenSlide, labelling patches positive/negative from tumor masks",
      "Compared two strategies, multiple resolutions and multiple zoom levels, starting from a baseline CNN",
      "Fused patches from two zoom levels as a combined input to an ImageNet-pretrained InceptionV3, with augmentation and normalization",
      "Generated sliding-window tumor heatmaps (stride 30) and evaluated accuracy, precision, recall, specificity, F1, optimal threshold and AUC; AUC ranged 0.992–0.999 across 6 held-out slides",
    ],
    stack: ["TensorFlow", "Keras", "InceptionV3", "OpenSlide", "CAMELYON16"],
  },
  {
    slug: "vision-model-compression",
    title: "Model Compression in Deep Vision Networks",
    short: "Pruning & quantization that shrink VGG16 and ResNet18 by up to 52× at ~1% accuracy cost.",
    dates: "Oct – Dec 2022",
    context: "Columbia · group project on CIFAR-10",
    collaborators: [{ name: "Ashutosh Sameer", url: "https://github.com/ashutoshsameer" }],
    category: "ml",
    art: "prune",
    repo: `${GH}/vision-model-compression`,
    featured: true,
    highlights: [
      { value: "50–52×", label: "fewer parameters" },
      { value: "7–19×", label: "fewer FLOPs" },
      { value: "~1%", label: "accuracy loss" },
    ],
    bullets: [
      "Applied layer-importance filter pruning to VGG16 & ResNet18, cutting parameters 50–52× and FLOPs 7–19× at ~1% accuracy loss",
      "Compared INT8, static, fixed-point & quantization-aware methods; cut model size & parameters of VGG16 & ResNet18 by 4×",
    ],
    stack: ["PyTorch", "Pruning", "Quantization", "VGG16", "ResNet18", "CIFAR-10"],
  },
  {
    slug: "voice-photo-album",
    title: "Voice-Enabled Photo Album",
    short: "Search your photos by voice or text, using AWS Rekognition labels and Lex.",
    dates: "Oct – Nov 2021",
    category: "cloud",
    art: "photo",
    highlights: [
      { value: "Async", label: "event-driven architecture" },
      { value: "Voice + text", label: "search modes" },
    ],
    bullets: [
      "Implemented an asynchronous, event-driven web application to search photos by text & voice through AWS Transcribe & Lex",
      "Created an intelligent search layer using AWS Rekognition to identify people, landmarks, objects and more in photos",
    ],
    stack: ["AWS", "Lex", "Transcribe", "Rekognition"],
  },
  {
    slug: "dining-concierge-chatbot",
    title: "Dining Concierge Chatbot",
    short: "Serverless, microservice-driven AI agent that texts you restaurant picks.",
    dates: "Sep – Oct 2021",
    category: "cloud",
    art: "chat",
    highlights: [
      { value: "Serverless", label: "microservice architecture" },
      { value: "5+", label: "AWS services wired together" },
    ],
    bullets: [
      "Created a serverless, microservice-driven AI agent for restaurant recommendations using AWS",
      "Wrote Lambda functions integrating S3, Lex & SQS, and used DynamoDB and ElasticSearch to store scraped data",
    ],
    stack: ["AWS Lambda", "Lex", "SQS", "DynamoDB", "ElasticSearch", "S3"],
  },
  {
    slug: "query-expansion-relation-extraction",
    title: "Query Expansion & Relation Extraction from Web Search",
    short: "Relevance feedback to sharpen Google results, and SpanBERT to mine facts from the pages.",
    dates: "Feb – Mar 2022",
    category: "nlp",
    art: "search",
    highlights: [
      { value: "IR", label: "relevance-feedback loop" },
      { value: "SpanBERT", label: "relation extraction" },
    ],
    bullets: [
      "Developed an information retrieval & extraction system that enhances Google Search results with users' relevance feedback",
      "Used SpanBERT to perform relation extraction and find embedded structured information in natural-language text",
    ],
    stack: ["Python", "Google Search", "SpanBERT", "NLP"],
  },
  {
    slug: "text-to-image-gans",
    title: "Text-to-Image Synthesis with GANs",
    short: "Generating images from captions, extended from LSTM/GRU baselines to StackGANs.",
    dates: "Sep 2018 – Apr 2019",
    category: "ml",
    art: "gan",
    repo: `${GH}/text-to-image`,
    highlights: [
      { value: "StackGAN", label: "two-stage generation" },
      { value: "+1", label: "new input dimension (mismatched text)" },
    ],
    bullets: [
      "Incorporated a new input dimension over the baseline model (real images with mismatched text) to improve image realism",
      "Extended the LSTM/GRU models to StackGANs so the model learns sharper features from low-resolution images",
    ],
    stack: ["Python", "GANs", "StackGAN", "Wasserstein GAN", "LSTM", "GRU"],
  },
  {
    slug: "image-captioning",
    title: "Image Captioning with CNNs, RNNs & Transfer Learning",
    short: "A CNN encoder and RNN decoder that describe photos in plain English.",
    dates: "Feb – Mar 2018",
    category: "ml",
    art: "caption",
    repo: `${GH}/image-captioning`,
    highlights: [
      { value: "Flickr8K", label: "dataset" },
      { value: "CNN → RNN", label: "encoder-decoder" },
    ],
    bullets: [
      "Used Keras's functional API to combine CNN & RNN models that predict relevant text captions for input images",
      "Preprocessed the Flickr8K dataset & wrote a custom data generator to avoid RAM bottlenecks",
    ],
    stack: ["Keras", "CNN", "RNN", "Transfer Learning"],
  },
];

export const archive: ArchiveRepo[] = [
  { name: "sentiment-analysis", description: "DNN-based sentiment analysis on IMDb reviews", url: `${GH}/sentiment-analysis` },
  { name: "face-recognition", description: "Face recognition with OpenCV & Haar cascades", url: `${GH}/face-recognition` },
  { name: "pokemon-classifier", description: "DNN that classifies Pokémon images", url: `${GH}/pokemon-classifier` },
  { name: "image-segmentation", description: "Colour an image using only K colours (k-means)", url: `${GH}/image-segmentation` },
];
