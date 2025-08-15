import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Music, X, Check, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const UploadPage = () => {
    const { user } = useAuthStore();
    const [uploadStep, setUploadStep] = useState(1); // 1: Upload, 2: Details, 3: Success
    const [audioFile, setAudioFile] = useState(null);
    const [coverFile, setCoverFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [formData, setFormData] = useState({
        title: '',
        genre: '',
        description: '',
        lyrics: '',
        visibility: 'public',
        tags: ''
    });
    const [errors, setErrors] = useState({});

    const onAudioDrop = useCallback((acceptedFiles) => {
        const file = acceptedFiles[0];
        if (file) {
            setAudioFile(file);
            if (!formData.title) {
                setFormData(prev => ({
                    ...prev,
                    title: file.name.replace(/\.[^/.]+$/, "")
                }));
            }
        }
    }, [formData.title]);

    const onCoverDrop = useCallback((acceptedFiles) => {
        const file = acceptedFiles[0];
        if (file) {
            setCoverFile(file);
        }
    }, []);

    const { getRootProps: getAudioRootProps, getInputProps: getAudioInputProps, isDragActive: isAudioDragActive } = useDropzone({
        onDrop: onAudioDrop,
        accept: {
            'audio/*': ['.mp3', '.wav', '.flac', '.m4a', '.ogg']
        },
        maxFiles: 1,
        disabled: uploading
    });

    const { getRootProps: getCoverRootProps, getInputProps: getCoverInputProps, isDragActive: isCoverDragActive } = useDropzone({
        onDrop: onCoverDrop,
        accept: {
            'image/*': ['.jpg', '.jpeg', '.png', '.webp']
        },
        maxFiles: 1,
        disabled: uploading
    });

    const validateForm = () => {
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = 'Title is required';
        if (!formData.genre.trim()) newErrors.genre = 'Genre is required';
        if (!audioFile) newErrors.audio = 'Audio file is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
        if (errors[field]) {
            setErrors(prev => ({
                ...prev,
                [field]: null
            }));
        }
    };

    const handleUpload = async () => {
        if (!validateForm()) return;

        setUploading(true);
        setUploadStep(2);

        try {
            // Simulate upload progress
            for (let i = 0; i <= 100; i += 10) {
                setUploadProgress(i);
                await new Promise(resolve => setTimeout(resolve, 200));
            }

            // Here you would make the actual API call
            // const uploadData = new FormData();
            // uploadData.append('audio', audioFile);
            // if (coverFile) uploadData.append('cover', coverFile);
            // uploadData.append('data', JSON.stringify(formData));

            setUploadStep(3);
        } catch (error) {
            console.error('Upload failed:', error);
            setUploading(false);
            setUploadStep(1);
        }
    };

    const resetUpload = () => {
        setAudioFile(null);
        setCoverFile(null);
        setUploadStep(1);
        setUploading(false);
        setUploadProgress(0);
        setFormData({
            title: '',
            genre: '',
            description: '',
            lyrics: '',
            visibility: 'public',
            tags: ''
        });
        setErrors({});
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 py-8">
            <div className="container-responsive max-w-4xl">
                {/* Header */}
                <motion.div
                    className="text-center mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-3xl font-bold text-white mb-2">Upload Your Track</h1>
                    <p className="text-gray-400">Share your music with the world</p>
                </motion.div>

                {/* Progress Steps */}
                <div className="flex items-center justify-center mb-8">
                    {[1, 2, 3].map((step) => (
                        <div key={step} className="flex items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${uploadStep >= step
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-gray-700 text-gray-400'
                                }`}>
                                {uploadStep > step ? <Check className="w-5 h-5" /> : step}
                            </div>
                            {step < 3 && (
                                <div className={`w-20 h-1 ${uploadStep > step ? 'bg-emerald-600' : 'bg-gray-700'
                                    }`} />
                            )}
                        </div>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {uploadStep === 1 && (
                        <motion.div
                            key="upload"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="space-y-8"
                        >
                            {/* Audio Upload */}
                            <div className="card p-8">
                                <h2 className="text-xl font-semibold text-white mb-4">Upload Audio File</h2>
                                <div
                                    {...getAudioRootProps()}
                                    className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-all ${isAudioDragActive
                                            ? 'border-emerald-400 bg-emerald-400/10'
                                            : audioFile
                                                ? 'border-green-400 bg-green-400/10'
                                                : 'border-gray-600 hover:border-gray-500'
                                        }`}
                                >
                                    <input {...getAudioInputProps()} />
                                    {audioFile ? (
                                        <div className="space-y-2">
                                            <Check className="w-12 h-12 text-green-400 mx-auto" />
                                            <p className="text-white font-medium">{audioFile.name}</p>
                                            <p className="text-gray-400">{(audioFile.size / 1024 / 1024).toFixed(2)} MB</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-2">
                                            <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                                            <p className="text-white">
                                                {isAudioDragActive ? 'Drop your audio file here' : 'Drag & drop your audio file here'}
                                            </p>
                                            <p className="text-gray-400">or click to browse files</p>
                                            <p className="text-sm text-gray-500">Supported formats: MP3, WAV, FLAC, M4A, OGG</p>
                                        </div>
                                    )}
                                </div>
                                {errors.audio && <p className="form-error">{errors.audio}</p>}
                            </div>

                            {/* Cover Upload (Optional) */}
                            <div className="card p-8">
                                <h2 className="text-xl font-semibold text-white mb-4">Upload Cover Art (Optional)</h2>
                                <div
                                    {...getCoverRootProps()}
                                    className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${isCoverDragActive
                                            ? 'border-emerald-400 bg-emerald-400/10'
                                            : coverFile
                                                ? 'border-green-400 bg-green-400/10'
                                                : 'border-gray-600 hover:border-gray-500'
                                        }`}
                                >
                                    <input {...getCoverInputProps()} />
                                    {coverFile ? (
                                        <div className="space-y-2">
                                            <div className="w-24 h-24 mx-auto rounded-lg overflow-hidden">
                                                <img
                                                    src={URL.createObjectURL(coverFile)}
                                                    alt="Cover preview"
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <p className="text-white font-medium">{coverFile.name}</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-2">
                                            <ImageIcon className="w-8 h-8 text-gray-400 mx-auto" />
                                            <p className="text-white">
                                                {isCoverDragActive ? 'Drop your image here' : 'Drag & drop cover art here'}
                                            </p>
                                            <p className="text-gray-400">or click to browse</p>
                                            <p className="text-sm text-gray-500">Recommended: 1000x1000px, JPG or PNG</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Track Details Form */}
                            <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                                <div className="p-6 sm:p-8">
                                    <h2 className="text-2xl font-bold text-white mb-2">Track Details</h2>
                                    <p className="text-gray-400 mb-6">Fill in the details for your new track</p>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Title Field */}
                                        <div className="space-y-2">
                                            <label className="block text-sm font-medium text-gray-300">
                                                Title <span className="text-rose-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.title}
                                                onChange={(e) => handleInputChange('title', e.target.value)}
                                                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 transition-all"
                                                placeholder="Enter track title"
                                            />
                                            {errors.title && (
                                                <p className="text-sm text-rose-500 mt-1">{errors.title}</p>
                                            )}
                                        </div>

                                        {/* Genre Field */}
                                        <div className="space-y-2">
                                            <label className="block text-sm font-medium text-gray-300">
                                                Genre <span className="text-rose-500">*</span>
                                            </label>
                                            <select
                                                value={formData.genre}
                                                onChange={(e) => handleInputChange('genre', e.target.value)}
                                                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white appearance-none"
                                            >
                                                <option value="" disabled className="text-gray-400">Select genre</option>
                                                <option value="pop">Pop</option>
                                                <option value="rock">Rock</option>
                                                <option value="hip-hop">Hip Hop</option>
                                                <option value="r&b">R&B</option>
                                                <option value="electronic">Electronic</option>
                                                <option value="jazz">Jazz</option>
                                                <option value="country">Country</option>
                                                <option value="classical">Classical</option>
                                                <option value="reggae">Reggae</option>
                                                <option value="alternative">Alternative</option>
                                                <option value="indie">Indie</option>
                                                <option value="folk">Folk</option>
                                            </select>
                                            {errors.genre && (
                                                <p className="text-sm text-rose-500 mt-1">{errors.genre}</p>
                                            )}
                                        </div>

                                        {/* Description Field */}
                                        <div className="md:col-span-2 space-y-2">
                                            <label className="block text-sm font-medium text-gray-300">
                                                Description
                                            </label>
                                            <textarea
                                                value={formData.description}
                                                onChange={(e) => handleInputChange('description', e.target.value)}
                                                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 h-24 resize-none transition-all"
                                                placeholder="Describe your track..."
                                            />
                                        </div>

                                        {/* Visibility Field */}
                                        <div className="space-y-2">
                                            <label className="block text-sm font-medium text-gray-300">
                                                Visibility
                                            </label>
                                            <select
                                                value={formData.visibility}
                                                onChange={(e) => handleInputChange('visibility', e.target.value)}
                                                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white appearance-none"
                                            >
                                                <option value="public">Public</option>
                                                <option value="unlisted">Unlisted</option>
                                                <option value="private">Private</option>
                                            </select>
                                        </div>

                                        {/* Tags Field */}
                                        <div className="space-y-2">
                                            <label className="block text-sm font-medium text-gray-300">
                                                Tags
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.tags}
                                                onChange={(e) => handleInputChange('tags', e.target.value)}
                                                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 transition-all"
                                                placeholder="tag1, tag2, tag3..."
                                            />
                                            <p className="text-xs text-gray-400 mt-1">Separate tags with commas</p>
                                        </div>

                                        {/* Lyrics Field */}
                                        <div className="md:col-span-2 space-y-2">
                                            <label className="block text-sm font-medium text-gray-300">
                                                Lyrics <span className="text-gray-400">(Optional)</span>
                                            </label>
                                            <textarea
                                                value={formData.lyrics}
                                                onChange={(e) => handleInputChange('lyrics', e.target.value)}
                                                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 h-32 resize-none transition-all"
                                                placeholder="Enter your lyrics here..."
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Upload Button */}
                            <div className="flex justify-center">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={handleUpload}
                                    disabled={!audioFile || uploading}
                                    className="btn-primary px-12 py-4 text-lg disabled:opacity-50"
                                >
                                    Upload Track
                                </motion.button>
                            </div>
                        </motion.div>
                    )}

                    {uploadStep === 2 && (
                        <motion.div
                            key="uploading"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="text-center space-y-6"
                        >
                            <div className="card p-12">
                                <div className="w-20 h-20 mx-auto mb-6 relative">
                                    <div className="absolute inset-0 rounded-full border-4 border-gray-700"></div>
                                    <div
                                        className="absolute inset-0 rounded-full border-4 border-emerald-500 transition-all duration-300"
                                        style={{
                                            clipPath: `conic-gradient(from 0deg, transparent ${100 - uploadProgress}%, #10b981 ${100 - uploadProgress}%)`
                                        }}
                                    ></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-white font-semibold">{uploadProgress}%</span>
                                    </div>
                                </div>

                                <h3 className="text-xl font-semibold text-white mb-2">Uploading Your Track</h3>
                                <p className="text-gray-400 mb-6">Please don't close this window while uploading</p>

                                <div className="max-w-md mx-auto space-y-2">
                                    <div className="flex justify-between text-sm text-gray-400">
                                        <span>Progress</span>
                                        <span>{uploadProgress}%</span>
                                    </div>
                                    <div className="progress-bar">
                                        <div
                                            className="progress-fill"
                                            style={{ width: `${uploadProgress}%` }}
                                        ></div>
                                    </div>
                                </div>

                                {audioFile && (
                                    <div className="mt-6 p-4 bg-gray-800/50 rounded-lg">
                                        <div className="flex items-center justify-center gap-4">
                                            <Music className="w-6 h-6 text-emerald-400" />
                                            <div>
                                                <p className="text-white font-medium">{audioFile.name}</p>
                                                <p className="text-gray-400 text-sm">{formData.title}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}

                    {uploadStep === 3 && (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center space-y-6"
                        >
                            <div className="card p-12">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                                    className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
                                >
                                    <Check className="w-10 h-10 text-white" />
                                </motion.div>

                                <h3 className="text-2xl font-bold text-white mb-2">Upload Successful!</h3>
                                <p className="text-gray-400 mb-8">Your track has been uploaded and is being processed</p>

                                <div className="bg-gray-800/50 rounded-lg p-6 max-w-md mx-auto mb-8">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 bg-gray-600 rounded-lg flex items-center justify-center">
                                            {coverFile ? (
                                                <img
                                                    src={URL.createObjectURL(coverFile)}
                                                    alt="Track cover"
                                                    className="w-full h-full object-cover rounded-lg"
                                                />
                                            ) : (
                                                <Music className="w-8 h-8 text-gray-400" />
                                            )}
                                        </div>
                                        <div className="flex-1 text-left">
                                            <h4 className="text-white font-medium">{formData.title}</h4>
                                            <p className="text-gray-400 text-sm">by {user?.displayName}</p>
                                            <p className="text-emerald-400 text-sm">{formData.genre}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => window.location.href = '/artist/tracks'}
                                        className="btn-primary w-full py-3"
                                    >
                                        View Your Tracks
                                    </motion.button>

                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={resetUpload}
                                        className="btn-outline w-full py-3"
                                    >
                                        Upload Another Track
                                    </motion.button>
                                </div>

                                <div className="mt-8 p-4 bg-blue-900/20 border border-blue-500/20 rounded-lg">
                                    <div className="flex items-start gap-3">
                                        <AlertCircle className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                                        <div className="text-left">
                                            <p className="text-blue-400 font-medium text-sm">Processing Notice</p>
                                            <p className="text-gray-400 text-sm mt-1">
                                                Your track is being processed and will be available shortly. You'll receive a notification once it's ready.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default UploadPage;