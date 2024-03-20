// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import { Box } from '@chakra-ui/react';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from 'src/ckeditor';

const customEditorStyles = {
  '& .ck-reset_all': {
    fontSize: 'inherit',
  },
  '& .ck-content': {
    h1: {
      fontSize: '32px',
      fontWeight: 'bold',
    },
    h2: {
      fontSize: '24px',
      fontWeight: 'bold',
    },
    h3: {
      fontSize: '20px',
      fontWeight: 'bold',
    },
    h4: {
      fontSize: '16px',
      fontWeight: 'bold',
    },
  },
};

interface CustomEditorProps {
  data: string;
  onChange: (data: string) => void;
}

const CustomEditor = ({ onChange, data }: CustomEditorProps) => {
  //   const editorRef = useRef();

  return (
    <Box sx={customEditorStyles}>
      <CKEditor
        editor={ClassicEditor}
        data={data}
        onReady={(editor) => {
          // You can store the "editor" and use when it is needed.
          console.log('Editor is ready to use!', editor);
        }}
        onChange={(event, editor) => {
          onChange(editor.data.get());
        }}
        onBlur={(event, editor) => {
          console.log('Blur.', editor);
        }}
        onFocus={(event, editor) => {
          console.log('Focus.', editor);
        }}
      />
    </Box>
  );
};

export default CustomEditor;
