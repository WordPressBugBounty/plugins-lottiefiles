/**
 * Copyright 2022 Design Barn Inc.
 */

import { MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import * as React from 'react';

import { IMyMediaUploaderProps } from '../interfaces';

const ALLOWED_MEDIA_TYPES = ['application/json', 'text/plain', 'application/zip', 'lottie'];

export const MyMediaUploader: React.FC<IMyMediaUploaderProps> = ({
  gallery = false,
  onSelect,
  render,
}: IMyMediaUploaderProps) => {
  return (
    <MediaUploadCheck>
      <MediaUpload
        gallery={gallery}
        onSelect={(media): void => {
          if (media.url && (['application/json', 'text/plain'].includes(media.mime) || /\.lottie$/iu.test(new window.URL(media.url).pathname))) {
            onSelect(media.url, media.url);
          }
        }}
        render={render}
        allowedTypes={ALLOWED_MEDIA_TYPES}
      />
    </MediaUploadCheck>
  );
};
