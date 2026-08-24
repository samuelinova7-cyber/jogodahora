import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { sfx } from './audio';
import {
  Sparkles,
  Volume2,
  VolumeX,
  Volume1,
  RotateCcw,
  CheckCircle2,
  Award,
  ShoppingBag,
  ExternalLink,
  Star,
  Copy,
  Check,
  MapPin,
  Heart,
  ChevronRight,
  ShieldCheck,
  Clock,
  QrCode,
  Store,
  Instagram,
  AlertCircle,
  ThumbsUp,
  Gift,
  Play,
  Pause,
  MessageSquareQuote
} from 'lucide-react';

const TUCANO_INTRO_VIDEO = 'https://res.cloudinary.com/dnkggulhp/video/upload/v1787537176/grok-video-ce86882e-0924-4d50-a63d-e15d5281cdad_ll3yol.mp4';
const TUCANO_STEP1_VIDEO = 'https://res.cloudinary.com/dnkggulhp/video/upload/v1787539133/grok-video-5a2365e9-a55a-4526-a9c2-7be795bbe8fb_l1c4vu.mp4';
const TUCANO_STEP2_VIDEO = 'https://res.cloudinary.com/dnkggulhp/video/upload/v1787539764/grok-video-d86a7994-2dd4-4308-af43-d68f7a459680_kazqwi.mp4';
const TUCANO_STEP3_VIDEO = 'https://res.cloudinary.com/dnkggulhp/video/upload/v1787540203/grok-video-b608bb88-35af-4113-a649-4b6c80cc3973_e69o7y.mp4';
const TUCANO_STEP4_VIDEO = 'https://res.cloudinary.com/dnkggulhp/video/upload/v1787540593/grok-video-2b8f5023-6952-4e66-b98f-779bdb87f332_uflazk.mp4';
const TUCANO_STEP5_VIDEO = 'https://res.cloudinary.com/dnkggulhp/video/upload/v1787540977/grok-video-0b8f0d08-6b51-48b7-abbc-9c99b86bd6e7_g9btuc.mp4';
const ACAI_DA_HORA_LOGO = 'https://res.cloudinary.com/dnkggulhp/image/upload/v1780766413/WhatsApp_Image_2026-05-17_at_9.59.27_PM_zgdbmb.jpg';
const MONTAGEM_PROCESSO_VIDEO = 'https://res.cloudinary.com/dnkggulhp/video/upload/v1780767931/untitled_Grok_Imagine_Video_2026-06-06_17-41-13_xcsek0.mp4';

// Links Oficiais das Redes, Cardápio e Avaliações no Google
const CARDAPIO_2_URL = 'https://acaidahora2-0.vercel.app/';
const INSTAGRAM_OFICIAL_URL = 'https://www.instagram.com/acai_dahora?igsi=ZjM2eTYwcXpjYW95';
const INSTAGRAM_FRANCES_URL = 'https://www.instagram.com/acaidahora.frances?igsi=MWVoNTR2a3o4eTdqcw==';
const GOOGLE_REVIEW_JATIUCA_URL = 'https://g.page/r/Cc9kZs-y0pyDEAE/review';
const GOOGLE_REVIEW_FRANCES_URL = 'https://g.page/r/CY5AelCPBRQCEAE/review';

interface ChoiceOption {
  id: string;
  name: string;
  subtitle: string;
  icon: string;
  tag?: string;
  color?: string;
}

const BASES: ChoiceOption[] = [
  {
    id: 'tradicional',
    name: 'Açaí Tradicional (Cremoso)',
    subtitle: 'O CLÁSSICO DOS CLÁSSICOS',
    icon: '🍇',
    tag: 'Mais Pedido',
    color: '#3b0764'
  },
  {
    id: 'zero',
    name: 'Açaí Zero Açúcar',
    subtitle: '100% FIT & NATURAL',
    icon: '🥑',
    tag: 'Zero Culpa',
    color: '#065f46'
  },
  {
    id: 'cupuacu',
    name: 'Super Mix (Açaí + Cupuaçu)',
    subtitle: 'EXPLOSÃO TROPICAL',
    icon: '🥥',
    tag: 'Refrescante',
    color: '#78350f'
  },
  {
    id: 'banana',
    name: 'Açaí c/ Banana Tropical',
    subtitle: 'ENERGIA PURA & CREMOSIDADE',
    icon: '🍌',
    tag: 'Energético',
    color: '#854d0e'
  }
];

const CREMES: ChoiceOption[] = [
  {
    id: 'ninho',
    name: 'Creme de Ninho',
    subtitle: 'O QUERIDINHO DA CASA',
    icon: '🥛',
    tag: 'Aveludado'
  },
  {
    id: 'ninho_nutella',
    name: 'Ninho com Nutella',
    subtitle: 'COMBINAÇÃO DOS SONHOS',
    icon: '🍫',
    tag: 'Top 1'
  },
  {
    id: 'ninho_oreo',
    name: 'Ninho com Oreo',
    subtitle: 'CRUNCH IRRESISTÍVEL',
    icon: '🍪',
    tag: 'Crocante'
  },
  {
    id: 'pacoca',
    name: 'Creme de Paçoca Trufada',
    subtitle: 'SABOR BRASILEIRO RAIZ',
    icon: '🥜',
    tag: 'Artesanal'
  },
  {
    id: 'frutas_vermelhas',
    name: 'Creme de Frutas Vermelhas',
    subtitle: 'CALDA ARTESANAL DOCE & AZEDINHA',
    icon: '🍓',
    tag: 'Gourmet'
  }
];

const ACOMPANHAMENTOS: ChoiceOption[] = [
  {
    id: 'banana_morango_granola',
    name: 'Banana, Morango e Granola',
    subtitle: 'DUPLA IMBATÍVEL E EQUILIBRADA',
    icon: '🍓🍌',
    tag: 'Campeão de Vendas'
  },
  {
    id: 'leite_pacoca',
    name: 'Leite em Pó e Paçoca',
    subtitle: 'CAMADAS GENEROSAS E DOCES',
    icon: '🥛🥜',
    tag: 'Clássico Raiz'
  },
  {
    id: 'ovomaltine_amendoim',
    name: 'Crunchy Ovomaltine e Amendoim',
    subtitle: 'CROCÂNCIA MÁXIMA & CHOCOLATE',
    icon: '🍫🥜',
    tag: 'Super Crocante'
  },
  {
    id: 'completo',
    name: 'Kit Completo da Casa',
    subtitle: 'TUDO O QUE TEM DIREITO!',
    icon: '✨👑',
    tag: 'Experiência Total'
  }
];

const KIOSKS = [
  { 
    id: 'q1', 
    name: 'Quiosque Jatiúca (Maceió)', 
    instagram: '@acai_dahora', 
    instaUrl: INSTAGRAM_OFICIAL_URL, 
    reviewUrl: GOOGLE_REVIEW_JATIUCA_URL 
  },
  { 
    id: 'q2', 
    name: 'Quiosque Praia do Francês', 
    instagram: '@acaidahora.frances', 
    instaUrl: INSTAGRAM_FRANCES_URL, 
    reviewUrl: GOOGLE_REVIEW_FRANCES_URL 
  }
];

export default function App() {
  const [currentStep, setCurrentStep] = useState<number>(0); // 0: Start, 1: Base, 2: Creme, 3: Acompanhamentos, 4: 4 Requisitos, 5: Resultado
  const [selectedBase, setSelectedBase] = useState<ChoiceOption | null>(null);
  const [selectedCreme, setSelectedCreme] = useState<ChoiceOption | null>(null);
  const [selectedAcomp, setSelectedAcomp] = useState<ChoiceOption | null>(null);
  
  // 4 Requirements to claim the Free Bonbon:
  // 1. Follow Instagram Oficial (@acai_dahora)
  // 2. Follow Instagram Praia do Francês (@acaidahora.frances)
  // 3. Review Google Quiosque Jatiúca (Maceió)
  // 4. Review Google Quiosque Praia do Francês
  const [followedInsta1, setFollowedInsta1] = useState<boolean>(false);
  const [followedInsta2, setFollowedInsta2] = useState<boolean>(false);
  const [reviewedGoogleKiosk1, setReviewedGoogleKiosk1] = useState<boolean>(false);
  const [reviewedGoogleKiosk2, setReviewedGoogleKiosk2] = useState<boolean>(false);

  const [selectedKiosk, setSelectedKiosk] = useState<string>(KIOSKS[0].name);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [voucherCode, setVoucherCode] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [showMenuModal, setShowMenuModal] = useState<boolean>(false);
  const [showReviewModal, setShowReviewModal] = useState<boolean>(false);
  const [reviewTargetKiosk, setReviewTargetKiosk] = useState<number>(1);
  const [ratingStars, setRatingStars] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>('');

  // Video State for Tucano Chef Speech Animation (Chef Oficial Avatar in Sidebar)
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);
  const [isVideoEnded, setIsVideoEnded] = useState<boolean>(false);
  const [isVideoMuted, setIsVideoMuted] = useState<boolean>(false);
  const mascotVideoRef = useRef<HTMLVideoElement | null>(null);

  const completedRequirementsCount = [
    followedInsta1,
    followedInsta2,
    reviewedGoogleKiosk1,
    reviewedGoogleKiosk2
  ].filter(Boolean).length;

  const allRequirementsMet = completedRequirementsCount === 4;

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sfx.soundEnabled = next;
    if (next) sfx.playClick();
  };

  const generateVoucher = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const code = `HORA-BOMBOM-${randomNum}`;
    setVoucherCode(code);
    return code;
  };

  // Dynamic video source based on current step
  const getTucanoVideoUrl = (step: number) => {
    if (step === 1) {
      return TUCANO_STEP1_VIDEO;
    }
    if (step === 2) {
      return TUCANO_STEP2_VIDEO;
    }
    if (step === 3) {
      return TUCANO_STEP3_VIDEO;
    }
    if (step === 4) {
      return TUCANO_STEP4_VIDEO;
    }
    if (step === 5) {
      return TUCANO_STEP5_VIDEO;
    }
    return TUCANO_INTRO_VIDEO;
  };

  // Play video once when step changes or opening the app
  useEffect(() => {
    generateVoucher();
  }, []);

  useEffect(() => {
    setIsVideoEnded(false);
    const timer = setTimeout(() => {
      if (mascotVideoRef.current) {
        mascotVideoRef.current.currentTime = 0;
        mascotVideoRef.current
          .play()
          .then(() => {
            setIsVideoPlaying(true);
            setIsVideoEnded(false);
          })
          .catch(() => {
            // If browser blocks unmuted autoplay without user gesture, try muted
            if (mascotVideoRef.current) {
              mascotVideoRef.current.muted = true;
              setIsVideoMuted(true);
              mascotVideoRef.current
                .play()
                .then(() => {
                  setIsVideoPlaying(true);
                  setIsVideoEnded(false);
                })
                .catch(() => {
                  setIsVideoPlaying(false);
                });
            }
          });
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [currentStep]);

  // Replay Tucano Speech Video in Chef Oficial mascot avatar
  const handleReplayTucano = () => {
    sfx.playClick();
    setIsVideoEnded(false);
    setIsVideoPlaying(true);
    setIsVideoMuted(false);

    if (mascotVideoRef.current) {
      mascotVideoRef.current.muted = false;
      mascotVideoRef.current.currentTime = 0;
      mascotVideoRef.current.play().catch(() => {});
    }
  };

  const handleVideoEnded = () => {
    setIsVideoPlaying(false);
    setIsVideoEnded(true);
  };

  const handleStart = () => {
    sfx.playStepTransition();
    setCurrentStep(1);
  };

  const handleSelectOption = (category: 'base' | 'creme' | 'acomp', option: ChoiceOption) => {
    sfx.playSelect();
    if (category === 'base') setSelectedBase(option);
    if (category === 'creme') setSelectedCreme(option);
    if (category === 'acomp') setSelectedAcomp(option);
  };

  const handleNextStep = () => {
    sfx.playStepTransition();
    if (currentStep === 4) {
      sfx.playVictory();
      generateVoucher();
      setCurrentStep(5);
      
      try {
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.6 },
          colors: ['#fbbf24', '#7c3aed', '#d97706', '#ec4899', '#10b981']
        });
        setTimeout(() => {
          confetti({
            particleCount: 60,
            angle: 60,
            spread: 60,
            origin: { x: 0 },
            colors: ['#fbbf24', '#7c3aed', '#34d399']
          });
          confetti({
            particleCount: 60,
            angle: 120,
            spread: 60,
            origin: { x: 1 },
            colors: ['#fbbf24', '#ec4899', '#7c3aed']
          });
        }, 300);
      } catch {
        // Fallback
      }
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleRestart = () => {
    sfx.playClick();
    setSelectedBase(null);
    setSelectedCreme(null);
    setSelectedAcomp(null);
    setCurrentStep(0);
  };

  const copyVoucherToClipboard = () => {
    sfx.playClick();
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(voucherCode);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const canProceed = () => {
    if (currentStep === 1) return selectedBase !== null;
    if (currentStep === 2) return selectedCreme !== null;
    if (currentStep === 3) return selectedAcomp !== null;
    if (currentStep === 4) return true; // Can finish, but requirements are highlighted
    return true;
  };

  // Open Instagram Link & Mark requirement
  const handleOpenInstagram = (accountIndex: 1 | 2) => {
    sfx.playClick();
    if (accountIndex === 1) {
      setFollowedInsta1(true);
      window.open(INSTAGRAM_OFICIAL_URL, '_blank');
    } else {
      setFollowedInsta2(true);
      window.open(INSTAGRAM_FRANCES_URL, '_blank');
    }
  };

  // Open Google Review directly on Google Maps & mark requirement
  const handleOpenGoogleReview = (kioskNum: 1 | 2) => {
    sfx.playVictory();
    if (kioskNum === 1) {
      setReviewedGoogleKiosk1(true);
      window.open(GOOGLE_REVIEW_JATIUCA_URL, '_blank');
    } else {
      setReviewedGoogleKiosk2(true);
      window.open(GOOGLE_REVIEW_FRANCES_URL, '_blank');
    }
  };

  // Open internal review modal (optional in-app review simulator/notes)
  const handleOpenReviewModal = (kioskNum: 1 | 2) => {
    sfx.playClick();
    setReviewTargetKiosk(kioskNum);
    setShowReviewModal(true);
  };

  const handleConfirmGoogleReview = () => {
    sfx.playVictory();
    if (reviewTargetKiosk === 1) {
      setReviewedGoogleKiosk1(true);
      window.open(GOOGLE_REVIEW_JATIUCA_URL, '_blank');
    }
    if (reviewTargetKiosk === 2) {
      setReviewedGoogleKiosk2(true);
      window.open(GOOGLE_REVIEW_FRANCES_URL, '_blank');
    }
    setShowReviewModal(false);
    setReviewComment('');
  };

  // Dynamic dialogue text for the mascot Tucano da Hora
  const getTucanoDialogue = () => {
    switch (currentStep) {
      case 0:
        return 'Fala, pessoal! Bem-vindos ao Jogo da Hora! Eu sou o Tucano da Hora🦜. Monte seu açaí ideal e desbloqueie seu Bombom Grátis para retirar no balcão!';
      case 1:
        return selectedBase
          ? `Excelente! ${selectedBase.name} tem a cremosidade amazônica perfeita. Vamos aos cremes especiais!`
          : 'Tucano da Hora na área! 🦜 Qual vai ser a base principal para rechear a nossa tigela hoje? Escolha a sua preferida!';
      case 2:
        return selectedCreme
          ? `Hummm, ${selectedCreme.name}! Vai dar aquela camada aveludada sensacional!`
          : 'Agora escolha o creme especial artesanal que vai dar o toque dos deuses na tigela!';
      case 3:
        return selectedAcomp
          ? `Perfeito! ${selectedAcomp.name} vai trazer a crocância e o frescor das frutas!`
          : 'Quase lá, mestre! Quais frutas e acompanhamentos crocantes vão coroar essa obra-prima?';
      case 4:
        return 'Atenção para liberar o Bombom Grátis! 🍬 Mostre que você segue nossas 2 contas no Instagram e avaliou os 2 quiosques no Google!';
      case 5:
        return 'Açaí montado! Não se esqueça de cumprir os 4 requisitos abaixo para validar o Bombom Grátis no balcão com o atendente! 🦜';
      default:
        return 'Monte seu açaí ideal com o Tucano da Hora!';
    }
  };

  return (
    <div id="game-app-root" className="min-h-screen bg-[#1e1b4b] text-white flex flex-col font-sans select-none">
      {/* HEADER WITH GEOMETRIC BALANCE THEME */}
      <header
        id="main-game-header"
        className="h-20 bg-[#311042] border-b-4 border-[#fbbf24] flex items-center justify-between px-4 md:px-8 shrink-0 z-20 shadow-lg relative"
      >
        <div className="flex items-center gap-3 md:gap-4">
          {/* Round Glowing Brand Logo with Shine Animation */}
          <div className="relative group cursor-pointer" onClick={() => setCurrentStep(0)}>
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full p-0.5 bg-gradient-to-tr from-[#fbbf24] via-amber-300 to-[#f59e0b] animate-aura-glow transition-transform group-hover:scale-105 duration-300">
              <div className="w-full h-full rounded-full overflow-hidden relative bg-[#1e1b4b] border-2 border-white/80 shadow-lg">
                <img
                  src={ACAI_DA_HORA_LOGO}
                  alt="Açaí da Hora Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full"
                />
                {/* Shine Sweep Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent w-full h-full animate-logo-shine pointer-events-none" />
              </div>
            </div>
            <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#fbbf24] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-[#311042]"></span>
            </span>
          </div>
          <div>
            <h1 className="text-xl md:text-2xl lg:text-3xl font-black tracking-tight flex items-center gap-2 text-[#fbbf24]">
              <span>JOGO DA HORA</span>
              <span className="text-white text-[11px] md:text-xs px-2.5 py-0.5 bg-[#2d1b4d] rounded-lg border border-[#581c87] font-extrabold uppercase tracking-wide">
                Açaí da Hora
              </span>
            </h1>
            <p className="text-[11px] text-purple-300 font-semibold tracking-wider uppercase hidden sm:block">
              Monte seu Açaí & Resgate seu Bombom Grátis no Quiosque
            </p>
          </div>
        </div>

        {/* Right actions: Menu 2.0 link, Kiosk selector, Step badge, Sound toggle */}
        <div className="flex items-center gap-2 md:gap-3 font-bold text-xs md:text-sm">
          {/* Direct Cardápio 2.0 Link */}
          <a
            href={CARDAPIO_2_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="Abrir Cardápio 2.0 Oficial"
            className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-2.5 md:px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wide border border-blue-400/60 shadow-md transition-all hover:scale-105"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Cardápio 2.0</span>
            <ExternalLink className="w-3 h-3 opacity-80" />
          </a>

          <div className="hidden lg:flex items-center gap-2 bg-[#2d1b4d] px-3 py-1.5 rounded-xl border border-[#581c87]">
            <MapPin className="w-4 h-4 text-[#fbbf24]" />
            <select
              id="kiosk-select"
              value={selectedKiosk}
              onChange={(e) => setSelectedKiosk(e.target.value)}
              className="bg-transparent text-xs text-purple-100 font-semibold focus:outline-none cursor-pointer"
            >
              {KIOSKS.map((k) => (
                <option key={k.id} value={k.name} className="bg-[#311042] text-white">
                  {k.name}
                </option>
              ))}
            </select>
          </div>

          {currentStep > 0 && currentStep <= 4 && (
            <div
              id="step-indicator-badge"
              className="bg-[#fbbf24] text-[#1e1b4b] px-3 md:px-4 py-1 md:py-1.5 rounded-full font-black text-xs md:text-sm shadow-md flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 fill-[#1e1b4b]" />
              <span>Etapa 0{currentStep} de 04</span>
            </div>
          )}

          {currentStep === 5 && (
            <div className="bg-emerald-500 text-white px-3 md:px-4 py-1 md:py-1.5 rounded-full font-black text-xs md:text-sm shadow-md flex items-center gap-1.5 animate-pulse">
              <Award className="w-4 h-4" />
              <span>Pronto p/ Resgate!</span>
            </div>
          )}

          {/* Sound Toggle */}
          <button
            id="sound-toggle-btn"
            onClick={toggleSound}
            title={soundEnabled ? 'Silenciar Áudio' : 'Ativar Sons'}
            className="w-10 h-10 rounded-xl bg-[#2d1b4d] hover:bg-[#581c87] border border-[#581c87] flex items-center justify-center text-[#fbbf24] transition-colors"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-gray-400" />}
          </button>
        </div>
      </header>

      {/* MAIN CONTENT AREA - 3-COLUMN GEOMETRIC BALANCE GRID */}
      <main className="flex-grow flex flex-col lg:flex-row p-3 md:p-6 lg:p-8 gap-4 md:gap-6 lg:gap-8 overflow-y-auto max-w-7xl w-full mx-auto">
        
        {/* LEFT COLUMN: MASCOT AVATAR & DIALOGUE & STEP PROGRESS */}
        <aside
          id="mascot-sidebar"
          className="w-full lg:w-80 xl:w-96 flex flex-col gap-4 shrink-0"
        >
          {/* Tucano Chef Card */}
          <div className="bg-[#2d1b4d] border-2 border-[#581c87] rounded-3xl p-4 md:p-5 flex flex-col items-center text-center relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#7c3aed]/20 to-transparent rounded-bl-full pointer-events-none" />
            
            {/* Mascot Avatar - Square / Wide Larger Video Container */}
            <div 
              className="relative mb-3 group cursor-pointer w-full" 
              onClick={handleReplayTucano} 
              title="Clique para ouvir o Tucano da Hora falar!"
            >
              <div className={`w-full aspect-square max-h-[320px] bg-[#fbbf24] rounded-2xl p-1.5 border-4 shadow-2xl flex items-center justify-center transform transition-all ${isVideoPlaying ? 'border-amber-300 ring-4 ring-[#fbbf24]/50 scale-[1.02]' : 'border-white hover:scale-[1.02]'}`}>
                <div className="w-full h-full bg-[#1e1b4b] rounded-xl flex flex-col items-center justify-center relative overflow-hidden shadow-inner">
                  <video
                    ref={mascotVideoRef}
                    key={`mascot-video-step-${currentStep}`}
                    src={getTucanoVideoUrl(currentStep)}
                    playsInline
                    loop={false}
                    muted={isVideoMuted}
                    onPlay={() => {
                      setIsVideoPlaying(true);
                      setIsVideoEnded(false);
                    }}
                    onEnded={handleVideoEnded}
                    className="w-full h-full object-cover rounded-xl"
                  />

                  {/* Play overlay icon when paused/ended */}
                  {!isVideoPlaying && (
                    <div className="absolute inset-0 bg-black/25 flex items-center justify-center pointer-events-none group-hover:bg-black/15 transition-all">
                      <div className="w-16 h-16 rounded-2xl bg-[#fbbf24] text-[#1e1b4b] flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 fill-[#1e1b4b] ml-1" />
                      </div>
                    </div>
                  )}

                  <div className="absolute bottom-2.5 left-2.5 bg-[#fbbf24] text-[#1e1b4b] text-[11px] font-black px-3 py-1 rounded-lg uppercase tracking-tight shadow-md border border-[#1e1b4b]/20 z-10 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Tucano da Hora
                  </div>
                </div>
              </div>
              <span className={`absolute top-2 right-2 w-8 h-8 rounded-xl border-2 border-[#2d1b4d] flex items-center justify-center text-sm shadow-md ${isVideoPlaying ? 'bg-emerald-500 animate-pulse text-white' : 'bg-amber-400 text-[#1e1b4b]'}`}>
                {isVideoPlaying ? '🔊' : '▶'}
              </span>
            </div>

            <h2 className="text-[#fbbf24] font-black text-xl md:text-2xl tracking-tight flex items-center gap-1.5 mt-1">
              TUCANO DA HORA
            </h2>
            <span className="text-[11px] text-purple-300 font-bold uppercase tracking-widest bg-[#1e1b4b] px-3 py-0.5 rounded-full mb-3 border border-[#581c87]">
              Mascote Oficial do Açaí
            </span>

            {/* Mascot Dynamic Speech Bubble */}
            <div
              id="mascot-speech-bubble"
              className="w-full bg-[#fdfdfd] text-[#1e1b4b] rounded-2xl p-3.5 md:p-4 text-xs md:text-sm font-bold text-left relative shadow-lg border-2 border-[#fbbf24] leading-relaxed transition-all"
            >
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-t-2 border-l-2 border-[#fbbf24] rotate-45" />
              <p className="relative z-10 text-gray-800">
                {getTucanoDialogue()}
              </p>
            </div>

            {/* Button to play speech on click */}
            <button
              id="btn-play-tucano-chef"
              onClick={handleReplayTucano}
              className="mt-3 w-full py-2.5 px-3 bg-[#fbbf24] hover:bg-amber-400 text-[#1e1b4b] rounded-xl font-black text-xs uppercase flex items-center justify-center gap-2 shadow-[0_4px_0_0_#d97706] active:translate-y-0.5 active:shadow-[0_1px_0_0_#d97706] transition-all cursor-pointer"
            >
              {isVideoPlaying ? (
                <>
                  <Volume2 className="w-4 h-4 animate-bounce text-[#1e1b4b]" />
                  <span>Ouvindo Tucano da Hora...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-[#1e1b4b]" />
                  <span>Apertar para Falar 🦜</span>
                </>
              )}
            </button>
          </div>

          {/* Processo de Montagem Card */}
          <div className="bg-[#2d1b4d] border-2 border-[#581c87] rounded-3xl p-4 md:p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[#fbbf24] font-black text-xs uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#fbbf24]" />
                <span>Processo de Montagem</span>
              </h3>
              <span className="text-purple-300 font-bold text-[11px] bg-[#1e1b4b] px-2 py-0.5 rounded-full border border-[#581c87]">
                {currentStep > 0 && currentStep <= 4 ? `${Math.min(currentStep, 4)} / 4` : 'Pronto'}
              </span>
            </div>

            {/* Video do Processo de Montagem - Reproduzindo sem som */}
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-4 border-2 border-[#581c87] shadow-lg bg-[#1e1b4b] group">
              <video
                src={MONTAGEM_PROCESSO_VIDEO}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover rounded-xl"
              />
              <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2 py-0.5 rounded-md text-[10px] text-gray-200 font-bold flex items-center gap-1 border border-white/10 shadow-sm pointer-events-none">
                <VolumeX className="w-3 h-3 text-[#fbbf24]" />
                <span>Sem Som</span>
              </div>
              <div className="absolute bottom-2 left-2 bg-[#1e1b4b]/80 backdrop-blur-sm px-2 py-0.5 rounded-md text-[10px] text-purple-200 font-bold border border-purple-500/30 pointer-events-none">
                🥣 Ao Vivo
              </div>
            </div>

            <div className="space-y-2.5">
              {/* Step 1 */}
              <div
                className={`flex items-center gap-3 p-2 rounded-xl transition-all ${
                  selectedBase
                    ? 'bg-emerald-950/40 border border-emerald-500/40 text-emerald-300'
                    : currentStep === 1
                    ? 'bg-[#581c87]/60 border border-[#fbbf24] text-white'
                    : 'opacity-40 text-gray-400'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                    selectedBase ? 'bg-emerald-500 text-white' : currentStep === 1 ? 'border-2 border-[#fbbf24] text-[#fbbf24]' : 'border-2 border-gray-500'
                  }`}
                >
                  {selectedBase ? '✓' : '1'}
                </div>
                <div className="truncate text-xs">
                  <p className="font-bold">Base do Açaí</p>
                  <p className="text-[10px] text-purple-200 truncate">
                    {selectedBase ? selectedBase.name : 'Aguardando escolha...'}
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div
                className={`flex items-center gap-3 p-2 rounded-xl transition-all ${
                  selectedCreme
                    ? 'bg-emerald-950/40 border border-emerald-500/40 text-emerald-300'
                    : currentStep === 2
                    ? 'bg-[#581c87]/60 border border-[#fbbf24] text-white'
                    : 'opacity-40 text-gray-400'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                    selectedCreme ? 'bg-emerald-500 text-white' : currentStep === 2 ? 'border-2 border-[#fbbf24] text-[#fbbf24]' : 'border-2 border-gray-500'
                  }`}
                >
                  {selectedCreme ? '✓' : '2'}
                </div>
                <div className="truncate text-xs">
                  <p className="font-bold">Creme Especial</p>
                  <p className="text-[10px] text-purple-200 truncate">
                    {selectedCreme ? selectedCreme.name : 'Aguardando escolha...'}
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div
                className={`flex items-center gap-3 p-2 rounded-xl transition-all ${
                  selectedAcomp
                    ? 'bg-emerald-950/40 border border-emerald-500/40 text-emerald-300'
                    : currentStep === 3
                    ? 'bg-[#581c87]/60 border border-[#fbbf24] text-white'
                    : 'opacity-40 text-gray-400'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                    selectedAcomp ? 'bg-emerald-500 text-white' : currentStep === 3 ? 'border-2 border-[#fbbf24] text-[#fbbf24]' : 'border-2 border-gray-500'
                  }`}
                >
                  {selectedAcomp ? '✓' : '3'}
                </div>
                <div className="truncate text-xs">
                  <p className="font-bold">Acompanhamentos</p>
                  <p className="text-[10px] text-purple-200 truncate">
                    {selectedAcomp ? selectedAcomp.name : 'Aguardando escolha...'}
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div
                className={`flex items-center gap-3 p-2 rounded-xl transition-all ${
                  allRequirementsMet
                    ? 'bg-emerald-950/40 border border-emerald-500/40 text-emerald-300'
                    : currentStep === 4
                    ? 'bg-[#581c87]/60 border border-[#fbbf24] text-white'
                    : 'opacity-40 text-gray-400'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                    allRequirementsMet ? 'bg-emerald-500 text-white' : currentStep === 4 ? 'border-2 border-[#fbbf24] text-[#fbbf24]' : 'border-2 border-gray-500'
                  }`}
                >
                  {allRequirementsMet ? '✓' : '4'}
                </div>
                <div className="truncate text-xs">
                  <p className="font-bold">Requisitos Bombom</p>
                  <p className="text-[10px] text-purple-200 truncate">
                    {completedRequirementsCount}/4 passos cumpridos
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* CENTER COLUMN: INTERACTIVE GAME STAGE */}
        <section
          id="game-interactive-center"
          className="flex-grow flex flex-col justify-between gap-6"
        >
          {/* SCREEN 0: WELCOME SCREEN */}
          {currentStep === 0 && (
            <div
              id="screen-start"
              className="bg-[#2d1b4d] border-2 border-[#581c87] rounded-3xl p-5 md:p-8 flex flex-col items-center text-center justify-center flex-grow shadow-2xl relative overflow-hidden"
            >
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#7c3aed]/20 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#fbbf24]/20 rounded-full blur-2xl pointer-events-none" />

              <div className="inline-flex items-center gap-2 bg-[#fbbf24]/10 border border-[#fbbf24] text-[#fbbf24] px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider mb-3">
                <Sparkles className="w-4 h-4" />
                Minigame Oficial Açaí da Hora
              </div>

              <h2 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight text-white mb-2">
                JOGO DA HORA! 🍧
              </h2>

              {/* STEP 0 - WELCOME HERO CARD */}
              <div className="w-full max-w-2xl my-4 bg-[#1e1b4b]/90 border-2 border-[#581c87] rounded-3xl p-6 md:p-8 shadow-xl text-center flex flex-col items-center gap-4 relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#fbbf24]/10 rounded-full blur-xl pointer-events-none" />
                
                {/* Round Glowing Brand Logo in Hero */}
                <div className="relative group">
                  <div className="w-24 h-24 md:w-28 md:h-28 rounded-full p-1 bg-gradient-to-tr from-[#fbbf24] via-amber-200 to-[#f59e0b] animate-aura-glow shadow-2xl">
                    <div className="w-full h-full rounded-full overflow-hidden relative bg-[#1e1b4b] border-2 border-white">
                      <img
                        src={ACAI_DA_HORA_LOGO}
                        alt="Logo Açaí da Hora"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover rounded-full"
                      />
                      {/* Diagonal Shine Sweep */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent w-full h-full animate-logo-shine pointer-events-none" />
                    </div>
                  </div>
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-[#fbbf24] text-[#1e1b4b] font-black text-[10px] uppercase px-2.5 py-0.5 rounded-full shadow border border-white whitespace-nowrap">
                    Oficial
                  </div>
                </div>

                <h3 className="text-xl md:text-2xl font-black text-[#fbbf24] tracking-tight mt-1">
                  Monte Seu Açaí Perfeito em 4 Passos!
                </h3>
                <p className="text-sm md:text-base text-gray-200 leading-relaxed max-w-lg">
                  Escolha sua <strong>Base de Açaí</strong>, adicione seus <strong>Cremes Especiais</strong>, <strong>Acompanhamentos</strong> e <strong>Frutas Frescas</strong>. Conclua as 4 etapas rápidas para desbloquear seu <strong>Voucher com 1 Bombom Grátis</strong> para retirar no balcão!
                </p>
                
                {/* Audio quick action button for Tucano da Hora */}
                <button
                  id="btn-listen-tucano-hero"
                  onClick={handleReplayTucano}
                  className="mt-1 py-2 px-4 bg-[#fbbf24]/15 hover:bg-[#fbbf24]/25 border border-[#fbbf24]/60 text-[#fbbf24] rounded-xl font-bold text-xs uppercase flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{isVideoPlaying ? 'Ouvindo o Tucano da Hora 🔊' : 'Ouvir Mensagem do Tucano da Hora ▶'}</span>
                </button>
              </div>

              {/* Highlight Perks Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-xl my-4">
                <div className="bg-[#1e1b4b]/80 border border-[#581c87] rounded-2xl p-3 text-center">
                  <span className="text-2xl mb-1 block">🏆</span>
                  <h4 className="text-xs font-bold text-[#fbbf24] uppercase">Seja o Chef</h4>
                  <p className="text-[11px] text-gray-300">Personalize seu sabor ideal</p>
                </div>
                <div className="bg-[#1e1b4b]/80 border border-[#581c87] rounded-2xl p-3 text-center">
                  <span className="text-2xl mb-1 block">🍬</span>
                  <h4 className="text-xs font-bold text-[#fbbf24] uppercase">Bombom Grátis</h4>
                  <p className="text-[11px] text-gray-300">Siga as 2 contas + 2 avaliações</p>
                </div>
                <div className="bg-[#1e1b4b]/80 border border-[#581c87] rounded-2xl p-3 text-center">
                  <span className="text-2xl mb-1 block">⭐</span>
                  <h4 className="text-xs font-bold text-[#fbbf24] uppercase">2 Quiosques</h4>
                  <p className="text-[11px] text-gray-300">Entrada & Praça de Alimentação</p>
                </div>
              </div>

              {/* Big Ultra-Prominent Start Action Button (Pulsing & Glowing with Shine) */}
              <div className="w-full max-w-md my-3 relative flex flex-col items-center">
                <button
                  id="btn-start-game"
                  onClick={handleStart}
                  className="w-full py-4 md:py-5 px-6 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-[#1e1b4b] rounded-2xl flex items-center justify-center gap-3.5 font-black text-2xl md:text-3xl border-2 border-white animate-btn-pulse-glow hover:brightness-110 active:scale-95 transition-all uppercase tracking-tight shadow-2xl relative overflow-hidden cursor-pointer group"
                >
                  {/* Glossy Diagonal Shine Sweep */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent w-full h-full animate-btn-shine pointer-events-none" />
                  
                  <div className="w-10 h-10 rounded-xl bg-[#1e1b4b] text-[#fbbf24] flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-[#fbbf24] ml-0.5" />
                  </div>
                  <span className="tracking-wider drop-shadow">JOGAR</span>
                  <Sparkles className="w-7 h-7 text-[#1e1b4b] fill-[#1e1b4b] shrink-0 animate-spin" style={{ animationDuration: '6s' }} />
                </button>
                <p className="text-[11px] md:text-xs text-yellow-300 font-black uppercase tracking-widest mt-2 flex items-center gap-1.5 animate-pulse">
                  <span>✨</span> Clique em JOGAR para Iniciar o Minigame <span>✨</span>
                </p>
              </div>
            </div>
          )}

          {/* SCREEN 1: STEP 1 - BASE SELECTION */}
          {currentStep === 1 && (
            <div id="screen-step-1" className="flex flex-col flex-grow justify-between gap-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[#fbbf24] font-black text-xs uppercase tracking-widest">
                      Etapa 1 de 4
                    </span>
                    <h2 className="text-xl md:text-2xl font-black text-white">
                      Escolha a Base do seu Açaí
                    </h2>
                  </div>
                  <span className="text-xs text-purple-300 font-semibold bg-[#2d1b4d] px-3 py-1 rounded-full border border-[#581c87]">
                    Selecione 1 opção
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {BASES.map((option) => {
                    const isSelected = selectedBase?.id === option.id;
                    return (
                      <button
                        key={option.id}
                        id={`option-base-${option.id}`}
                        onClick={() => handleSelectOption('base', option)}
                        className={`p-5 rounded-2xl text-left flex flex-col justify-between transition-all cursor-pointer relative overflow-hidden group ${
                          isSelected
                            ? 'bg-gradient-to-br from-[#7c3aed] to-[#581c87] border-2 border-[#fbbf24] shadow-[0_6px_20px_rgba(251,191,36,0.3)] scale-[1.02]'
                            : 'bg-[#2d1b4d] border-2 border-transparent hover:border-purple-400 hover:bg-[#36215c]'
                        }`}
                      >
                        {option.tag && (
                          <span
                            className={`self-start text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full mb-3 ${
                              isSelected
                                ? 'bg-[#fbbf24] text-[#1e1b4b]'
                                : 'bg-[#581c87] text-purple-200'
                            }`}
                          >
                            {option.tag}
                          </span>
                        )}
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-3xl filter drop-shadow">{option.icon}</span>
                          <div>
                            <h3 className="font-black text-base md:text-lg text-white leading-tight">
                              {option.name}
                            </h3>
                            <p className="text-[11px] text-[#fbbf24] font-bold tracking-tight mt-0.5">
                              {option.subtitle}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-end mt-2">
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              isSelected
                                ? 'border-[#fbbf24] bg-[#fbbf24] text-[#1e1b4b]'
                                : 'border-purple-500'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Button */}
              <button
                id="btn-next-step-1"
                disabled={!canProceed()}
                onClick={handleNextStep}
                className={`h-16 md:h-18 rounded-2xl flex items-center justify-center font-black text-xl md:text-2xl uppercase tracking-tight transition-all ${
                  canProceed()
                    ? 'bg-[#fbbf24] text-[#1e1b4b] shadow-[0_8px_0_0_#d97706] hover:translate-y-1 hover:shadow-[0_4px_0_0_#d97706] active:translate-y-2 cursor-pointer'
                    : 'bg-gray-700 text-gray-400 opacity-60 cursor-not-allowed'
                }`}
              >
                <span>AVANÇAR PARA OS CREMES →</span>
              </button>
            </div>
          )}

          {/* SCREEN 2: STEP 2 - CREMES ESPECIAIS */}
          {currentStep === 2 && (
            <div id="screen-step-2" className="flex flex-col flex-grow justify-between gap-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[#fbbf24] font-black text-xs uppercase tracking-widest">
                      Etapa 2 de 4
                    </span>
                    <h2 className="text-xl md:text-2xl font-black text-white">
                      Escolha o Creme Especial
                    </h2>
                  </div>
                  <span className="text-xs text-purple-300 font-semibold bg-[#2d1b4d] px-3 py-1 rounded-full border border-[#581c87]">
                    Cremosidade garantida
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {CREMES.map((option) => {
                    const isSelected = selectedCreme?.id === option.id;
                    return (
                      <button
                        key={option.id}
                        id={`option-creme-${option.id}`}
                        onClick={() => handleSelectOption('creme', option)}
                        className={`p-5 rounded-2xl text-left flex flex-col justify-between transition-all cursor-pointer relative overflow-hidden group ${
                          isSelected
                            ? 'bg-gradient-to-br from-[#7c3aed] to-[#581c87] border-2 border-[#fbbf24] shadow-[0_6px_20px_rgba(251,191,36,0.3)] scale-[1.02]'
                            : 'bg-[#2d1b4d] border-2 border-transparent hover:border-purple-400 hover:bg-[#36215c]'
                        }`}
                      >
                        {option.tag && (
                          <span
                            className={`self-start text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full mb-3 ${
                              isSelected
                                ? 'bg-[#fbbf24] text-[#1e1b4b]'
                                : 'bg-[#581c87] text-purple-200'
                            }`}
                          >
                            {option.tag}
                          </span>
                        )}
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-3xl filter drop-shadow">{option.icon}</span>
                          <div>
                            <h3 className="font-black text-base md:text-lg text-white leading-tight">
                              {option.name}
                            </h3>
                            <p className="text-[11px] text-[#fbbf24] font-bold tracking-tight mt-0.5">
                              {option.subtitle}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-end mt-2">
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              isSelected
                                ? 'border-[#fbbf24] bg-[#fbbf24] text-[#1e1b4b]'
                                : 'border-purple-500'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons: Back + Next */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    sfx.playClick();
                    setCurrentStep(1);
                  }}
                  className="h-16 md:h-18 px-5 rounded-2xl bg-[#2d1b4d] hover:bg-[#3d2466] border-2 border-[#581c87] font-black text-sm uppercase transition-all flex items-center justify-center"
                >
                  Voltar
                </button>
                <button
                  id="btn-next-step-2"
                  disabled={!canProceed()}
                  onClick={handleNextStep}
                  className={`flex-grow h-16 md:h-18 rounded-2xl flex items-center justify-center font-black text-xl md:text-2xl uppercase tracking-tight transition-all ${
                    canProceed()
                      ? 'bg-[#fbbf24] text-[#1e1b4b] shadow-[0_8px_0_0_#d97706] hover:translate-y-1 hover:shadow-[0_4px_0_0_#d97706] active:translate-y-2 cursor-pointer'
                      : 'bg-gray-700 text-gray-400 opacity-60 cursor-not-allowed'
                  }`}
                >
                  <span>AVANÇAR PARA FRUTAS →</span>
                </button>
              </div>
            </div>
          )}

          {/* SCREEN 3: STEP 3 - ACOMPANHAMENTOS E FRUTAS */}
          {currentStep === 3 && (
            <div id="screen-step-3" className="flex flex-col flex-grow justify-between gap-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[#fbbf24] font-black text-xs uppercase tracking-widest">
                      Etapa 3 de 4
                    </span>
                    <h2 className="text-xl md:text-2xl font-black text-white">
                      Frutas e Acompanhamentos
                    </h2>
                  </div>
                  <span className="text-xs text-purple-300 font-semibold bg-[#2d1b4d] px-3 py-1 rounded-full border border-[#581c87]">
                    Toque final crocante
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ACOMPANHAMENTOS.map((option) => {
                    const isSelected = selectedAcomp?.id === option.id;
                    return (
                      <button
                        key={option.id}
                        id={`option-acomp-${option.id}`}
                        onClick={() => handleSelectOption('acomp', option)}
                        className={`p-5 rounded-2xl text-left flex flex-col justify-between transition-all cursor-pointer relative overflow-hidden group ${
                          isSelected
                            ? 'bg-gradient-to-br from-[#7c3aed] to-[#581c87] border-2 border-[#fbbf24] shadow-[0_6px_20px_rgba(251,191,36,0.3)] scale-[1.02]'
                            : 'bg-[#2d1b4d] border-2 border-transparent hover:border-purple-400 hover:bg-[#36215c]'
                        }`}
                      >
                        {option.tag && (
                          <span
                            className={`self-start text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full mb-3 ${
                              isSelected
                                ? 'bg-[#fbbf24] text-[#1e1b4b]'
                                : 'bg-[#581c87] text-purple-200'
                            }`}
                          >
                            {option.tag}
                          </span>
                        )}
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-3xl filter drop-shadow">{option.icon}</span>
                          <div>
                            <h3 className="font-black text-base md:text-lg text-white leading-tight">
                              {option.name}
                            </h3>
                            <p className="text-[11px] text-[#fbbf24] font-bold tracking-tight mt-0.5">
                              {option.subtitle}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-end mt-2">
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              isSelected
                                ? 'border-[#fbbf24] bg-[#fbbf24] text-[#1e1b4b]'
                                : 'border-purple-500'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons: Back + Next */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    sfx.playClick();
                    setCurrentStep(2);
                  }}
                  className="h-16 md:h-18 px-5 rounded-2xl bg-[#2d1b4d] hover:bg-[#3d2466] border-2 border-[#581c87] font-black text-sm uppercase transition-all flex items-center justify-center"
                >
                  Voltar
                </button>
                <button
                  id="btn-next-step-3"
                  disabled={!canProceed()}
                  onClick={handleNextStep}
                  className={`flex-grow h-16 md:h-18 rounded-2xl flex items-center justify-center font-black text-xl md:text-2xl uppercase tracking-tight transition-all ${
                    canProceed()
                      ? 'bg-[#fbbf24] text-[#1e1b4b] shadow-[0_8px_0_0_#d97706] hover:translate-y-1 hover:shadow-[0_4px_0_0_#d97706] active:translate-y-2 cursor-pointer'
                      : 'bg-gray-700 text-gray-400 opacity-60 cursor-not-allowed'
                  }`}
                >
                  <span>PRÓXIMO: REQUISITOS DO BOMBOM! 🍬</span>
                </button>
              </div>
            </div>
          )}

          {/* SCREEN 4: STEP 4 - AS 2 CONTAS DO INSTA + OS 2 QUIOSQUES NO GOOGLE */}
          {currentStep === 4 && (
            <div id="screen-step-4" className="flex flex-col flex-grow justify-between gap-6">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-[#fbbf24] font-black text-xs uppercase tracking-widest">
                      Etapa 4 de 4 - Validação do Bônus
                    </span>
                    <h2 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
                      <span>Liberar Bombom Grátis</span>
                      <span className="text-xs bg-[#fbbf24] text-[#1e1b4b] font-black px-2.5 py-0.5 rounded-full">
                        {completedRequirementsCount}/4 Concluídos
                      </span>
                    </h2>
                  </div>
                  <span className="text-xs text-green-400 font-bold bg-green-950/60 px-3 py-1 rounded-full border border-green-500/40 flex items-center gap-1">
                    <Gift className="w-3.5 h-3.5" />
                    Bombom no Balcão
                  </span>
                </div>

                {/* Important Notice Box */}
                <div className="bg-gradient-to-r from-[#581c87] to-[#311042] border-2 border-[#fbbf24] rounded-2xl p-4 mb-4 shadow-lg">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#fbbf24] text-[#1e1b4b] flex items-center justify-center font-black shrink-0 text-sm">
                      🍬
                    </div>
                    <div>
                      <h4 className="font-black text-sm text-[#fbbf24] uppercase">
                        Regra de Retirada no Balcão
                      </h4>
                      <p className="text-xs text-purple-200 mt-0.5 leading-relaxed">
                        Para retirar seu <b>Bombom Grátis</b>, você deve <b>seguir as 2 contas no Instagram</b> e <b>avaliar os 2 quiosques no Google</b>. Clique nos botões abaixo para cumprir e validar:
                      </p>
                    </div>
                  </div>
                </div>

                {/* THE 4 INTERACTIVE REQUIREMENT CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  
                  {/* REQUIREMENT 1: INSTAGRAM OFICIAL */}
                  <div
                    id="req-card-insta-1"
                    className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                      followedInsta1
                        ? 'bg-emerald-950/40 border-emerald-400 text-white'
                        : 'bg-[#2d1b4d] border-purple-700/80 hover:border-pink-400'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 flex items-center justify-center text-white shrink-0 shadow-md">
                          <Instagram className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-black text-pink-400 uppercase">1. Instagram Oficial</span>
                            {followedInsta1 && <span className="text-[9px] bg-emerald-500 text-white font-black px-1.5 py-0.2 rounded">OK</span>}
                          </div>
                          <h4 className="font-black text-xs md:text-sm text-white">@acai_dahora</h4>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          sfx.playSelect();
                          setFollowedInsta1(!followedInsta1);
                        }}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                          followedInsta1 ? 'bg-emerald-500 border-emerald-400 text-white' : 'border-gray-500 text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </button>
                    </div>
                    <p className="text-[11px] text-purple-200 mb-3">
                      Perfil Oficial Açaí da Hora - Siga nossa página principal
                    </p>
                    <button
                      onClick={() => handleOpenInstagram(1)}
                      className={`w-full py-2.5 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        followedInsta1
                          ? 'bg-emerald-600/60 hover:bg-emerald-600 text-white border border-emerald-400'
                          : 'bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white shadow-md'
                      }`}
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      <span>{followedInsta1 ? '✓ Seguido no Instagram' : 'Seguir @acai_dahora'}</span>
                      <ExternalLink className="w-3 h-3 ml-1 opacity-70" />
                    </button>
                  </div>

                  {/* REQUIREMENT 2: INSTAGRAM PRAIA DO FRANCÊS */}
                  <div
                    id="req-card-insta-2"
                    className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                      followedInsta2
                        ? 'bg-emerald-950/40 border-emerald-400 text-white'
                        : 'bg-[#2d1b4d] border-purple-700/80 hover:border-pink-400'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 flex items-center justify-center text-white shrink-0 shadow-md">
                          <Instagram className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-black text-pink-400 uppercase">2. Instagram Praia do Francês</span>
                            {followedInsta2 && <span className="text-[9px] bg-emerald-500 text-white font-black px-1.5 py-0.2 rounded">OK</span>}
                          </div>
                          <h4 className="font-black text-xs md:text-sm text-white">@acaidahora.frances</h4>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          sfx.playSelect();
                          setFollowedInsta2(!followedInsta2);
                        }}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                          followedInsta2 ? 'bg-emerald-500 border-emerald-400 text-white' : 'border-gray-500 text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </button>
                    </div>
                    <p className="text-[11px] text-purple-200 mb-3">
                      Perfil Quiosque Praia do Francês - Siga o quiosque do Francês
                    </p>
                    <button
                      onClick={() => handleOpenInstagram(2)}
                      className={`w-full py-2.5 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        followedInsta2
                          ? 'bg-emerald-600/60 hover:bg-emerald-600 text-white border border-emerald-400'
                          : 'bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white shadow-md'
                      }`}
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      <span>{followedInsta2 ? '✓ Seguido no Instagram' : 'Seguir @acaidahora.frances'}</span>
                      <ExternalLink className="w-3 h-3 ml-1 opacity-70" />
                    </button>
                  </div>

                  {/* REQUIREMENT 3: GOOGLE KIOSK JATIÚCA (MACEIÓ) */}
                  <div
                    id="req-card-google-1"
                    className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                      reviewedGoogleKiosk1
                        ? 'bg-emerald-950/40 border-emerald-400 text-white'
                        : 'bg-[#2d1b4d] border-purple-700/80 hover:border-yellow-400'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-md">
                          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-black text-yellow-400 uppercase">3. Google Maps</span>
                            {reviewedGoogleKiosk1 && <span className="text-[9px] bg-emerald-500 text-white font-black px-1.5 py-0.2 rounded">OK</span>}
                          </div>
                          <h4 className="font-black text-xs md:text-sm text-white">Quiosque Jatiúca (Maceió)</h4>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          sfx.playSelect();
                          setReviewedGoogleKiosk1(!reviewedGoogleKiosk1);
                        }}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                          reviewedGoogleKiosk1 ? 'bg-emerald-500 border-emerald-400 text-white' : 'border-gray-500 text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </button>
                    </div>
                    <p className="text-[11px] text-purple-200 mb-3">
                      Avalie com 5 estrelas o quiosque da Jatiúca em Maceió
                    </p>
                    <button
                      onClick={() => handleOpenGoogleReview(1)}
                      className={`w-full py-2.5 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        reviewedGoogleKiosk1
                          ? 'bg-emerald-600/60 hover:bg-emerald-600 text-white border border-emerald-400'
                          : 'bg-[#059669] hover:bg-[#047857] text-white shadow-md'
                      }`}
                    >
                      <Star className="w-3.5 h-3.5 fill-white" />
                      <span>{reviewedGoogleKiosk1 ? '✓ Avaliado no Google' : 'Avaliar Quiosque Jatiúca ⭐'}</span>
                      <ExternalLink className="w-3 h-3 ml-1 opacity-70" />
                    </button>
                  </div>

                  {/* REQUIREMENT 4: GOOGLE KIOSK PRAIA DO FRANCÊS */}
                  <div
                    id="req-card-google-2"
                    className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                      reviewedGoogleKiosk2
                        ? 'bg-emerald-950/40 border-emerald-400 text-white'
                        : 'bg-[#2d1b4d] border-purple-700/80 hover:border-yellow-400'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-md">
                          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-black text-yellow-400 uppercase">4. Google Maps</span>
                            {reviewedGoogleKiosk2 && <span className="text-[9px] bg-emerald-500 text-white font-black px-1.5 py-0.2 rounded">OK</span>}
                          </div>
                          <h4 className="font-black text-xs md:text-sm text-white">Quiosque Praia do Francês</h4>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          sfx.playSelect();
                          setReviewedGoogleKiosk2(!reviewedGoogleKiosk2);
                        }}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                          reviewedGoogleKiosk2 ? 'bg-emerald-500 border-emerald-400 text-white' : 'border-gray-500 text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </button>
                    </div>
                    <p className="text-[11px] text-purple-200 mb-3">
                      Avalie com 5 estrelas o quiosque da Praia do Francês
                    </p>
                    <button
                      onClick={() => handleOpenGoogleReview(2)}
                      className={`w-full py-2.5 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        reviewedGoogleKiosk2
                          ? 'bg-emerald-600/60 hover:bg-emerald-600 text-white border border-emerald-400'
                          : 'bg-[#059669] hover:bg-[#047857] text-white shadow-md'
                      }`}
                    >
                      <Star className="w-3.5 h-3.5 fill-white" />
                      <span>{reviewedGoogleKiosk2 ? '✓ Avaliado no Google' : 'Avaliar Quiosque Francês ⭐'}</span>
                      <ExternalLink className="w-3 h-3 ml-1 opacity-70" />
                    </button>
                  </div>

                </div>
              </div>

              {/* Action Button: Finish */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    sfx.playClick();
                    setCurrentStep(3);
                  }}
                  className="h-16 md:h-18 px-5 rounded-2xl bg-[#2d1b4d] hover:bg-[#3d2466] border-2 border-[#581c87] font-black text-sm uppercase transition-all flex items-center justify-center"
                >
                  Voltar
                </button>
                <button
                  id="btn-finish-game"
                  onClick={handleNextStep}
                  className="flex-grow h-16 md:h-18 rounded-2xl flex items-center justify-center gap-2 font-black text-xl md:text-2xl uppercase tracking-tight transition-all bg-gradient-to-r from-[#fbbf24] via-[#f59e0b] to-[#d97706] text-[#1e1b4b] shadow-[0_8px_0_0_#b45309] hover:translate-y-1 hover:shadow-[0_4px_0_0_#b45309] active:translate-y-2 cursor-pointer"
                >
                  <Sparkles className="w-6 h-6 fill-[#1e1b4b]" />
                  <span>GERAR MEU CUPOM BOMBOM! 🎉</span>
                </button>
              </div>
            </div>
          )}

          {/* SCREEN 5: RESULT & REWARD SCREEN */}
          {currentStep === 5 && (
            <div
              id="screen-result"
              className="bg-[#2d1b4d] border-2 border-[#fbbf24] rounded-3xl p-5 md:p-8 flex flex-col justify-between flex-grow shadow-2xl relative overflow-hidden"
            >
              <div className="text-center mb-3">
                <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400 text-emerald-300 px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider mb-2">
                  <ShieldCheck className="w-4 h-4" />
                  Receita Salva & Voucher Gerado!
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-[#fbbf24] tracking-tight">
                  AÇAÍ PRONTO! 🏆
                </h2>
                <p className="text-xs md:text-sm text-purple-200 mt-0.5">
                  Parabéns, Mestre do Açaí! Conclua os 4 passos para retirar seu prêmio.
                </p>
              </div>

              {/* MANDATORY IN-PERSON NOTICE BANNER */}
              <div 
                id="in-person-notice-banner"
                className="bg-gradient-to-r from-amber-500/25 via-amber-400/20 to-orange-500/25 border-2 border-[#fbbf24] rounded-2xl p-3.5 md:p-4 mb-4 flex items-start md:items-center gap-3.5 shadow-xl text-left relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#fbbf24]/10 rounded-bl-full pointer-events-none" />
                <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-[#fbbf24] text-[#1e1b4b] flex items-center justify-center shrink-0 font-black text-xl shadow-md border-2 border-white">
                  📍
                </div>
                <div>
                  <h4 className="text-xs md:text-sm font-black text-[#fbbf24] uppercase tracking-wide flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-[#fbbf24] shrink-0" />
                    AVISO: RETIRADA EXCLUSIVAMENTE PRESENCIAL
                  </h4>
                  <p className="text-xs md:text-sm text-white font-medium leading-relaxed mt-0.5">
                    Para pegar o seu <b>Bombom Grátis 🍬</b>, você <b>deve estar presencialmente em um dos quiosques</b> (Jatiúca - Maceió ou Praia do Francês) e apresentar esta tela ao atendente no balcão!
                  </p>
                </div>
              </div>

              {/* VOUCHER / TICKET RECEIPT CARD */}
              <div className="bg-[#1e1b4b] border-2 border-dashed border-[#fbbf24] rounded-2xl p-4 md:p-6 mb-4 relative shadow-inner">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-purple-800/80 pb-4 mb-4">
                  <div>
                    <span className="text-[10px] font-black text-purple-300 uppercase tracking-widest">
                      Seu Cupom de Recompensa
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-2xl md:text-3xl font-black tracking-widest text-[#fbbf24] font-mono">
                        {voucherCode}
                      </span>
                      <button
                        onClick={copyVoucherToClipboard}
                        className="px-3 py-1 bg-[#581c87] hover:bg-[#7c3aed] text-xs font-bold rounded-lg flex items-center gap-1.5 transition-colors"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'Copiado!' : 'Copiar'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-[#2d1b4d] px-4 py-2 rounded-xl border border-purple-700">
                    <QrCode className="w-10 h-10 text-[#fbbf24]" />
                    <div className="text-left text-[11px]">
                      <p className="font-bold text-white uppercase">Validar no Balcão</p>
                      <p className="text-purple-300">Apresente este código</p>
                    </div>
                  </div>
                </div>

                {/* Summary Grid in Voucher */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-left mb-4">
                  <div className="bg-[#2d1b4d]/70 p-2.5 rounded-xl">
                    <span className="text-[10px] font-bold text-purple-400 uppercase block">1. Base</span>
                    <p className="text-xs font-black text-white truncate">{selectedBase?.name || 'Tradicional'}</p>
                  </div>
                  <div className="bg-[#2d1b4d]/70 p-2.5 rounded-xl">
                    <span className="text-[10px] font-bold text-purple-400 uppercase block">2. Creme</span>
                    <p className="text-xs font-black text-white truncate">{selectedCreme?.name || 'Ninho'}</p>
                  </div>
                  <div className="bg-[#2d1b4d]/70 p-2.5 rounded-xl">
                    <span className="text-[10px] font-bold text-purple-400 uppercase block">3. Frutas</span>
                    <p className="text-xs font-black text-white truncate">{selectedAcomp?.name || 'Completo'}</p>
                  </div>
                  <div className="bg-green-950/70 border border-green-500/40 p-2.5 rounded-xl">
                    <span className="text-[10px] font-bold text-green-400 uppercase block">Recompensa</span>
                    <p className="text-xs font-black text-green-300">🍬 1x Bombom Grátis</p>
                  </div>
                </div>

                {/* VERIFICATION CHECKLIST ON VOUCHER */}
                <div className="bg-[#2d1b4d] rounded-xl p-3.5 border border-[#fbbf24]/50">
                  <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-purple-800">
                    <span className="text-[11px] font-black text-[#fbbf24] uppercase flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#fbbf24]" />
                      Comprovantes para Apresentar no Balcão:
                    </span>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                      allRequirementsMet ? 'bg-emerald-500 text-white' : 'bg-yellow-500 text-black'
                    }`}>
                      {completedRequirementsCount}/4 Validados
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {/* Item 1 */}
                    <div
                      onClick={() => {
                        sfx.playClick();
                        setFollowedInsta1(!followedInsta1);
                      }}
                      className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${
                        followedInsta1 ? 'bg-emerald-950/40 text-emerald-300' : 'bg-[#1e1b4b] text-gray-300 hover:text-white'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        followedInsta1 ? 'bg-emerald-500 text-white' : 'border border-gray-500'
                      }`}>
                        {followedInsta1 ? '✓' : ''}
                      </div>
                      <span className="text-[11px] font-semibold">1. Seguir <b>@acai_dahora</b> (Oficial)</span>
                    </div>

                    {/* Item 2 */}
                    <div
                      onClick={() => {
                        sfx.playClick();
                        setFollowedInsta2(!followedInsta2);
                      }}
                      className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${
                        followedInsta2 ? 'bg-emerald-950/40 text-emerald-300' : 'bg-[#1e1b4b] text-gray-300 hover:text-white'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        followedInsta2 ? 'bg-emerald-500 text-white' : 'border border-gray-500'
                      }`}>
                        {followedInsta2 ? '✓' : ''}
                      </div>
                      <span className="text-[11px] font-semibold">2. Seguir <b>@acaidahora.frances</b></span>
                    </div>

                    {/* Item 3 */}
                    <div
                      onClick={() => {
                        sfx.playClick();
                        setReviewedGoogleKiosk1(!reviewedGoogleKiosk1);
                      }}
                      className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${
                        reviewedGoogleKiosk1 ? 'bg-emerald-950/40 text-emerald-300' : 'bg-[#1e1b4b] text-gray-300 hover:text-white'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        reviewedGoogleKiosk1 ? 'bg-emerald-500 text-white' : 'border border-gray-500'
                      }`}>
                        {reviewedGoogleKiosk1 ? '✓' : ''}
                      </div>
                      <span className="text-[11px] font-semibold">3. Avaliar Google <b>Quiosque Jatiúca (Maceió)</b></span>
                    </div>

                    {/* Item 4 */}
                    <div
                      onClick={() => {
                        sfx.playClick();
                        setReviewedGoogleKiosk2(!reviewedGoogleKiosk2);
                      }}
                      className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${
                        reviewedGoogleKiosk2 ? 'bg-emerald-950/40 text-emerald-300' : 'bg-[#1e1b4b] text-gray-300 hover:text-white'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        reviewedGoogleKiosk2 ? 'bg-emerald-500 text-white' : 'border border-gray-500'
                      }`}>
                        {reviewedGoogleKiosk2 ? '✓' : ''}
                      </div>
                      <span className="text-[11px] font-semibold">4. Avaliar Google <b>Quiosque Praia do Francês</b></span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 bg-gradient-to-r from-amber-500/15 via-[#fbbf24]/20 to-amber-500/15 border-2 border-[#fbbf24]/50 rounded-xl p-3 text-center text-xs text-[#fbbf24] font-bold shadow-md">
                  🏪 <b>Validação Presencial no Balcão:</b> Para retirar o Bombom Grátis, compareça <u>pessoalmente</u> a um dos quiosques oficiais do Açaí da Hora e apresente esta tela com os 4 comprovantes validados ao nosso atendente!
                </div>
              </div>

              {/* DUAL UNITS REVIEW BLOCK */}
              <div className="bg-[#1e1b4b]/90 border-2 border-emerald-500/60 rounded-2xl p-4 mb-4 shadow-xl">
                <div className="flex items-center justify-between mb-3 border-b border-purple-800/80 pb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center font-bold text-sm shadow">
                      ⭐
                    </div>
                    <div>
                      <h4 className="font-black text-xs md:text-sm text-white uppercase tracking-wide">
                        Avalie as Duas Unidades no Google
                      </h4>
                      <p className="text-[11px] text-purple-200">
                        Deixe 5 estrelas em cada quiosque para fortalecer nosso atendimento!
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] bg-[#fbbf24] text-[#1e1b4b] font-black px-2 py-0.5 rounded-full uppercase shrink-0">
                    2 Unidades
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {/* Unidade 1: Jatiúca */}
                  <button
                    onClick={() => handleOpenGoogleReview(1)}
                    className={`p-3 rounded-xl border-2 font-black text-xs uppercase tracking-wider flex items-center justify-between gap-2 transition-all cursor-pointer shadow-md ${
                      reviewedGoogleKiosk1
                        ? 'bg-emerald-700/50 border-emerald-400 text-white'
                        : 'bg-emerald-600 hover:bg-emerald-500 border-emerald-300 text-white hover:scale-[1.02]'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <Star className="w-4 h-4 fill-yellow-300 text-yellow-300 shrink-0" />
                      <span className="truncate">1. Quiosque Jatiúca (Maceió)</span>
                    </div>
                    <span className="text-[10px] bg-black/30 px-2 py-0.5 rounded-md shrink-0">
                      {reviewedGoogleKiosk1 ? '✓ Avaliado' : 'Avaliar 5★'}
                    </span>
                  </button>

                  {/* Unidade 2: Praia do Francês */}
                  <button
                    onClick={() => handleOpenGoogleReview(2)}
                    className={`p-3 rounded-xl border-2 font-black text-xs uppercase tracking-wider flex items-center justify-between gap-2 transition-all cursor-pointer shadow-md ${
                      reviewedGoogleKiosk2
                        ? 'bg-emerald-700/50 border-emerald-400 text-white'
                        : 'bg-emerald-600 hover:bg-emerald-500 border-emerald-300 text-white hover:scale-[1.02]'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <Star className="w-4 h-4 fill-yellow-300 text-yellow-300 shrink-0" />
                      <span className="truncate">2. Quiosque Praia do Francês</span>
                    </div>
                    <span className="text-[10px] bg-black/30 px-2 py-0.5 rounded-md shrink-0">
                      {reviewedGoogleKiosk2 ? '✓ Avaliado' : 'Avaliar 5★'}
                    </span>
                  </button>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  id="btn-view-menu-external"
                  href={CARDAPIO_2_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 border-2 border-[#93c5fd] rounded-2xl font-black text-xs uppercase transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer text-white"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Cardápio 2.0 Oficial</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>

                <button
                  id="btn-order-ifood"
                  onClick={() => {
                    sfx.playClick();
                    window.open('https://www.ifood.com.br', '_blank');
                  }}
                  className="p-3.5 bg-[#dc2626] hover:bg-[#b91c1c] border-2 border-[#fca5a5] rounded-2xl font-black text-xs uppercase transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Pedir no iFood</span>
                </button>

                <button
                  id="btn-open-menu-modal"
                  onClick={() => {
                    sfx.playClick();
                    setShowMenuModal(true);
                  }}
                  className="p-3.5 bg-[#581c87] hover:bg-[#6b21a8] border-2 border-[#c084fc] rounded-2xl font-black text-xs uppercase transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#fbbf24]" />
                  <span>Resumo do Cardápio</span>
                </button>
              </div>

              {/* Restart Game Option */}
              <div className="text-center mt-3">
                <button
                  onClick={handleRestart}
                  className="text-xs text-purple-300 hover:text-white font-bold flex items-center justify-center gap-1.5 mx-auto transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Montar Outra Combinação</span>
                </button>
              </div>
            </div>
          )}
        </section>

        {/* RIGHT COLUMN: LIVE BOWL VISUALIZER & ORDER SUMMARY */}
        <aside
          id="bowl-summary-sidebar"
          className="w-full lg:w-72 xl:w-80 bg-[#fbbf24] rounded-3xl p-1 flex flex-col shadow-2xl shrink-0"
        >
          <div className="bg-[#311042] h-full rounded-[22px] p-5 flex flex-col justify-between">
            {/* Header */}
            <div>
              <div className="text-center border-b border-purple-800 pb-3 mb-4">
                <h3 className="font-black text-xl italic text-[#fbbf24] tracking-tight flex items-center justify-center gap-1.5">
                  <span>SUA TIGELA</span>
                </h3>
                <p className="text-[10px] uppercase tracking-widest text-purple-300 font-bold">
                  Resumo em Tempo Real
                </p>
              </div>

              {/* Interactive Visual Bowl Graphics */}
              <div className="bg-[#1e1b4b] rounded-2xl p-4 border border-[#581c87] mb-4 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="w-32 h-24 relative flex items-end justify-center">
                  {/* Bowl Base Shape */}
                  <div className="w-28 h-14 bg-gradient-to-t from-[#581c87] to-[#7c3aed] rounded-b-full border-2 border-[#fbbf24] relative shadow-inner overflow-hidden flex flex-col justify-end items-center">
                    
                    {/* Layer 1: Base Açaí */}
                    <div
                      className="w-full transition-all duration-500 rounded-b-full flex items-center justify-center text-xs"
                      style={{
                        height: selectedBase ? '75%' : '20%',
                        backgroundColor: selectedBase?.color || '#3b0764'
                      }}
                    >
                      <span className="text-[10px] opacity-40 font-mono">
                        {selectedBase ? 'AÇAÍ' : 'VAZIO'}
                      </span>
                    </div>

                    {/* Layer 2: Creme overlay */}
                    {selectedCreme && (
                      <div className="absolute top-2 left-2 right-2 h-3 bg-gradient-to-r from-[#fef08a] to-[#fde047] rounded-full opacity-80 animate-pulse" />
                    )}

                    {/* Layer 3: Toppings icons on top */}
                    {selectedAcomp && (
                      <div className="absolute -top-1 flex gap-1 text-xs">
                        <span>🍓</span>
                        <span>🍌</span>
                        <span>🥜</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="text-center mt-2">
                  <span className="text-[10px] font-black uppercase text-[#fbbf24]">
                    {selectedBase ? 'Tigela 500ml Personalizada' : 'Aguardando Ingredientes'}
                  </span>
                </div>
              </div>

              {/* Ingredients List */}
              <div className="space-y-3.5 text-left">
                {/* 1. Base */}
                <div className="space-y-0.5 border-b border-purple-900/60 pb-2">
                  <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider block">
                    1. Base
                  </span>
                  {selectedBase ? (
                    <div className="flex items-center gap-1.5 text-xs font-black text-white">
                      <span>{selectedBase.icon}</span>
                      <span className="truncate">{selectedBase.name}</span>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-500 italic">Não selecionado</p>
                  )}
                </div>

                {/* 2. Cremes */}
                <div className="space-y-0.5 border-b border-purple-900/60 pb-2">
                  <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider block">
                    2. Cremes
                  </span>
                  {selectedCreme ? (
                    <div className="flex items-center gap-1.5 text-xs font-black text-white">
                      <span>{selectedCreme.icon}</span>
                      <span className="truncate">{selectedCreme.name}</span>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-500 italic">Aguardando escolha...</p>
                  )}
                </div>

                {/* 3. Frutas/Crocantes */}
                <div className="space-y-0.5 border-b border-purple-900/60 pb-2">
                  <span className="text-[10px] font-bold text-[#fbbf24] uppercase tracking-wider block">
                    3. Frutas & Crocantes
                  </span>
                  {selectedAcomp ? (
                    <div className="flex items-center gap-1.5 text-xs font-black text-white">
                      <span>{selectedAcomp.icon}</span>
                      <span className="truncate">{selectedAcomp.name}</span>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-500 italic">Aguardando escolha...</p>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Bonus Badge */}
            <div className="mt-4 bg-purple-950/90 rounded-2xl p-3 text-center border border-purple-700/80">
              <p className="text-[10px] font-black text-purple-300 uppercase mb-1 flex items-center justify-center gap-1">
                <Sparkles className="w-3 h-3 text-[#fbbf24]" />
                Recompensa do Jogo
              </p>
              <p className="text-xs md:text-sm font-black text-emerald-400 italic">
                🍬 1x BOMBOM GRÁTIS
              </p>
              <p className="text-[9px] text-[#fbbf24] font-bold mt-0.5">
                {allRequirementsMet ? '✓ 4 Requisitos Cumpridos!' : 'Requer 2 Instas + 2 Avaliações'}
              </p>
            </div>
          </div>
        </aside>
      </main>

      {/* FLOATING STICKY "JOGAR" BUTTON THAT ACCOMPANIES SCROLL ON STEP 0 */}
      {currentStep === 0 && (
        <div 
          id="sticky-floating-play-container"
          className="fixed bottom-14 md:bottom-16 left-0 right-0 z-40 px-4 pointer-events-none flex justify-center"
        >
          <div className="pointer-events-auto w-full max-w-sm sm:max-w-md">
            <button
              id="btn-sticky-floating-play"
              onClick={handleStart}
              className="w-full py-3.5 md:py-4 px-6 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-[#1e1b4b] rounded-2xl flex items-center justify-center gap-3 font-black text-xl md:text-2xl border-2 border-white animate-btn-pulse-glow hover:brightness-110 active:scale-95 transition-all uppercase tracking-tight shadow-2xl relative overflow-hidden cursor-pointer"
            >
              {/* Glossy Diagonal Shine Sweep */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/75 to-transparent w-full h-full animate-btn-shine pointer-events-none" />
              
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-xl bg-[#1e1b4b] text-[#fbbf24] flex items-center justify-center shrink-0 shadow-md">
                <Play className="w-5 h-5 md:w-6 md:h-6 fill-[#fbbf24] ml-0.5" />
              </div>
              <span className="tracking-wide drop-shadow">JOGAR</span>
              <Sparkles className="w-6 h-6 text-[#1e1b4b] fill-[#1e1b4b] shrink-0" />
            </button>
          </div>
        </div>
      )}

      {/* FOOTER WITH KIOSK INFORMATION */}
      <footer
        id="main-game-footer"
        className="h-12 bg-[#fbbf24] text-[#1e1b4b] flex items-center justify-center gap-3 md:gap-8 px-4 shrink-0 font-black text-[11px] md:text-xs uppercase tracking-tight overflow-x-auto"
      >
        <a 
          href={INSTAGRAM_OFICIAL_URL} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-1 shrink-0 hover:underline cursor-pointer"
        >
          <Store className="w-3.5 h-3.5" />
          Quiosque Jatiúca - Maceió (@acai_dahora)
        </a>
        <span className="opacity-40">|</span>
        <a 
          href={INSTAGRAM_FRANCES_URL} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-1 shrink-0 hover:underline cursor-pointer"
        >
          <Store className="w-3.5 h-3.5" />
          Quiosque Praia do Francês (@acaidahora.frances)
        </a>
        <span className="opacity-40">|</span>
        <span className="flex items-center gap-1 text-[#581c87] shrink-0">
          <Star className="w-3.5 h-3.5 fill-[#581c87]" />
          5.0 no Google Maps
        </span>
      </footer>

      {/* CARDÁPIO 2.0 MODAL */}
      {showMenuModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#2d1b4d] border-2 border-[#fbbf24] rounded-3xl max-w-lg w-full p-6 text-white shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-purple-800 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#fbbf24] text-[#1e1b4b] flex items-center justify-center font-black">
                  📖
                </div>
                <h3 className="font-black text-xl text-[#fbbf24]">Cardápio 2.0 - Açaí da Hora</h3>
              </div>
              <button
                onClick={() => setShowMenuModal(false)}
                className="w-8 h-8 rounded-full bg-purple-900 text-gray-300 hover:text-white flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              <div className="bg-[#1e1b4b] p-3 rounded-xl border border-purple-800">
                <div className="flex justify-between font-bold text-sm text-[#fbbf24]">
                  <span>Copos de Açaí Tradicional</span>
                  <span>A partir de R$ 14,90</span>
                </div>
                <p className="text-xs text-gray-300 mt-1">
                  Opções de 300ml, 500ml e 700ml com até 4 acompanhamentos livres.
                </p>
              </div>

              <div className="bg-[#1e1b4b] p-3 rounded-xl border border-purple-800">
                <div className="flex justify-between font-bold text-sm text-emerald-400">
                  <span>Linha Zero & Fit</span>
                  <span>A partir de R$ 16,90</span>
                </div>
                <p className="text-xs text-gray-300 mt-1">
                  Açaí puro zero açúcar, adoçado naturalmente com frutas ou stevia.
                </p>
              </div>

              <div className="bg-[#1e1b4b] p-3 rounded-xl border border-purple-800">
                <div className="flex justify-between font-bold text-sm text-[#fbbf24]">
                  <span>Barcas e Taças Gourmet</span>
                  <span>A partir de R$ 29,90</span>
                </div>
                <p className="text-xs text-gray-300 mt-1">
                  Para dividir! Camadas exageradas de Ninho, Nutella, morango e bombons.
                </p>
              </div>

              <div className="bg-[#1e1b4b] p-3 rounded-xl border border-purple-800">
                <div className="flex justify-between font-bold text-sm text-pink-400">
                  <span>Milkshakes & Sucos Especiais</span>
                  <span>A partir de R$ 12,90</span>
                </div>
                <p className="text-xs text-gray-300 mt-1">
                  Batidos na hora com polpa fresca e sorvetes artesanais.
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <a
                href={CARDAPIO_2_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black rounded-xl uppercase text-xs transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Abrir Cardápio 2.0 Oficial</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
              <button
                onClick={() => {
                  window.open('https://www.ifood.com.br', '_blank');
                  setShowMenuModal(false);
                }}
                className="flex-1 py-3 bg-[#fbbf24] text-[#1e1b4b] font-black rounded-xl uppercase text-xs hover:bg-yellow-400 transition-colors"
              >
                Pedir no iFood
              </button>
              <button
                onClick={() => setShowMenuModal(false)}
                className="px-4 py-3 bg-purple-900 font-bold rounded-xl text-xs hover:bg-purple-800 transition-colors cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DUAL GOOGLE REVIEW MODAL (JATIÚCA & PRAIA DO FRANCÊS) */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#2d1b4d] border-2 border-emerald-400 rounded-3xl max-w-md w-full p-6 text-white shadow-2xl relative">
            <div className="text-center mb-4">
              <div className="w-12 h-12 bg-emerald-500 rounded-2xl mx-auto flex items-center justify-center text-2xl mb-2 shadow-lg">
                ⭐
              </div>
              <h3 className="font-black text-xl text-white">
                Avaliação no Google Maps
              </h3>
              <p className="text-xs text-purple-200 mt-1">
                {reviewTargetKiosk === 1 ? 'Quiosque Jatiúca (Maceió)' : 'Quiosque Praia do Francês'}
              </p>
            </div>

            {/* Kiosk Switcher Tabs */}
            <div className="flex gap-2 mb-4 bg-[#1e1b4b] p-1 rounded-xl border border-purple-800">
              <button
                onClick={() => {
                  sfx.playClick();
                  setReviewTargetKiosk(1);
                }}
                className={`flex-1 py-2 rounded-lg text-xs font-black uppercase transition-all ${
                  reviewTargetKiosk === 1
                    ? 'bg-[#fbbf24] text-[#1e1b4b] shadow-md'
                    : 'text-purple-300 hover:text-white'
                }`}
              >
                Jatiúca (Maceió)
              </button>
              <button
                onClick={() => {
                  sfx.playClick();
                  setReviewTargetKiosk(2);
                }}
                className={`flex-1 py-2 rounded-lg text-xs font-black uppercase transition-all ${
                  reviewTargetKiosk === 2
                    ? 'bg-[#fbbf24] text-[#1e1b4b] shadow-md'
                    : 'text-purple-300 hover:text-white'
                }`}
              >
                Praia do Francês
              </button>
            </div>

            <div className="space-y-4">
              {/* Direct Open Link on Google */}
              <a
                href={reviewTargetKiosk === 1 ? GOOGLE_REVIEW_JATIUCA_URL : GOOGLE_REVIEW_FRANCES_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (reviewTargetKiosk === 1) setReviewedGoogleKiosk1(true);
                  if (reviewTargetKiosk === 2) setReviewedGoogleKiosk2(true);
                }}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer text-white"
              >
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>Abrir Google Maps e Avaliar 5★</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              {/* Interactive Star Rating */}
              <div className="text-center bg-[#1e1b4b]/60 p-3 rounded-2xl border border-purple-800/60">
                <p className="text-xs font-bold text-yellow-300 uppercase mb-1">Sua nota de satisfação:</p>
                <div className="flex justify-center gap-2 py-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => {
                        sfx.playClick();
                        setRatingStars(star);
                      }}
                      className="text-3xl transition-transform hover:scale-125 cursor-pointer"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          star <= ratingStars
                            ? 'text-[#fbbf24] fill-[#fbbf24]'
                            : 'text-gray-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-[#1e1b4b] p-3 rounded-xl border border-purple-800">
                <textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder={`Deixe seu elogio para o ${reviewTargetKiosk === 1 ? 'Quiosque Jatiúca' : 'Quiosque Praia do Francês'}...`}
                  rows={2}
                  className="w-full bg-transparent text-xs text-white placeholder-gray-500 focus:outline-none resize-none"
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleConfirmGoogleReview}
                  className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-600 font-black rounded-xl text-xs uppercase tracking-wider text-white transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Validar e Salvar Avaliação</span>
                </button>
                <button
                  onClick={() => setShowReviewModal(false)}
                  className="px-4 py-3 bg-purple-900 font-bold rounded-xl text-xs hover:bg-purple-800 transition-colors cursor-pointer"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
