import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, FileImage, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRecipeStore } from '@/store/recipe-store';
import { Progress } from '@/components/ui/progress';
export function ImageUploader() {
  const parseImage = useRecipeStore((s) => s.parseImage);
  const isLoading = useRecipeStore((s) => s.isLoading);
  const ocrProgress = useRecipeStore((s) => s.ocrProgress);
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        const imageUrl = URL.createObjectURL(file);
        parseImage(imageUrl);
      }
    },
    [parseImage]
  );
  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpeg', '.png', '.jpg', '.webp'] },
    maxFiles: 1,
  });
  const isFileInvalid = fileRejections.length > 0;
  return (
    <div className="w-full h-full p-4 flex items-center justify-center">
      <div
        {...getRootProps()}
        className={`w-full h-full max-w-2xl max-h-[80vh] border-2 border-dashed rounded-xl flex flex-col items-center justify-center text-center transition-colors duration-300 cursor-pointer
        ${isDragActive ? 'border-brand-700 bg-brand-50/50 dark:bg-brand-950/20' : 'border-stone-300 dark:border-stone-700'}
        ${isFileInvalid ? 'border-destructive bg-destructive/10' : ''}`}
      >
        <input {...getInputProps()} />
        <AnimatePresence>
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-8"
            >
              <h3 className="text-lg font-semibold">Digitizing Recipe...</h3>
              <p className="text-muted-foreground text-sm mt-1">This may take a moment.</p>
              <Progress value={ocrProgress} className="w-full mt-4" />
              <p className="text-sm font-mono mt-2">{ocrProgress}%</p>
            </motion.div>
          ) : (
            <motion.div
              key="dropzone"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8"
            >
              {isFileInvalid ? (
                <>
                  <XCircle className="h-12 w-12 text-destructive mx-auto" />
                  <p className="mt-4 font-semibold text-destructive">Invalid file type</p>
                  <p className="text-sm text-muted-foreground">Please upload a valid image file (JPG, PNG, WEBP).</p>
                </>
              ) : isDragActive ? (
                <>
                  <UploadCloud className="h-12 w-12 text-brand-700 mx-auto animate-bounce" />
                  <p className="mt-4 font-semibold">Drop the image here!</p>
                </>
              ) : (
                <>
                  <FileImage className="h-12 w-12 text-muted-foreground mx-auto" />
                  <p className="mt-4 font-semibold">Drag & drop a recipe image here</p>
                  <p className="text-sm text-muted-foreground">or click to select a file</p>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}