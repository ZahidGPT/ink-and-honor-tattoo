import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Sparkles, Image as ImageIcon, Download, CheckCircle2, Loader2 } from 'lucide-react';
import AnimatedGrid from '../components/AnimatedGrid';
import ScrambleText from '../components/ScrambleText';
import MagneticButton from '../components/MagneticButton';

const LOADING_STEPS = [
  "Uploading images to AI...",
  "Initializing neural network...",
  "Running diffusion simulation...",
  "Rendering final composite..."
];

export default function VirtualTryOn() {
  const [baseImagePreview, setBaseImagePreview] = useState(null);
  const [tattooImagePreview, setTattooImagePreview] = useState(null);
  const [baseImageData, setBaseImageData] = useState(null);
  const [tattooImageData, setTattooImageData] = useState(null);
  const [finalImage, setFinalImage] = useState(null);
  const [promptText, setPromptText] = useState("Realistically blend the tattoo design onto the skin canvas.");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [resultReady, setResultReady] = useState(false);

  // Convert file to base64 immediately on upload (fixes mobile file access issues)
  const handleBaseUpload = async (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setBaseImagePreview(URL.createObjectURL(file));
      // Read to base64 immediately
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => setBaseImageData(reader.result);
      reader.onerror = () => setBaseImageData(null);
      setResultReady(false);
    }
  };

  const handleTattooUpload = async (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setTattooImagePreview(URL.createObjectURL(file));
      // Read to base64 immediately
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => setTattooImageData(reader.result);
      reader.onerror = () => setTattooImageData(null);
      setResultReady(false);
    }
  };

  const handleGenerate = async () => {
    if (!baseImageData || !tattooImageData) return;
    setIsGenerating(true);
    setResultReady(false);
    setGenerationStep(0);

    try {
      const base64Body = baseImageData;
      const base64Tattoo = tattooImageData;
      
      setGenerationStep(1);

      const gatewayUrl = import.meta.env.VITE_GATEWAY_URL;
      const headers = { 'Content-Type': 'application/json' };
      
      if (!gatewayUrl) {
         const token = import.meta.env.VITE_REPLICATE_API_TOKEN;
         if (!token || token === 'your_replicate_token_here') {
            throw new Error("Missing Replicate API Token in .env.local. Please add your key or a Gateway URL to proceed.");
         }
         headers['Authorization'] = `Token ${token}`;
      }
      
      const endpoint = gatewayUrl ? gatewayUrl : '/api/replicate/predictions';

      const systemPrompt = "First input image is the canvas human body part. Second input image is the tattoo design, which might be on a white background or already on a human part. If the tattoo is on another human part, extract the tattoo design first. Then, place and realistically blend/engrave this exact tattoo design onto the canvas human body part from the first image. Do NOT change the structure, shape, or appearance of the canvas human body part. The design of the tattoo must be completely consistent and identical to the input design. Warping/curving the tattoo design to match the curves of the body part is allowed, but do not change the core design of the tattoo or the structure/details of the body part. Ensure realistic blending, skin texture mapping, and matching lighting.";
      
      const combinedPrompt = promptText ? `${systemPrompt}\n\nAdditional user instructions: ${promptText}` : systemPrompt;

      // Step 1: Create Prediction (Using Gemini 3.1 Flash Image / Nano Banana 2)
      const response = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          version: "google/nano-banana-2", 
          input: {
            prompt: combinedPrompt,
            image_input: [base64Body, base64Tattoo],
            aspect_ratio: "match_input_image",
            resolution: "2K",
            output_format: "png"
          }
        })
      });

      if (!response.ok) {
         const errorText = await response.text();
         throw new Error(`API Request Failed: ${errorText}`);
      }

      let prediction = await response.json();
      setGenerationStep(2);

      // Step 2: Poll Replicate until processing is finished
      while (prediction.status !== "succeeded" && prediction.status !== "failed") {
        await new Promise(r => setTimeout(r, 2000));
        const pollEndpoint = gatewayUrl ? `${gatewayUrl}/${prediction.id}` : `/api/replicate/predictions/${prediction.id}`;
        const pollHeaders = gatewayUrl ? {} : { 'Authorization': `Token ${import.meta.env.VITE_REPLICATE_API_TOKEN}` };
        const pollResponse = await fetch(pollEndpoint, { headers: pollHeaders });
        prediction = await pollResponse.json();
      }

      if (prediction.status === "failed") {
         throw new Error("AI Generation failed on the server.");
      }

      setGenerationStep(3);
      console.log("Replicate prediction raw output:", prediction.output);

      let imageUrl = "";
      if (prediction.output) {
        if (Array.isArray(prediction.output)) {
          imageUrl = prediction.output[0];
        } else if (typeof prediction.output === 'string') {
          imageUrl = prediction.output;
        } else if (prediction.output.url) {
          imageUrl = prediction.output.url;
        } else {
          imageUrl = String(prediction.output);
        }
      }

      setFinalImage(imageUrl);
      setResultReady(true);
    } catch (err) {
      console.error('Full error object:', err);
      const errorMsg = err?.message || err?.toString() || 'Unknown error. Check the console for details.';
      alert(`Simulation Error:\n${errorMsg}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = async () => {
    if (!finalImage) return;
    try {
      const response = await fetch(finalImage);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `tattoo-tryon-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to download image directly:", err);
      window.open(finalImage, '_blank');
    }
  };

  return (
    <div className="pt-32 pb-32 min-h-screen relative bg-transparent text-textMain">
      <AnimatedGrid />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-4">True AI Composition</h2>
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 uppercase tracking-wider">
            <ScrambleText text="Virtual Try-On" speed={40} delay={100} />
          </h1>
          <p className="text-textMuted max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Upload a photo of your skin and a tattoo design. Our neural network will analyze your body's topology and warp the ink perfectly to your curves.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Controls Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="bg-surface border border-white/5 p-6 shadow-2xl relative overflow-hidden">
              {resultReady && <div className="absolute inset-0 bg-background/80 z-10 backdrop-blur-sm" />}
              <h3 className="text-white font-serif text-xl mb-4 flex items-center"><ImageIcon className="mr-3 text-primary" size={20} /> 1. Upload Canvas</h3>
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-white/20 hover:border-primary/50 transition-colors cursor-pointer bg-background/50">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  {baseImagePreview ? <CheckCircle2 className="w-8 h-8 mb-3 text-primary" /> : <Upload className="w-8 h-8 mb-3 text-textMuted" />}
                  <p className="mb-2 text-sm text-textMuted"><span className="font-semibold text-white">{baseImagePreview ? "Skin Uploaded" : "Click to upload"}</span></p>
                </div>
                <input type="file" className="hidden" accept="image/png, image/jpeg" onChange={handleBaseUpload} />
              </label>
            </div>

            <div className="bg-surface border border-white/5 p-6 shadow-2xl relative overflow-hidden">
              {resultReady && <div className="absolute inset-0 bg-background/80 z-10 backdrop-blur-sm" />}
              <h3 className="text-white font-serif text-xl mb-4 flex items-center"><ImageIcon className="mr-3 text-primary" size={20} /> 2. Upload Tattoo</h3>
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-white/20 hover:border-primary/50 transition-colors cursor-pointer bg-background/50">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  {tattooImagePreview ? <CheckCircle2 className="w-8 h-8 mb-3 text-primary" /> : <Upload className="w-8 h-8 mb-3 text-textMuted" />}
                  <p className="mb-2 text-sm text-textMuted"><span className="font-semibold text-white">{tattooImagePreview ? "Design Uploaded" : "Click to upload"}</span></p>
                </div>
                <input type="file" className="hidden" accept="image/png, image/jpeg" onChange={handleTattooUpload} />
              </label>
            </div>

            <div className="bg-surface border border-white/5 p-6 shadow-2xl relative overflow-hidden">
              {resultReady && <div className="absolute inset-0 bg-background/80 z-10 backdrop-blur-sm" />}
              <h3 className="text-white font-serif text-xl mb-4 flex items-center"><Sparkles className="mr-3 text-primary" size={20} /> 3. AI Instructions</h3>
              <textarea 
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                className="w-full h-32 bg-background/50 border border-white/20 p-3 text-sm text-textMuted focus:border-primary/50 focus:outline-none resize-none"
                placeholder="Tell the AI how to merge the images..."
              />
            </div>

            {!resultReady ? (
               <MagneticButton className="w-full">
                 <button 
                   onClick={handleGenerate}
                   disabled={!baseImagePreview || !tattooImagePreview || isGenerating}
                   className="w-full flex items-center justify-center p-6 bg-primary text-background font-bold uppercase tracking-widest transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white rounded-none"
                 >
                   {isGenerating ? (
                     <><Loader2 className="animate-spin mr-3" size={20} /> Processing API...</>
                   ) : (
                     <><Sparkles className="mr-3" size={20} /> Generate AI Preview</>
                   )}
                 </button>
               </MagneticButton>
            ) : (
               <MagneticButton className="w-full">
                 <button 
                   onClick={() => { setBaseImagePreview(null); setBaseImageData(null); setTattooImagePreview(null); setTattooImageData(null); setResultReady(false); setFinalImage(null); }}
                   className="w-full flex items-center justify-center p-6 border border-white/20 text-white font-bold uppercase tracking-widest transition-all hover:bg-white/5 rounded-none"
                 >
                   Start Over
                 </button>
               </MagneticButton>
            )}
          </div>

          {/* AI Result Workspace */}
          <div className="lg:col-span-8">
            <div className="bg-surface border border-white/5 p-2 h-[700px] shadow-2xl flex items-center justify-center overflow-hidden relative">
              
              {!baseImagePreview && !tattooImagePreview && !isGenerating && !resultReady && (
                <div className="text-center p-12 border border-white/5 bg-background">
                  <p className="text-textMuted font-light text-lg">Upload your body canvas and a tattoo design.</p>
                </div>
              )}

              {/* Upload preview state before generation */}
              {(baseImagePreview || tattooImagePreview) && !isGenerating && !resultReady && (
                 <div className="flex gap-4 w-full h-full p-8 items-center justify-center">
                    {baseImagePreview && <img src={baseImagePreview} className="w-1/2 h-auto max-h-full object-contain border border-white/10 opacity-70" alt="Base preview" />}
                    {tattooImagePreview && <img src={tattooImagePreview} className="w-1/2 h-auto max-h-full object-contain border border-white/10 opacity-70" alt="Tattoo preview" />}
                 </div>
              )}

              {/* Generating Loading State */}
              <AnimatePresence>
                {isGenerating && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-background/95 backdrop-blur-xl z-20 flex flex-col items-center justify-center"
                  >
                    <div className="relative w-32 h-32 mb-8">
                       <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="absolute inset-0 border-t-2 border-primary rounded-full" />
                       <motion.div animate={{ rotate: -360 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} className="absolute inset-2 border-l-2 border-white rounded-full opacity-30" />
                       <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary" size={40} />
                    </div>
                    
                    <div className="h-8 overflow-hidden relative w-64 text-center">
                      <AnimatePresence mode="wait">
                         <motion.p 
                           key={generationStep}
                           initial={{ y: 20, opacity: 0 }}
                           animate={{ y: 0, opacity: 1 }}
                           exit={{ y: -20, opacity: 0 }}
                           className="text-white font-mono text-sm tracking-widest uppercase"
                         >
                           {LOADING_STEPS[generationStep]}
                         </motion.p>
                      </AnimatePresence>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Final AI Generated Result State */}
              {resultReady && finalImage && (
                <motion.div 
                  initial={{ opacity: 0, scale: 1.05 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  transition={{ duration: 1 }}
                  className="relative w-full h-full flex items-center justify-center bg-[#111]"
                >
                  <img src={finalImage} alt="Final AI Composition" className="max-w-full max-h-full object-contain pointer-events-none" />
                  
                  <div className="absolute top-6 left-6 bg-background/80 backdrop-blur-md border border-primary/30 text-primary px-4 py-2 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                    <Sparkles size={14} /> AI Composition Rendered
                  </div>

                  <div className="absolute top-6 right-6">
                    <button
                      onClick={handleDownload}
                      className="bg-background/80 hover:bg-primary hover:text-background transition-all backdrop-blur-md border border-white/10 text-white hover:border-primary px-4 py-2 text-xs font-bold uppercase tracking-widest flex items-center gap-2 cursor-pointer"
                    >
                      <Download size={14} /> Download Result
                    </button>
                  </div>
                </motion.div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
