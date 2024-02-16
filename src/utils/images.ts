export const convertImageToBase64 = (
  files: FileList,
  onLoad: (file: string | ArrayBuffer | null) => void,
  onError: (error: string) => void
) => {
  const FR = new FileReader();
  FR.onload = () => onLoad(FR.result);
  FR.onerror = () => onError('error');
  return FR.readAsDataURL(files[0]);
};
