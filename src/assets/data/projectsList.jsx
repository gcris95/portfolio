import tesi from '../tesi.webp';
import minqr from '../minqr.webp';
import breath from '../breath.webp';
import se4son from '../se4son.webp';
import smartmeter from '../smartmeter.webp';
import wikiscroller from '../wikiscroller.webp';

export const projects = [
    {
        title: 'Wikiscroll',
        date: '2026',
        descriptionEng: 'A web application for exploring and interacting with Wikipedia articles through a scrollable tiktok-like interface, providing an engaging way to browse curiosities and information.',
        descriptionIt: "Un'applicazione web per esplorare e interagire con gli articoli di Wikipedia attraverso un'interfaccia scrollabile simile a TikTok, offrendo un modo coinvolgente per navigare tra curiosità e informazioni.",
        tags: ['JavaScript', 'React', 'Tailwind CSS', 'Wikipedia API', 'Web Development'],
        image: wikiscroller,
        demo: 'https://wikiscroller.netlify.app/',
        href: 'https://github.com/gcris95/wikiscroll'
    },
    {
        title: 'GenGram — Procedural Dungeon Generator',
        date: '2025',
        descriptionEng: 'A procedural dungeon generator that uses genetic algorithms and shape grammar to generate dungeons in real-time during the game or in the development phase to support rapid prototyping.',
        descriptionIt: 'Un generatore di dungeon procedurale che utilizza algoritmi genetici e grammar shape per generare dungeon in tempo reale durante il gioco o in fase di sviluppo per supportare la prototipazione.',
        tags: ['C#', 'Genetic Algorithms', 'Shape Grammar', 'AI', 'Unity', 'PCG'],
        image: tesi,
        demo: '',
        href: 'https://github.com/gcris95/GenGram'
    },
    {
        title: 'MiniQR',
        date: '2025',
        descriptionEng: "My first react app, a minimalistic web application that allows users to generate QR codes from a string.",
        descriptionIt: "La mia prima applicazione in react, un'applicazione web minimalista che consente agli utenti di generare codici QR da una stringa.",
        tags: ['React', 'CSS'],
        image: minqr,
        demo: 'https://react-simple-qrcode-generator.netlify.app/',
        href: 'https://react-simple-qrcode-generator.netlify.app/'
        // href: 'https://github.com/gcris95/react-qrcode-generator'
    },
    {
        title: 'Breathflow',
        date: '2023',
        descriptionEng: "An application which estimates the breathing rate of a subject from a video using Eulerian Video Magnification, Optical Flow algorithm and signal processing algorithms.",
        descriptionIt: "Un applicazione che stima la frequenza respiratoria di un soggetto tramite video, usando l'Eulerian Video Magnification, Optical Flow e algoritmi di analisi dei segnali.",
        tags: ['Python', 'Optical flow', 'EVM', 'PCA', 'ICA'],
        image: breath,
        demo: '',
        href: 'https://github.com/gcris95/Breathing-rate-estimator'
    },
    {
        title: 'SE4SON',
        date: '2021',
        descriptionEng: 'An interactive 3D graphics demo. It features a natural scene that can be explored from a first-person perspective, with changing seasons and weather conditions.',
        descriptionIt: 'Una demo interattiva di grafica 3D. Presenta una scena naturale che può essere esplorata da una prospettiva in prima persona, con stagioni e condizioni meteorologiche che cambiano.',
        tags: ['C++', 'OpenGL', 'Low-Level Graphics', 'Graphics Programming'],
        image: se4son,
        demo: '',
        href: 'https://github.com/gcris95/SE4SON'
    },
    {
        title: 'Distributed Smart Meter',
        date: '2020',
        descriptionEng: "A simulation of a smart meter network for a condominium that combines a centralized REST service for data persistence and statistics with a P2P ring to aggregate consumption, manage dynamic connections, and coordinate consumption peaks using tokens.",
        descriptionIt: "Una simulazione di una rete di contatori intelligenti per un condominio che combina un servizio REST centralizzato per la persistenza dei dati e le statistiche con un anello P2P per aggregare il consumo, gestire le connessioni dinamiche e coordinare i picchi di consumo utilizzando token.",
        tags: ['Java', 'P2P', 'REST API', 'Distributed Systems', 'Networking', 'Network Topology', ],
        image: smartmeter,
        demo: '',
        href: 'https://github.com/gcris95/Distributed-Smart-Meter-Simulator'
    }
];