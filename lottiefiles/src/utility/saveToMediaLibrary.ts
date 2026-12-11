/**
 * Copyright 2022 Design Barn Inc.
 */

import { MediaItem, uploadMedia } from '@wordpress/media-utils';

interface IErrorProps {
  error: string;
}

interface IsaveToMediaLibrary {
  file?: File;
  onError?(error: IErrorProps): void;
  onFileSave(url: string, jsonSrc?: Record<string, unknown> | null): void;
  url: string;
}

export const uploadToMediaLibrary = ({ file, onError, onFileSave }: IsaveToMediaLibrary): void => {
  uploadMedia({
    filesList: [file as File],
    onFileChange: ([fileObj]: MediaItem[]) => {
      if (fileObj && fileObj.id) {
        onFileSave(fileObj.url);
      }
    },
    onError: (error): void => {
      onError?.({ error: 'File upload error', ...error });
    },
    maxUploadFileSize: 5000000,
  });
};

export const saveToMediaLibrary = async ({ onError, onFileSave, url }: IsaveToMediaLibrary): Promise<void> => {
  try {
    const source = new window.URL(url, document.baseURI);
    if (!['http:', 'https:'].includes(source.protocol)) throw new Error('Invalid animation URL');
    const response = await fetch(source.href);
    if (!response.ok) throw new Error('Download failed');
    const blob = await response.blob();
    const bytes = new Uint8Array(await blob.slice(0, 4).arrayBuffer());
    const archive = bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 3 && bytes[3] === 4;
    const extension = archive ? 'lottie' : 'json';
    const type = archive ? 'application/zip' : 'application/json';
    const file = new File([blob], `animation-${Date.now()}.${extension}`, { type });
    uploadToMediaLibrary({ file, onFileSave, onError });
  } catch {
    onError?.({ error: 'Could not copy this animation to the Media Library.' });
  }
};
