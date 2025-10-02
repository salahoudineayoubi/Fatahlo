import React from "react";
import { Box, TextField, Typography } from "@mui/material";
import SunEditor from "suneditor-react";
import "suneditor/dist/css/suneditor.min.css";

type DescriptionProps = {
  title: string;
  description: string;
  onChange: (field: "title" | "description", value: string) => void;
};

const Description: React.FC<DescriptionProps> = ({ title, description, onChange }) => (
  <Box>
    <TextField
      label="Titre"
      value={title}
      onChange={e => onChange("title", e.target.value)}
      fullWidth
      sx={{ mb: 2 }}
      size="small"
    />
    <Typography variant="subtitle2" sx={{ mb: 1 }}>
      Description
    </Typography>
    <Box
      sx={{
        border: "1px solid",
        borderColor: "grey.400",
        borderRadius: 2,
        overflow: "hidden",
        "& .sun-editor": { border: "none" }
      }}
    >
      <SunEditor
        setOptions={{
          height: "150",
          buttonList: [
            ["undo", "redo"],
            ["formatBlock"],
            ["bold", "italic", "underline", "strike"],
            ["fontColor", "hiliteColor"],
            ["align", "list", "outdent", "indent"],
            ["table", "link", "image", "video"],
            ["removeFormat"],
            ["codeView"]
          ]
        }}
        placeholder="Décrivez cette collection"
        setContents={description}
        onChange={content => onChange("description", content)}
      />
    </Box>
  </Box>
);

export default Description;