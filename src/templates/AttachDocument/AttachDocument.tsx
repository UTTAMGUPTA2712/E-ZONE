import React, { useCallback } from 'react';
import { Box, IconButton, Typography, styled, Stack, Theme, SxProps } from '@mui/material';
import { Close, UploadFile } from '@mui/icons-material';
import { Accept, useDropzone } from 'react-dropzone';
import { useNotification } from 'src/hooks';

import './AttachDocument.styles.scss';

const FileType = ['jpg', 'jpeg', 'png'];
const MAX_FILE_SIZE = 200 * 1024;

interface AttachDocumentProps {
  maxImages: number;
  design?: 'card' | 'list';
  cardShape?: 'square' | 'round';
  removable: boolean;
  sx?: SxProps<Theme>,
  attachDocument: string[];
  setAttachDocument: React.Dispatch<React.SetStateAction<string[]>>;
}

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

export const AttachDocument = (props: AttachDocumentProps) => {
  const { maxImages, sx = {}, design, removable, cardShape = 'square', attachDocument, setAttachDocument } = props;
  const showNotification = useNotification();

  const saveFile = async (files: File[]) => {
    if (files && attachDocument.length + files.length > maxImages) {
      showNotification('FileLimitExceed', 'error');
    } else {
      let invalidFileType = false;
      let invalidFileSize = false;
      const validFiles: File[] = files.filter((fileObj: File) => {
        const fileType = fileObj.name.split('.').pop()?.toLowerCase();
        if (!FileType.includes(fileType || '')) {
          invalidFileType = true;
          return false;
        }
        if (fileObj.size > MAX_FILE_SIZE) {
          invalidFileSize = true;
          return false;
        }
        return true;
      });
      if (invalidFileType) {
        showNotification('Only Image is Allowed!!', 'error');
      }
      if (invalidFileSize) {
        showNotification('File Size should be under 200KB!!', 'info');
      }
      // Convert valid files to base64 and add to attachDocument
      const base64Promises = validFiles.map(file => {
        return new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            resolve(reader.result as string);
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      });
      const base64Files = await Promise.all(base64Promises);
      setAttachDocument((prevDocuments) => [...prevDocuments, ...base64Files]);
    }
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    saveFile(acceptedFiles);
  }, [attachDocument, maxImages]);

  const { getRootProps, getInputProps } = useDropzone({ onDrop, accept: FileType as unknown as Accept });

  const removeDocument = (index: number) => {
    setAttachDocument((prevDocuments) => prevDocuments.filter((_, i) => i !== index));
  };
  if (design === 'card') {
    return (
      <Stack id="attached-file-container" sx={{ pt: 2, ...sx }}>
        {attachDocument.map((document, index) => (
          <Box className={`${cardShape}-card`} key={index}>
            <img src={document} alt={`uploaded-${index}`} />
            {removable && (
              <IconButton className="remove-button" onClick={() => removeDocument(index)}>
                <Close sx={{ fontSize: '1rem' }} />
              </IconButton>
            )}
          </Box>
        ))}
        {attachDocument.length < maxImages && (
          <Box className={`${cardShape}-card upload-list-box`} {...getRootProps()}>
            <UploadFile />
            <VisuallyHiddenInput {...getInputProps()} />
          </Box>
        )}
      </Stack>
    );
  }
  return (
    <Box sx={{ ...sx }}>
      <Box id="attach-document-input" {...getRootProps()}>
        <Box className="upload-icon-box">
          <UploadFile />
        </Box>
        <Typography>Drag 'n' drop some files here, or click to select files</Typography>
        <VisuallyHiddenInput {...getInputProps()} />
      </Box>
      <Stack id="attached-file-container" sx={{ pt: 2 }}>
        {attachDocument.map((document, index) => (
          <Box key={index} style={{ display: 'inline-block', position: 'relative' }}>
            <img src={document} alt={`uploaded-${index}`} style={{ width: '100px', height: '100px' }} />
            {removable && (
              <IconButton onClick={() => removeDocument(index)} style={{ position: 'absolute', right: 0, top: 0 }}>
                <Close />
              </IconButton>
            )}
          </Box>
        ))}
      </Stack>
    </Box>
  );
};
