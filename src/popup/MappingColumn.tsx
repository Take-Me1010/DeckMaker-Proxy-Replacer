import { MdDoubleArrow } from "react-icons/md";

import { HStack, VStack } from "../shared/components/stacks";
import { type Mapping } from "../shared/types";

export const MappingColumn: React.FC<{
  mapping: Mapping;
}> = ({ mapping }) => {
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
            <img src={mapping.original} height="150px" />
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
            <img src={mapping.replaced} height="150px" />
          </VStack>
        </div>
      </div>
    </>
  );
};
