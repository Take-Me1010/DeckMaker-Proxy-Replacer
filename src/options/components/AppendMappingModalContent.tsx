import { useState } from "react";

import { MdDoubleArrow } from "react-icons/md";

import { HStack, VStack } from "../../shared/components/stacks";
import { type Mapping } from "../../shared/types";
import { isKanabellUrl } from "../../shared/utils";

import { ErrorImage } from "./ErrorImage";
import { invalidInputStyle } from "./MappingSettingColumn.css";

export const AppendMappingModalContent: React.FC<{
  mapping: Omit<Mapping, "id">;
  onMappingChange: (m: Omit<Mapping, "id">) => void;
}> = ({ mapping, onMappingChange }) => {
  const [isOriginalUrlValid, setIsOriginalUrlValid] = useState(isKanabellUrl(mapping.original));

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "original") {
      setIsOriginalUrlValid(isKanabellUrl(value));
    }
    onMappingChange({ ...mapping, [name]: value });
  };

  return (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 3rem 2fr",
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
              <img src={mapping.original} height="200px" />
            ) : (
              <ErrorImage message="URLがカー〇ベルのものではありません" height="200px" />
            )}
            <HStack gap={0.5}>
              <label htmlFor="original">URL</label>
              <input
                type="url"
                name="original"
                value={mapping.original}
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
            <img src={mapping.replaced} height="200px" />
            <HStack gap={0.5}>
              <label>URL</label>
              <input type="url" name="replaced" value={mapping.replaced} onChange={onChange} />
            </HStack>
          </VStack>
        </div>
      </div>
    </>
  );
};
