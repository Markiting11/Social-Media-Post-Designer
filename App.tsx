import React, { useState, useCallback } from 'react';
import { SocialPlatform, GeneratedPost, PostTone, PostLanguage } from './types';
import { socialPlatforms, postTones, postLanguages } from './components/constants';
import { generateSocialPost, generatePostImage } from './services/geminiService';
import Header from './components/Header';
import InputForm from './components/InputForm';
import PostDisplay from './components/PostDisplay';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [platform, setPlatform] = useState<SocialPlatform>(SocialPlatform.Instagram);
  const [topic, setTopic] = useState<string>('');
  const [tone, setTone] = useState<PostTone>(PostTone.Casual);
  const [language, setLanguage] = useState<PostLanguage>(PostLanguage.English);
  const [generatedPost, setGeneratedPost] = useState<GeneratedPost | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [currentTask, setCurrentTask] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!topic.trim()) {
      setError('Please enter a topic or keywords.');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setGeneratedPost(null);
    setGeneratedImage(null);

    try {
      setCurrentTask('Crafting the perfect post...');
      const post = await generateSocialPost(platform, topic, tone, language);
      setGeneratedPost(post);

      setCurrentTask('Creating a stunning visual...');
      const imageB64 = await generatePostImage(post);
      setGeneratedImage(imageB64);

    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(errorMessage);
    } finally {
      setIsGenerating(false);
      setCurrentTask('');
    }
  }, [platform, topic, tone, language]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <Header />
        <main className="mt-8">
          <InputForm
            platform={platform}
            setPlatform={setPlatform}
            topic={topic}
            setTopic={setTopic}
            tone={tone}
            setTone={setTone}
            language={language}
            setLanguage={setLanguage}
            isGenerating={isGenerating}
            onGenerate={handleGenerate}
            socialPlatforms={socialPlatforms}
            postTones={postTones}
            postLanguages={postLanguages}
          />

          {error && (
            <div className="mt-6 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
              <strong className="font-bold">Oops! </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          {isGenerating && (
            <div className="mt-6 flex flex-col items-center justify-center bg-slate-800/50 p-8 rounded-lg">
              <Spinner />
              <p className="mt-4 text-lg text-sky-300 animate-pulse">{currentTask}</p>
            </div>
          )}

          {!isGenerating && generatedPost && generatedImage && (
             <PostDisplay post={generatedPost} imageB64={generatedImage} />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;