import { useState } from "react";

import { MdSave, MdDelete, MdDoubleArrow } from "react-icons/md";

import { IMAGE_URL } from "../../shared/constants";
import { type Mapping } from "../../shared/types";
import { isKanabellUrl } from "../../shared/utils";
import { useModal } from "../hooks/useModal";

import { ErrorImage } from "./ErrorImage";
import { IconButton } from "./IconButton";
import { invalidInputStyle } from "./MappingSettingColumn.css";
import { HStack, VStack } from "../../shared/components/stacks";

export const MappingSettingColumn = ({
  mapping,
  onUpdate,
  onRemove,
}: {
  mapping: Mapping;
  onUpdate: (mapping: Mapping) => void;
  onRemove: (mapping: Mapping) => void;
}) => {
  const [editingMapping, setEditingMapping] = useState<Mapping>({
    id: mapping.id,
    original: `${IMAGE_URL}${mapping.original}`,
    replaced: mapping.replaced,
  });

  const [isOriginalUrlValid, setIsOriginalUrlValid] = useState(true);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isValid = isKanabellUrl(e.target.value);

    setEditingMapping({
      ...editingMapping,
      [e.target.name]: e.target.value,
    });

    setIsOriginalUrlValid(isValid);
  };

  const { Modal: ConfirmModal, openModal } = useModal(
    <>
      <span>本当に削除しますか？</span>
    </>,
    {
      onConfirm: () => {
        onRemove(editingMapping);
      },
      danger: true,
    }
  );

  return (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 3rem 2fr 6rem",
          alignItems: "center",
          alignContent: "center",
        }}
      >
        <div>
          <VStack
            gap={0.5}
            style={{
              padding: "0.5rem 1rem",
              border: "2px solid black",
              borderRadius: "0.5rem",
            }}
          >
            <span>プロキシ元カード</span>
            {isOriginalUrlValid ? (
              <img src={editingMapping.original} height="200px" />
            ) : (
              <ErrorImage message="URLが間違えています" height="200px" />
            )}
            <HStack gap={0.5}>
              <label htmlFor="original">URL</label>
              <input
                type="url"
                name="original"
                value={editingMapping.original}
                onChange={onChange}
                className={isOriginalUrlValid ? "" : invalidInputStyle}
              />
            </HStack>
          </VStack>
        </div>
        <VStack>
          <HStack>
            <MdDoubleArrow />
          </HStack>
        </VStack>
        <div>
          <VStack
            gap={0.5}
            style={{
              padding: "0.5rem 1rem",
              border: "2px solid black",
              borderRadius: "0.5rem",
            }}
          >
            <span>プロキシ先カード</span>
            <img src={editingMapping.replaced} height="200px" />
            <HStack gap={0.5}>
              <label>URL</label>
              <input
                type="url"
                name="replaced"
                value={editingMapping.replaced}
                onChange={onChange}
              />
            </HStack>
          </VStack>
        </div>
        <VStack gap={1}>
          <IconButton
            onClick={() => onUpdate(editingMapping)}
            icon={<MdSave />}
            content={<span>更新</span>}
          />
          <IconButton
            onClick={openModal}
            icon={<MdDelete color="red" />}
            content={<span>削除</span>}
          />
        </VStack>
      </div>
      <ConfirmModal />
    </>
  );
};
