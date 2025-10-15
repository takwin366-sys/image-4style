import React, { useState, useCallback, useMemo } from 'react';
import ImageUploader from './components/ImageUploader';
import StyleSelector from './components/StyleSelector';
import ResultDisplay from './components/ResultDisplay';
import { generateStyledImage } from './services/geminiService';
import { STYLE_OPTIONS } from './constants';
import { Style } from './types';

const Spinner: React.FC = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const App: React.FC = () => {
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [selectedStyles, setSelectedStyles] = useState<Style[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [generationResults, setGenerationResults] = useState<{ imageData: string; styleName: string; }[]>([]);
    const [error, setError] = useState<string | null>(null);

    const handleImageSelect = useCallback((file: File) => {
        setUploadedFile(file);
        setGenerationResults([]);
        setError(null);
        setSelectedStyles([]);
    }, []);

    const handleStyleSelect = useCallback((style: Style) => {
        setGenerationResults([]);
        setError(null);
        setSelectedStyles(prevStyles => {
            if (prevStyles.includes(style)) {
                return prevStyles.filter(s => s !== style);
            }
            if (prevStyles.length < 4) {
                return [...prevStyles, style];
            }
            return prevStyles;
        });
    }, []);

    const handleGenerate = async () => {
        if (!uploadedFile) {
            alert('이미지를 먼저 업로드해주세요.');
            return;
        }
        if (selectedStyles.length === 0) {
            alert('변환할 스타일을 선택해주세요.');
            return;
        }

        setIsLoading(true);
        setError(null);
        setGenerationResults([]);

        const selectedOptions = STYLE_OPTIONS.filter(opt => selectedStyles.includes(opt.id));

        try {
            const imagePromises = selectedOptions.map(option => 
                generateStyledImage(uploadedFile, option.prompt).then(imageData => ({
                    imageData,
                    styleName: option.name,
                }))
            );
            const results = await Promise.all(imagePromises);
            setGenerationResults(results);
        } catch (e) {
            if (e instanceof Error) {
                setError(e.message);
            } else {
                setError('알 수 없는 오류가 발생했습니다.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const isButtonDisabled = useMemo(() => isLoading || !uploadedFile || selectedStyles.length === 0, [isLoading, uploadedFile, selectedStyles]);
    
    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl p-6 md:p-8">
                <header className="text-center mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800">AI 이미지 스타일 변환기</h1>
                    <p className="text-gray-500 mt-2">당신의 사진을 특별한 아트워크로 바꿔보세요!</p>
                </header>

                <main>
                    <ImageUploader onImageSelect={handleImageSelect} />
                    <StyleSelector
                        options={STYLE_OPTIONS}
                        selectedStyles={selectedStyles}
                        onStyleSelect={handleStyleSelect}
                    />
                    <button
                        onClick={handleGenerate}
                        disabled={isButtonDisabled}
                        className="w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-all duration-300 ease-in-out flex items-center justify-center text-lg disabled:bg-indigo-400 disabled:cursor-not-allowed"
                    >
                        {isLoading && <Spinner />}
                        <span>{isLoading ? '생성 중...' : '이미지 생성'}</span>
                    </button>
                    <div className="mt-8">
                        <ResultDisplay
                            results={generationResults}
                            isLoading={isLoading}
                            error={error}
                            loadingCount={selectedStyles.length}
                        />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;