import { createContext, useContext } from 'react';

interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}

const translations: Translations = {
  en: {
    // MenuBar
    'file': 'File',
    'flexiStudio': 'FlexiStudio',
    'settings': 'Settings',
    'view': 'View',
    'newProject': 'New Project',
    'saveProject': 'Save Project',
    'saveAs': 'Save As...',
    'exportVideo': 'Export Video',
    'exportAudio': 'Export Audio',
    'exit': 'Exit',
    
    // Layouts
    'layout1': 'Layout 1: Default',
    'layout2': 'Layout 2: Centered Controls',
    'layout3': 'Layout 3: Split Sides',
    'layout4': 'Layout 4: Compact View',
    'layout5': 'Layout 5: Producer Mode',
    'showGrid': 'Show Grid',
    'showSafeAreas': 'Show Safe Areas',
    'alwaysOnTop': 'Always on Top',
    'resetToDefaultLayout': 'Reset to Default Layout',
    'customLayout': 'Custom Layout',
    
    // Controls
    'startRecording': 'Start Recording',
    'stopRecording': 'Stop Recording',
    'pauseRecording': 'Pause Recording',
    'resumeRecording': 'Resume Recording',
    'allAudioOn': 'All Audio: ON',
    'allAudioOff': 'All Audio: OFF',
    
    // Panels
    'controls': 'Controls',
    'sources': 'Sources',
    'audioMixer': 'Audio Mixer',
    'microphone': 'Microphone',
    
    // Settings
    'generalSettings': 'General Settings',
    'outputSettings': 'Output Settings',
    'audioSettings': 'Audio Settings',
    'videoSettings': 'Video Settings',
    'hotkeySettings': 'Hotkey Settings',
    'advancedSettings': 'Advanced Settings',
    
    // FlexiStudio Mode
    'enableFlexiStudio': 'Enable FlexiStudio Mode',
    'disableFlexiStudio': 'Disable FlexiStudio Mode',
    'saveCustomLayout': 'Save Custom Layout',
    'loadCustomLayout': 'Load Custom Layout',
    'resetLayout': 'Reset Layout',
    'flexiStudioMode': 'FlexiStudio Mode',
    
    // Common
    'ok': 'OK',
    'cancel': 'Cancel',
    'save': 'Save',
    'close': 'Close',
    'proceed': 'Proceed',
    'continue': 'Continue',
  },
  es: {
    // MenuBar
    'file': 'Archivo',
    'flexiStudio': 'FlexiStudio',
    'settings': 'Configuración',
    'view': 'Ver',
    'newProject': 'Nuevo Proyecto',
    'saveProject': 'Guardar Proyecto',
    'saveAs': 'Guardar Como...',
    'exportVideo': 'Exportar Video',
    'exportAudio': 'Exportar Audio',
    'exit': 'Salir',
    
    // Layouts
    'layout1': 'Diseño 1: Predeterminado',
    'layout2': 'Diseño 2: Controles Centrados',
    'layout3': 'Diseño 3: Lados Divididos',
    'layout4': 'Diseño 4: Vista Compacta',
    'layout5': 'Diseño 5: Modo Productor',
    'showGrid': 'Mostrar Cuadrícula',
    'showSafeAreas': 'Mostrar Áreas Seguras',
    'alwaysOnTop': 'Siempre Encima',
    'resetToDefaultLayout': 'Restablecer Diseño Predeterminado',
    'customLayout': 'Diseño Personalizado',
    
    // Controls
    'startRecording': 'Iniciar Grabación',
    'stopRecording': 'Detener Grabación',
    'pauseRecording': 'Pausar Grabación',
    'resumeRecording': 'Reanudar Grabación',
    'allAudioOn': 'Todo Audio: ENCENDIDO',
    'allAudioOff': 'Todo Audio: APAGADO',
    
    // Panels
    'controls': 'Controles',
    'sources': 'Fuentes',
    'audioMixer': 'Mezclador de Audio',
    'microphone': 'Micrófono',
    
    // Settings
    'generalSettings': 'Configuración General',
    'outputSettings': 'Configuración de Salida',
    'audioSettings': 'Configuración de Audio',
    'videoSettings': 'Configuración de Video',
    'hotkeySettings': 'Configuración de Teclas',
    'advancedSettings': 'Configuración Avanzada',
    
    // FlexiStudio Mode
    'enableFlexiStudio': 'Activar Modo FlexiStudio',
    'disableFlexiStudio': 'Desactivar Modo FlexiStudio',
    'saveCustomLayout': 'Guardar Diseño Personalizado',
    'loadCustomLayout': 'Cargar Diseño Personalizado',
    'resetLayout': 'Restablecer Diseño',
    'flexiStudioMode': 'Modo FlexiStudio',
    
    // Common
    'ok': 'Aceptar',
    'cancel': 'Cancelar',
    'save': 'Guardar',
    'close': 'Cerrar',
    'proceed': 'Continuar',
    'continue': 'Continuar',
  },
  fr: {
    // MenuBar
    'file': 'Fichier',
    'profile': 'Profil',
    'settings': 'Paramètres',
    'view': 'Affichage',
    'newProject': 'Nouveau Projet',
    'saveProject': 'Sauvegarder Projet',
    'saveAs': 'Sauvegarder Sous...',
    'exportVideo': 'Exporter Vidéo',
    'exportAudio': 'Exporter Audio',
    'exit': 'Quitter',
    
    // Layouts
    'layout1': 'Disposition 1: Par Défaut',
    'layout2': 'Disposition 2: Contrôles Centrés',
    'layout3': 'Disposition 3: Côtés Divisés',
    'layout4': 'Disposition 4: Vue Compacte',
    'layout5': 'Disposition 5: Mode Producteur',
    'showGrid': 'Afficher Grille',
    'showSafeAreas': 'Afficher Zones Sûres',
    'alwaysOnTop': 'Toujours au Premier Plan',
    'resetToDefaultLayout': 'Réinitialiser à la Disposition Par Défaut',
    'customLayout': 'Disposition Personnalisée',
    
    // Controls
    'startRecording': 'Démarrer Enregistrement',
    'stopRecording': 'Arrêter Enregistrement',
    'pauseRecording': 'Pause Enregistrement',
    'resumeRecording': 'Reprendre Enregistrement',
    'allAudioOn': 'Tout Audio: ACTIVÉ',
    'allAudioOff': 'Tout Audio: DÉSACTIVÉ',
    
    // Panels
    'controls': 'Contrôles',
    'sources': 'Sources',
    'audioMixer': 'Mixeur Audio',
    'microphone': 'Microphone',
    
    // Settings
    'generalSettings': 'Paramètres Généraux',
    'outputSettings': 'Paramètres de Sortie',
    'audioSettings': 'Paramètres Audio',
    'videoSettings': 'Paramètres Vidéo',
    'hotkeySettings': 'Paramètres Raccourcis',
    'advancedSettings': 'Paramètres Avancés',
    
    // Common
    'ok': 'OK',
    'cancel': 'Annuler',
    'save': 'Sauvegarder',
    'close': 'Fermer',
    'proceed': 'Continuer',
    'continue': 'Continuer',
  },
  de: {
    // MenuBar
    'file': 'Datei',
    'profile': 'Profil',
    'settings': 'Einstellungen',
    'view': 'Ansicht',
    'newProject': 'Neues Projekt',
    'saveProject': 'Projekt Speichern',
    'saveAs': 'Speichern Unter...',
    'exportVideo': 'Video Exportieren',
    'exportAudio': 'Audio Exportieren',
    'exit': 'Beenden',
    
    // Layouts
    'layout1': 'Layout 1: Standard',
    'layout2': 'Layout 2: Zentrierte Steuerung',
    'layout3': 'Layout 3: Geteilte Seiten',
    'layout4': 'Layout 4: Kompakte Ansicht',
    'layout5': 'Layout 5: Produzenten-Modus',
    'showGrid': 'Raster Anzeigen',
    'showSafeAreas': 'Sichere Bereiche Anzeigen',
    'alwaysOnTop': 'Immer im Vordergrund',
    'resetToDefaultLayout': 'Zurücksetzen auf Standardlayout',
    'customLayout': 'Benutzerdefiniertes Layout',
    
    // Controls
    'startRecording': 'Aufnahme Starten',
    'stopRecording': 'Aufnahme Stoppen',
    'pauseRecording': 'Aufnahme Pausieren',
    'resumeRecording': 'Aufnahme Fortsetzen',
    'allAudioOn': 'Alles Audio: EIN',
    'allAudioOff': 'Alles Audio: AUS',
    
    // Panels
    'controls': 'Steuerung',
    'sources': 'Quellen',
    'audioMixer': 'Audio-Mixer',
    'microphone': 'Mikrofon',
    
    // Settings
    'generalSettings': 'Allgemeine Einstellungen',
    'outputSettings': 'Ausgabe-Einstellungen',
    'audioSettings': 'Audio-Einstellungen',
    'videoSettings': 'Video-Einstellungen',
    'hotkeySettings': 'Tastenkürzel-Einstellungen',
    'advancedSettings': 'Erweiterte Einstellungen',
    
    // Common
    'ok': 'OK',
    'cancel': 'Abbrechen',
    'save': 'Speichern',
    'close': 'Schließen',
    'proceed': 'Fortfahren',
    'continue': 'Weiter',
  },
};

interface LanguageContextType {
  language: 'en' | 'es' | 'fr' | 'de';
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  t: (key: string) => key,
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider: React.FC<{
  children: React.ReactNode;
  language: 'en' | 'es' | 'fr' | 'de';
}> = ({ children, language }) => {
  const t = (key: string) => translations[language][key] || key;

  return (
    <LanguageContext.Provider value={{ language, t }}>
      {children}
    </LanguageContext.Provider>
  );
};