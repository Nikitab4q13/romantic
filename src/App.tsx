import { useEffect, useState } from 'react';
import { BookOpen, MoonStar, Sparkles } from 'lucide-react';
import { content } from './data/content';
import { photoMemories, type PhotoMemory } from './data/photos';
import SceneArtwork, { type SceneKind } from './components/SceneArtwork';
import Envelope from './components/Envelope';
import Letter from './components/Letter';
import Quiz from './components/Quiz';
import GardenHunt from './components/GardenHunt';
import PhotoViewer from './components/PhotoViewer';
import LakePuzzle from './components/LakePuzzle';

type QuestScene = Exclude<SceneKind, 'intro'>;
const chapters: QuestScene[] = ['forest', 'garden', 'lake', 'castle'];

function ChapterTrail({ scene }: { scene: QuestScene }) {
  const current = chapters.indexOf(scene);
  return <div className="chapter-trail" aria-label={content.ui.chapterNumber.replace('{number}', String(current + 1))}>
    {chapters.map((chapter, index) => <span key={chapter} className={`trail-node${index <= current ? ' is-active' : ''}${index === current ? ' is-current' : ''}`} title={content.ui.sceneNames[chapter]}>
      <i />{index < chapters.length - 1 && <b />}
    </span>)}
  </div>;
}

function IntroScene({ letterOpen, setLetterOpen, onBegin }: { letterOpen: boolean; setLetterOpen: (open: boolean) => void; onBegin: () => void }) {
  return <main className="intro-screen">
    <div className="intro-brand"><MoonStar size={18} /><span>{content.ui.chapter}</span></div>
    <div className="intro-copy"><p className="eyebrow">{content.ui.introEyebrow}</p><h1>{content.ui.introTitle}</h1><p>{content.ui.introDescription}</p></div>
    <Envelope name={content.ui.introTitle.replace('Для ', '')} onOpen={() => setLetterOpen(true)} openLabel={content.ui.openingHint} opened={letterOpen} />
    <div className="intro-bottom"><span className="tiny-star">✦</span><span>{content.ui.createdBy}</span><span className="tiny-star">✦</span></div>
    {letterOpen && <div className="letter-layer"><Letter letter={content.introLetter} onClose={() => setLetterOpen(false)} closeLabel={content.ui.close} continueLabel={content.ui.continue} onContinue={onBegin} /></div>}
  </main>;
}

function SceneHeader({ scene, openLetter }: { scene: QuestScene; openLetter: () => void }) {
  const chapter = content[`${scene}Messages` as 'forestMessages' | 'gardenMessages' | 'lakeMessages' | 'castleMessages'];
  return <header className="scene-header">
    <div className="scene-brand"><MoonStar size={18} /><span>{content.ui.chapter}</span></div>
    <ChapterTrail scene={scene} />
    <button className="letter-shortcut" onClick={openLetter}><BookOpen size={16} /><span>{content.ui.storyFromNikita}</span></button>
    <p className="eyebrow scene-eyebrow">{chapter.eyebrow}</p>
    <h1>{chapter.title}</h1>
  </header>;
}

function SceneIntro({ children, className = '' }: { children: string; className?: string }) {
  return <p className={`scene-intro ${className}`}>{children}</p>;
}

function PhotoMini({ photo, onClick }: { photo: PhotoMemory; onClick: (photo: PhotoMemory) => void }) {
  return <button className="final-mini-polaroid" onClick={() => onClick(photo)} aria-label={content.gardenMessages.revisitLabel.replace('{title}', photo.title)}>
    <span><img src={photo.src} alt="" /></span><small>{photo.title}</small>
  </button>;
}

export default function App() {
  const [scene, setScene] = useState<SceneKind>('intro');
  const [letterOpen, setLetterOpen] = useState(false);
  const [forestComplete, setForestComplete] = useState(false);
  const [foundIds, setFoundIds] = useState<Set<string>>(() => new Set());
  const [lakeComplete, setLakeComplete] = useState(false);
  const [puzzleComplete, setPuzzleComplete] = useState(false);
  const [finalLetterOpen, setFinalLetterOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoMemory | null>(null);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSelectedPhoto(null);
        setLetterOpen(false);
        setFinalLetterOpen(false);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  function showPhoto(photo: PhotoMemory) {
    setFoundIds((current) => new Set(current).add(photo.id));
    setSelectedPhoto(photo);
  }

  const openedCount = foundIds.size;
  const finalPhotos = photoMemories.slice(0, Math.min(3, photoMemories.length));

  return <div className={`quest-shell quest-shell--${scene}`}>
    <SceneArtwork scene={scene} />
    <div className="world-grain" aria-hidden="true" />
    {scene === 'intro' ? <IntroScene letterOpen={letterOpen} setLetterOpen={setLetterOpen} onBegin={() => { setLetterOpen(false); setScene('forest'); }} /> : <>
      <SceneHeader scene={scene} openLetter={() => setLetterOpen(true)} />
      <main className={`chapter-content chapter-content--${scene}`}>
        {scene === 'forest' && <>
          <SceneIntro>{content.forestMessages.intro}</SceneIntro>
          {!forestComplete ? <Quiz
            questions={content.forestQuestions}
            nextLabel={content.ui.nextQuestion}
            promptLabel={content.ui.answerPrompt}
            wrongLabel={content.ui.wrong}
            needHintLabel={content.ui.needHint}
            encouragement={content.ui.gentleEncouragement}
            counterLabel={content.ui.questionCounter}
            onComplete={() => setForestComplete(true)}
          /> : <div className="completion-card">
            <Sparkles size={24} /><p>{content.forestMessages.afterQuestions}</p>
            <button className="storybook-button" onClick={() => setScene('garden')}>{content.ui.continueToGarden}<span aria-hidden="true">↗</span></button>
          </div>}
        </>}

        {scene === 'garden' && <>
          <SceneIntro>{content.gardenMessages.intro}</SceneIntro>
          <GardenHunt photos={photoMemories} foundIds={foundIds} copy={content.gardenMessages} hintLabel={content.ui.hint} onOpen={showPhoto} />
          {openedCount === photoMemories.length && <div className="completion-card completion-card--garden">
            <Sparkles size={24} /><p>{content.gardenMessages.afterAll}</p>
            <button className="storybook-button" onClick={() => setScene('lake')}>{content.ui.continueToLake}<span aria-hidden="true">↗</span></button>
          </div>}
        </>}

        {scene === 'lake' && <>
          <SceneIntro>{content.lakeMessages.intro}</SceneIntro>
          {!lakeComplete ? <Quiz
            questions={content.lakeQuestions}
            nextLabel={content.ui.nextQuestion}
            promptLabel={content.ui.answerPrompt}
            wrongLabel={content.ui.wrong}
            needHintLabel={content.ui.needHint}
            encouragement={content.ui.gentleEncouragement}
            counterLabel={content.ui.questionCounter}
            onComplete={() => setLakeComplete(true)}
          /> : !puzzleComplete ? <>
            <p className="post-quiz-note">{content.lakeMessages.afterQuestions}</p>
            <LakePuzzle text={content.interactivePuzzle} continueLabel={content.ui.continueToCastle} onComplete={() => setPuzzleComplete(true)} />
          </> : <div className="completion-card">
            <Sparkles size={24} /><p>{content.lakeMessages.afterPuzzle}</p>
            <button className="storybook-button" onClick={() => setScene('castle')}>{content.ui.continueToCastle}<span aria-hidden="true">↗</span></button>
          </div>}
        </>}

        {scene === 'castle' && <section className="castle-card">
          <div className="castle-sparkle"><Sparkles size={25} /></div>
          <p className="castle-arrival">{content.castleMessages.arrival}</p>
          <p className="castle-invitation">{content.castleMessages.invitation}</p>
          {!finalLetterOpen && <button className="storybook-button" onClick={() => setFinalLetterOpen(true)}>{content.ui.openFinal}<span aria-hidden="true">↗</span></button>}
          {finalLetterOpen && <div className="final-letter-inline">
            <Letter letter={content.finalLetter} closeLabel={content.ui.close} onClose={() => setFinalLetterOpen(false)} final />
            <section className="final-photo-strip"><p className="eyebrow">{content.ui.finalPhotosTitle}</p><div>{finalPhotos.map((photo) => <PhotoMini key={photo.id} photo={photo} onClick={showPhoto} />)}</div></section>
            <button className="text-button restart-button" onClick={() => window.location.reload()}>{content.ui.restart}</button>
          </div>}
        </section>}
      </main>
      <footer className="site-footnote">✦ <span>{content.ui.sceneNames[scene]}</span> ✦</footer>
    </>}

    {letterOpen && scene !== 'intro' && <div className="letter-layer"><Letter letter={content.introLetter} onClose={() => setLetterOpen(false)} closeLabel={content.ui.close} /></div>}
    {selectedPhoto && <PhotoViewer photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />}
  </div>;
}
