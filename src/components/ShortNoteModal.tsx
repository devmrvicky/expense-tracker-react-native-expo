import React from "react";
import { TextInput } from "react-native";
import ModalView from "./utils/ModalView";

const ShortNoteModal = ({
  open,
  onClose,
  setShortNote,
  shortNote,
}: {
  open: boolean;
  onClose: () => void;
  shortNote: string;
  setShortNote: React.Dispatch<React.SetStateAction<string>>;
}) => {
  return (
    <ModalView open={open} onClose={onClose} flex={1} title="Short note">
      <TextInput
        placeholder="write short note..."
        style={{ flex: 1, fontSize: 20 }}
        multiline
        textAlignVertical="top"
        value={shortNote}
        onChangeText={setShortNote}
        autoFocus
      />
    </ModalView>
  );
};

export default ShortNoteModal;
